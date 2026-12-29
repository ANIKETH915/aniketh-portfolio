/**
 * Below-the-fold sections mount lazily, so a jump first asks them all to mount;
 * otherwise the target would keep moving while the page scrolls to it.
 */
export const MOUNT_EVENT = "mount-sections";
export const REPLAY_EVENT = "replay-intro";
export const SKIP_EVENT = "skip-intro";

let loaders = [];
export const registerSections = (list) => {
  loaders = list;
};

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

/** Late content above the target can move it during the scroll. Correct once, unless the visitor took over. */
function settle(el, reduce) {
  let mine = true;
  const release = () => {
    mine = false;
  };
  const inputs = ["wheel", "touchstart", "keydown", "pointerdown"];
  inputs.forEach((t) => window.addEventListener(t, release, { passive: true, once: true }));
  window.setTimeout(() => {
    inputs.forEach((t) => window.removeEventListener(t, release));
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    if (mine && Math.abs(el.getBoundingClientRect().top - margin) > 8) {
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  }, 1700);
}

/** Mounts every section, so that its height is final and its listeners are ready. */
async function mountAll() {
  window.dispatchEvent(new Event(MOUNT_EVENT));
  await Promise.allSettled(loaders.map((load) => load()));
  await nextFrame();
}

export async function goTo(id, { focus = true } = {}) {
  window.dispatchEvent(new Event(SKIP_EVENT));
  if (id !== "home") {
    await mountAll();
  }
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (id === "home") window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  if (id !== "home") settle(el, reduce);
  if (focus) {
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
}
