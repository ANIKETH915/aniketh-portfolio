import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { REPLAY_EVENT, SKIP_EVENT } from "@/lib/navigate";
import { startIntro } from "./timeline";

const SEEN_KEY = "aniketh-intro-seen";
const EDITION = "dombivli-express";
/** Longest wait for the font, portrait and city before the opening starts anyway. */
const READY_MS = 1800;
const SCROLL_KEYS = new Set(["Escape", "ArrowDown", "PageDown", "End", " "]);

const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** It plays once per visitor. The footer can replay it. */
function shouldPlay() {
  if (typeof window === "undefined" || prefersReduced() || !Element.prototype.animate) return false;
  const forced = /[?&]intro=(skip|play)\b/.exec(window.location.search)?.[1];
  if (forced) return forced === "play";
  if (window.location.hash && window.location.hash !== "#home") return false;
  if (window.scrollY > 40) return false;
  try {
    return localStorage.getItem(SEEN_KEY) !== EDITION;
  } catch {
    return true;
  }
}

function remember() {
  try {
    localStorage.setItem(SEEN_KEY, EDITION);
  } catch {
    // Private mode: the opening simply plays again next time.
  }
}

const ready = (op) =>
  Promise.race([
    Promise.all([
      document.fonts?.load('660 40px "Lines Sans"'),
      ...[...op.closest(".hero").querySelectorAll(".hero-photo, .op-city")].map((img) => img.decode().catch(() => {})),
    ]),
    new Promise((resolve) => window.setTimeout(resolve, READY_MS)),
  ]).catch(() => {});

/** The photo stays in its final layout. Skipping simply ends the entrance. */
export function useIntro(rootRef) {
  const [playing, setPlaying] = useState(shouldPlay);
  const skipRef = useRef(null);
  const skip = useCallback(() => skipRef.current?.(), []);

  useLayoutEffect(() => {
    if (!playing || !rootRef.current) return undefined;
    const root = rootRef.current;
    const op = root.querySelector("[data-op]");
    const html = document.documentElement;
    let list = [];
    let done = false;
    html.classList.add("intro-on");
    const release = () => {
      done = true;
      list.forEach((animation) => animation.cancel());
      html.classList.remove("intro-on");
    };
    const finish = () => {
      if (done) return;
      release();
      remember();
      setPlaying(false);
    };
    skipRef.current = finish;
    ready(op).then(() => {
      if (done) return;
      list = startIntro(root);
      return Promise.all(list.map((animation) => animation.finished));
    }).then(finish, finish);

    const key = (event) => {
      if (SCROLL_KEYS.has(event.key) && !event.target.closest?.("button, a")) finish();
      else if (event.key === "Escape") finish();
    };
    const focus = (event) => {
      if (!op.contains(event.target)) finish();
    };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const events = [
      [window, "wheel", finish], [window, "touchmove", finish],
      [window, "keydown", key], [window, "focusin", focus],
      [window, SKIP_EVENT, finish], [motion, "change", finish],
    ];
    events.forEach(([target, name, handler]) => target.addEventListener(name, handler, { passive: true }));
    return () => {
      release();
      skipRef.current = null;
      events.forEach(([target, name, handler]) => target.removeEventListener(name, handler));
    };
  }, [playing, rootRef, skip]);

  useEffect(() => {
    const replay = () => {
      if (prefersReduced()) return;
      window.scrollTo({ top: 0, behavior: "instant" });
      document.activeElement?.blur?.();
      setPlaying(true);
    };
    window.addEventListener(REPLAY_EVENT, replay);
    return () => window.removeEventListener(REPLAY_EVENT, replay);
  }, []);

  return { playing, skip };
}
