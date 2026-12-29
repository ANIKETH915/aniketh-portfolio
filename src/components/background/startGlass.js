import { glassField } from "./glass";

export function startGlass(host) {
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let worker, field, stopped = false;
  const canvas = () => {
    const el = document.createElement("canvas");
    host.replaceChildren(el);
    return el;
  };
  const send = data => worker ? worker.postMessage(data) : field?.update(data);
  const reading = () => host.classList.toggle("reading", window.scrollY > innerHeight * .23);
  const fit = () => send({
    width: host.clientWidth, height: host.clientHeight, dpr: devicePixelRatio, scroll: window.scrollY,
  });
  const sync = () => send({
    paused: document.hidden || root.matches(".lightbox-open,.intro-on"),
    still: reduced.matches || root.classList.contains("still"),
  });
  const fallback = () => {
    if (stopped || field) return;
    worker?.terminate();
    worker = null;
    try { field = glassField(canvas()); }
    catch { host.classList.add("no-gl"); }
    fit();
    sync();
  };
  try {
    const surface = canvas().transferControlToOffscreen();
    worker = new Worker(new URL("./glass.worker.js", import.meta.url), { type: "module" });
    worker.onerror = fallback;
    worker.postMessage({ canvas: surface }, [surface]);
  } catch { fallback(); }

  const pointer = e => {
    if (e.pointerType === "mouse" && !reduced.matches) send({ x: e.clientX / innerWidth, y: e.clientY / innerHeight });
  };
  const moveTo = y => {
    if (reduced.matches) return;
    if (worker || field) send({ scroll: y });
    else host.style.setProperty("--roll", y * .04 + "deg");
  };
  const scroll = () => {
    reading();
    moveTo(window.scrollY);
  };
  const resize = new ResizeObserver(fit);
  let study = null;
  const onStudyScroll = () => moveTo(study.scrollTop);
  const changes = new MutationObserver(() => {
    sync();
    const next = root.classList.contains("case-study-open") ? document.querySelector(".study") : null;
    if (next === study) return;
    study?.removeEventListener("scroll", onStudyScroll);
    study = next;
    study?.addEventListener("scroll", onStudyScroll, { passive: true });
    moveTo(study?.scrollTop ?? window.scrollY);
  });
  reading();
  resize.observe(host);
  changes.observe(root, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("scroll", scroll, { passive: true });
  window.addEventListener("pointermove", pointer, { passive: true });
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);
  fit();
  sync();
  return () => {
    stopped = true;
    resize.disconnect();
    changes.disconnect();
    study?.removeEventListener("scroll", onStudyScroll);
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("pointermove", pointer);
    document.removeEventListener("visibilitychange", sync);
    reduced.removeEventListener("change", sync);
    worker?.terminate();
    field?.stop();
    host.replaceChildren();
  };
}
