import { useCallback, useEffect, useState } from "react";
import { SITE_PROFILE } from "@/data/siteProfile";

const USER = SITE_PROFILE.githubUsername;
const CACHE_KEY = "gh-stats-aniketh-v6";
const CACHE_MS = 1000 * 60 * 30;
const REQUEST_TIMEOUT_MS = 8000;

function toLocalDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getRolling12MonthRange(now = new Date()) {
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
  const start = new Date(end);
  start.setFullYear(start.getFullYear() - 1);
  return { start, end, startKey: toLocalDateKey(start), endKey: toLocalDateKey(end) };
}

function sliceLast12Months(contributions) {
  if (!contributions?.length) return [];
  const { startKey, endKey } = getRolling12MonthRange();
  return contributions.filter((d) => d.date >= startKey && d.date <= endKey);
}

function computeStreak(days) {
  if (!days?.length) return 0;
  const map = new Map(days.map((d) => [d.date, d.count]));
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 400; i += 1) {
    const key = toLocalDateKey(cursor);
    const count = map.get(key) || 0;
    if (count > 0) streak += 1;
    else if (i > 0) break;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function buildHeatWeeks(contributions) {
  const days = contributions?.length ? contributions : [];
  if (!days.length) return [];

  const first = new Date(`${days[0].date}T12:00:00`);
  const pad = first.getDay();
  const padded = [
    ...Array.from({ length: pad }, (_, i) => ({
      date: `pad-${i}`,
      count: -1,
    })),
    ...days,
  ];

  const weeks = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }

  const last = weeks[weeks.length - 1];
  if (last && last.length < 7) {
    while (last.length < 7) {
      last.push({ date: `pad-end-${last.length}`, count: -1 });
    }
  }

  return weeks;
}

function computeLongestStreak(days) {
  if (!days?.length) return 0;
  let max = 0;
  let curr = 0;
  for (const d of days) {
    if (d.count > 0) {
      curr += 1;
      if (curr > max) max = curr;
    } else {
      curr = 0;
    }
  }
  return max;
}

function readCachedStats({ allowStale = false } = {}) {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.data) return null;
    if (!allowStale && Date.now() - parsed.ts >= CACHE_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCachedStats(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // Ignore private-mode or quota storage errors
  }
}

async function fetchWithTimeout(url, externalSignal) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const onAbort = () => controller.abort();
  externalSignal?.addEventListener("abort", onAbort, { once: true });

  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
    externalSignal?.removeEventListener("abort", onAbort);
  }
}

/** Recent public work. Optional: the section still works when this request fails. */
async function loadRecentRepos(signal) {
  try {
    const res = await fetchWithTimeout(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=12`, signal);
    if (!res.ok) return [];
    const list = await res.json();
    return list
      .filter((r) => !r.fork && !r.archived)
      .slice(0, 5)
      .map((r) => ({ name: r.name, url: r.html_url, language: r.language, pushedAt: r.pushed_at }));
  } catch {
    return [];
  }
}

/** Null when GitHub refuses. It allows 60 requests an hour per network, so a shared Wi-Fi can run out. */
async function loadUser(signal) {
  try {
    const res = await fetchWithTimeout(`https://api.github.com/users/${USER}`, signal);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

async function loadContributionData(signal) {
  const [user, contribRes, repos] = await Promise.all([
    loadUser(signal),
    fetchWithTimeout(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`, signal),
    loadRecentRepos(signal),
  ]);

  if (!contribRes.ok) throw new Error("Contribution calendar unavailable right now.");

  const contrib = await contribRes.json();
  const allContributions = contrib?.contributions || [];
  const contributions = sliceLast12Months(allContributions);
  if (!contributions.length) throw new Error("Contribution calendar is empty.");

  const totalContrib = contributions.reduce((s, d) => s + (d.count || 0), 0);
  const { end } = getRolling12MonthRange();

  return {
    profileUrl: user?.html_url || SITE_PROFILE.githubUrl,
    totalContrib,
    streak: computeStreak(allContributions),
    longestStreak: computeLongestStreak(contributions),
    publicRepos: user?.public_repos ?? readCachedStats({ allowStale: true })?.publicRepos ?? null,
    activeDays: contributions.filter((d) => d.count > 0).length,
    complete: Boolean(user),
    contribYear: String(end.getFullYear()),
    heatWeeks: buildHeatWeeks(contributions),
    username: USER,
    repos,
  };
}

export function useGithubStats({ enabled = true } = {}) {
  const [data, setData] = useState(() => readCachedStats());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    if (!enabled) return undefined;

    if (attempt === 0 && readCachedStats()) {
      return undefined;
    }

    const controller = new AbortController();
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);
        const payload = await loadContributionData(controller.signal);
        if (cancelled) return;
        if (payload.complete) writeCachedStats(payload);
        setData(payload);
        setError(null);
      } catch (err) {
        if (cancelled) return;
        const stale = readCachedStats({ allowStale: true });
        if (stale) {
          setData(stale);
          setError(null);
        } else {
          setError(err?.message || "Failed to load GitHub contributions.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [enabled, attempt]);

  return { data, loading, error, retry };
}
