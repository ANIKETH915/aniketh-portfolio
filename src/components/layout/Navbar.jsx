import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SITE_PROFILE } from "@/data/siteProfile";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import { useScrollLock } from "@/hooks/useScrollLock";
import { goTo } from "@/lib/navigate";
import { Flight } from "@/components/background/PaperPlane";
import "./navbar.css";

/* The stops of the journey, in page order. */
const STOPS = [
  { id: "about", name: "About" },
  { id: "skills", name: "Skills" },
  { id: "projects", name: "Projects" },
  { id: "experience", name: "Experience" },
  { id: "certificates", name: "Certificates" },
  { id: "github", name: "GitHub" },
  { id: "resume", name: "Resume" },
];
const ROUTE = ["home", ...STOPS.map((s) => s.id), "contact"];

const Mark = () => (
  <svg className="nav-mark" aria-hidden="true" viewBox="0 0 58 44">
    <path pathLength="1" d="M3 39 21 5l18 34M10 27h19" />
    <path pathLength="1" d="M50 9c-5-7-21-5-21 4 0 10 23 7 23 18 0 9-13 11-21 6" />
  </svg>
);

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [covered, setCovered] = useState(false);
  const [over, setOver] = useState(false);
  const top = useRef(null);
  const bar = useRef(null);
  const menu = useRef(null);
  const heading = useRef(null);
  const passing = useRef("home");
  const close = useCallback(() => setOpen(false), []);

  useDialogA11y({ isOpen: open, onClose: close, dialogRef: menu });
  useScrollLock(open);

  /* A full-screen dialog hides the bar entirely. */
  useEffect(() => {
    const root = document.documentElement;
    const mo = new MutationObserver(() => setCovered(root.classList.contains("case-study-open")));
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver((seen) => seen.forEach((e) => {
      /* On a chosen jump the plane flies straight there, past the stops in between. */
      if (!e.isIntersecting) return;
      passing.current = e.target.id;
      if (heading.current && heading.current !== e.target.id) return;
      heading.current = null;
      setActive(e.target.id);
    }), { rootMargin: "-24% 0px -75% 0px" });
    ROUTE.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const above = new IntersectionObserver(([e]) => setOver(!e.isIntersecting));
    above.observe(top.current);
    /* Taking over the scroll cancels the chosen jump. */
    const free = () => {
      if (!heading.current) return;
      heading.current = null;
      setActive(passing.current);
    };
    window.addEventListener("wheel", free, { passive: true });
    window.addEventListener("touchmove", free, { passive: true });
    /* The menu belongs to small screens; widening the window puts it away. */
    const wide = window.matchMedia("(min-width: 1100px)");
    const onWide = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onWide);
    return () => {
      io.disconnect();
      above.disconnect();
      window.removeEventListener("wheel", free);
      window.removeEventListener("touchmove", free);
      wide.removeEventListener("change", onWide);
    };
  }, []);

  /* The plane waits exactly under the current stop, whatever the font or window width. */
  useLayoutEffect(() => {
    const host = bar.current;
    const land = () => {
      const width = host.clientWidth;
      const stop = host.querySelector("[data-stop][aria-current]");
      const x = active === "home" || !width ? 0
        : stop?.offsetWidth ? (stop.offsetLeft + stop.offsetWidth / 2) / width
        : ROUTE.indexOf(active) / (ROUTE.length - 1);
      host.style.setProperty("--way", x.toFixed(4));
    };
    land();
    const size = new ResizeObserver(land);
    size.observe(host);
    size.observe(host.querySelector(".nav-list"));
    return () => size.disconnect();
  }, [active]);

  const go = (id) => {
    heading.current = id === passing.current ? null : id;
    setActive(id);
    if (!open) return goTo(id);
    setOpen(false);
    window.setTimeout(() => goTo(id), 60);
  };

  const here = ROUTE.indexOf(active);

  return (
    <>
    <span ref={top} className="nav-top" aria-hidden="true" />
    <header className={over ? "nav is-over" : "nav"} inert={covered || undefined}>
      <div className="nav-bar" ref={bar}>
        <button type="button" className="nav-brand" onClick={() => go("home")} aria-label="Aniketh Shringeshwar, back to the top">
          <Mark />
          <span className="nav-name"><strong>Aniketh</strong><em>Shringeshwar</em></span>
        </button>
        <nav aria-label="Primary" className="nav-list">
          {STOPS.map(({ id, name }, i) => (
            <button key={id} type="button" data-stop={here > i ? "passed" : ""} onClick={() => go(id)} aria-current={active === id ? "location" : undefined}>
              <span>{name}</span>
            </button>
          ))}
        </nav>
        <button type="button" className="nav-talk" data-stop="" onClick={() => go("contact")} aria-current={active === "contact" ? "location" : undefined}>
          Let&rsquo;s talk <ArrowUpRight size={18} aria-hidden="true" />
        </button>
        <button type="button" className="nav-toggle" onClick={() => setOpen(true)} aria-expanded={open} aria-label="Open menu">
          <i /><i />
        </button>
        <span className="nav-way" aria-hidden="true">
          <i />
          <span><b key={active}><Flight /></b></span>
        </span>
      </div>

      {open && (
        <div id="mobile-menu" ref={menu} className="menu" role="dialog" aria-modal="true" aria-label="Menu" tabIndex={-1}>
          <div className="menu-top">
            <span className="nav-brand"><Mark /></span>
            <button type="button" className="menu-close" onClick={close} aria-label="Close menu">
              <X size={24} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile">
            {[{ id: "home", name: "Home" }, ...STOPS, { id: "contact", name: "Let\u2019s talk" }].map(({ id, name }, i) => (
              <button key={id} type="button" style={{ "--i": i }} data-stop={here > i ? "passed" : ""} onClick={() => go(id)} aria-current={active === id ? "location" : undefined}>
                {active === id && <Flight />}
                {name}
              </button>
            ))}
          </nav>
          <div className="menu-links">
            <a href={SITE_PROFILE.githubUrl} target="_blank" rel="noopener noreferrer"><FaGithub size={18} aria-hidden="true" /> GitHub</a>
            <a href={SITE_PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer"><FaLinkedinIn size={18} aria-hidden="true" /> LinkedIn</a>
          </div>
        </div>
      )}
    </header>
    </>
  );
};

export default Navbar;
