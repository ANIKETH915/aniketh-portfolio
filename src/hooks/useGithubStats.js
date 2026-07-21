import { useEffect, useState, useCallback } from "react";

const USER = "ANIKETH915";
const CACHE_KEY = "gh-stats-aniketh-v4-rolling-12m";
const CACHE_MS = 1000 * 60 * 30;

function toDateKey(date) {
  return date.toISOString().slice(0, 10);
}

/** Rolling window: today back exactly 12 months (inclusive). */
function getRolling12MonthRange(now = new Date()) {
  const end = new Date(now);
  end.setHours(12, 0, 0, 0);
  const start = new Date(end);
  start.setFullYear(start.getFullYear() - 1);
  return { start, end, startKey: toDateKey(start), endKey: toDateKey(end) };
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
  for (let i = 0; i < 400; i++) {
    const key = toDateKey(cursor);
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

  const first = new Date(days[0].date + "T12:00:00");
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

async function loadContributionData() {
  const [userRes, contribRes] = await Promise.all([
    fetch(`https://api.github.com/users/${USER}`),
    fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`),
  ]);

  if (!userRes.ok) throw new Error("GitHub user fetch failed");
  if (!contribRes.ok) throw new Error("Contribution calendar fetch failed");

  const user = await userRes.json();
  const contrib = await contribRes.json();
  const allContributions = contrib?.contributions || [];
  const contributions = sliceLast12Months(allContributions);

  const totalContrib = contributions.reduce((s, d) => s + (d.count || 0), 0);
  const { end } = getRolling12MonthRange();
  const year = toDateKey(end).slice(0, 4);

  return {
    profileUrl: user.html_url || `https://github.com/${USER}`,
    totalContrib,
    streak: computeStreak(allContributions),
    contribYear: year,
    heatWeeks: buildHeatWeeks(contributions),
  };
}

/**
 * @param {{ enabled?: boolean }} options
 */
export function useGithubStats({ enabled = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.ts < CACHE_MS) {
          setData(parsed.data);
          setError(null);
          setLoading(false);
          return;
        }
      }

      const payload = await loadContributionData();
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: payload }));
      setData(payload);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to load GitHub contributions");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    let cancelled = false;

    (async () => {
      if (cancelled) return;
      await load();
    })();

    return () => {
      cancelled = true;
    };
  }, [enabled, load]);

  return { data, loading, error };
}
