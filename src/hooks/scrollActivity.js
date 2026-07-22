/**
 * Global scroll activity signal for pausing non-essential animations/GPU work.
 * Uses documentElement class `app-scrolling` — CSS and JS can subscribe.
 */
let scrolling = false;
let timer = 0;
let listeners = new Set();
let wired = false;

const IDLE_MS = 140;

function emit(next) {
  if (scrolling === next) return;
  scrolling = next;
  const root = document.documentElement;
  if (next) root.classList.add("app-scrolling");
  else root.classList.remove("app-scrolling", "universe-scrolling");
  listeners.forEach((fn) => {
    try {
      fn(next);
    } catch {
      /* ignore */
    }
  });
}

function mark() {
  emit(true);
  window.clearTimeout(timer);
  timer = window.setTimeout(() => emit(false), IDLE_MS);
}

function wire() {
  if (wired || typeof window === "undefined") return;
  wired = true;

  window.addEventListener("scroll", mark, { passive: true });
  window.addEventListener("wheel", mark, { passive: true });
  window.addEventListener("touchmove", mark, { passive: true });

  const attachLenis = () => {
    if (window.lenis?.on) {
      window.lenis.on("scroll", mark);
      return true;
    }
    return false;
  };
  if (!attachLenis()) {
    let tries = 0;
    const id = setInterval(() => {
      if (attachLenis() || ++tries > 50) clearInterval(id);
    }, 100);
  }
}

export function onScrollActivity(fn) {
  wire();
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function initScrollActivity() {
  wire();
}

export function triggerScrollActivity() {
  mark();
}
