const pause = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
const idle = () => new Promise((resolve) => {
  if (window.requestIdleCallback) window.requestIdleCallback(resolve, { timeout: 3000 });
  else window.setTimeout(resolve, 200);
});

/** The page has loaded and the opening film is over. */
async function pageIsCalm() {
  if (document.readyState !== "complete") {
    await new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));
  }
  while (document.documentElement.classList.contains("intro-on")) await pause(400);
}

let line;

/** Runs jobs one at a time, in order, whenever the browser has nothing better to do. */
export function whenIdle(job) {
  line = (line ?? pageIsCalm()).then(idle).then(job).then(() => pause(250)).catch(() => {});
}
