import { useState, useEffect, useRef } from "react";

const IconMenu = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);
const IconX = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M18 6 6 18" /><path d="m6 6 12 12" />
  </svg>
);
const IconArrowRight = ({ size = 14, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
  </svg>
);

const NAV_ITEMS = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "GitHub", id: "github" },
  { name: "Experience", id: "experience" },
  { name: "Journey", id: "journey" },
  { name: "Certs", id: "certificates" },
  { name: "Resume", id: "resume" },
  { name: "Contact", id: "contact" },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressBarRef = useRef(null);
  const [overlayOpen, setOverlayOpen] = useState(false);

  const isClickScrolling = useRef(false);
  const clickScrollTimeout = useRef(0);

  useEffect(() => {
    const syncOverlay = () => {
      const open =
        document.documentElement.classList.contains("case-study-open") ||
        document.documentElement.classList.contains("cert-vault-open");
      setOverlayOpen(open);
      if (open) setMobileMenuOpen(false);
    };
    syncOverlay();
    const observer = new MutationObserver(syncOverlay);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0;

    const handleScrollProgress = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 20);

      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (progressBarRef.current && totalHeight > 0) {
        progressBarRef.current.style.width = `${(y / totalHeight) * 100}%`;
      }

      if (!isClickScrolling.current) {
        if (y < 80) {
          setActiveSection("home");
        } else if (y + window.innerHeight >= document.documentElement.scrollHeight - 80) {
          setActiveSection("contact");
        }
      }
    };

    const schedule = () => {
      if (raf) return;
      raf = requestAnimationFrame(handleScrollProgress);
    };

    const observerOptions = {
      root: null,
      rootMargin: "-35% 0px -64.9% 0px", // focus on an eye-level line 35% from the top
      threshold: 0,
    };

    const intersectingMap = new Map();

    const observer = new IntersectionObserver((entries) => {
      if (isClickScrolling.current) return;

      entries.forEach((entry) => {
        intersectingMap.set(entry.target.id, entry.isIntersecting);
      });

      const y = window.scrollY;
      if (y < 80 || y + window.innerHeight >= document.documentElement.scrollHeight - 80) {
        return;
      }

      for (const [id, isIntersecting] of intersectingMap.entries()) {
        if (isIntersecting) {
          setActiveSection(id);
          break;
        }
      }
    }, observerOptions);

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    handleScrollProgress();
    window.addEventListener("scroll", schedule, { passive: true });

    const onLenisScroll = () => schedule();
    const attachLenis = () => {
      if (window.lenis?.on) {
        window.lenis.on("scroll", onLenisScroll);
        return true;
      }
      return false;
    };

    let tries = 0;
    const interval = setInterval(() => {
      if (attachLenis() || ++tries > 40) clearInterval(interval);
    }, 100);

    return () => {
      window.removeEventListener("scroll", schedule);
      if (raf) cancelAnimationFrame(raf);
      clearInterval(interval);
      window.lenis?.off?.("scroll", onLenisScroll);
      observer.disconnect();
      if (clickScrollTimeout.current) clearTimeout(clickScrollTimeout.current);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    isClickScrolling.current = true;
    setActiveSection(id);

    const el = document.getElementById(id);
    if (!el) {
      isClickScrolling.current = false;
      return;
    }

    if (clickScrollTimeout.current) {
      clearTimeout(clickScrollTimeout.current);
    }

    const onScrollComplete = () => {
      isClickScrolling.current = false;
    };

    if (window.lenis) {
      window.lenis.scrollTo(el, {
        offset: -96,
        duration: 1.2,
        onComplete: onScrollComplete,
      });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      clickScrollTimeout.current = window.setTimeout(onScrollComplete, 1000);
    }
  };

  return (
    <>
      <header
        className={`portfolio-nav fixed top-6 left-0 w-full z-50 flex justify-center px-4 transition-all duration-300 ease-out ${
          overlayOpen
            ? "opacity-0 -translate-y-3 invisible pointer-events-none"
            : "opacity-100 translate-y-0 visible pointer-events-none"
        }`}
        aria-hidden={overlayOpen || undefined}
      >
        <div
          className={`nav-shell w-full max-w-6xl rounded-full border pointer-events-auto flex items-center justify-between px-5 sm:px-6 py-3 transition-all duration-500 ${
            scrolled
              ? "bg-[#0B1220]/85 border-[#00D4FF]/20 shadow-[0_16px_48px_rgba(0,0,0,0.55),0_0_20px_rgba(0,212,255,0.06)] backdrop-blur-xl"
              : "bg-[#111827]/40 border-white/[0.09] backdrop-blur-lg shadow-[0_8px_32px_rgba(0,0,0,0.25)]"
          }`}
        >
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            aria-label="Go to home section"
            className="flex items-center gap-2 cursor-pointer font-display text-lg font-bold tracking-tight text-white group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 rounded-lg transition-transform duration-200 hover:scale-[1.02]"
          >
            <span className="relative">
              Aniketh
              <span className="text-[#00D4FF] group-hover:text-[#7B61FF] transition-colors duration-300">
                .dev
              </span>
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#00D4FF] to-[#7B61FF] group-hover:w-full transition-all duration-300" />
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-2.5 xl:px-3.5 py-2 text-[12px] xl:text-[13px] font-semibold tracking-wide transition-all duration-300 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 ${
                    isActive
                      ? "text-[#00D4FF] bg-[#00D4FF]/[0.08] border border-[#00D4FF]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                      : "text-slate-300 hover:text-slate-100 border border-transparent"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <button
              type="button"
              onClick={() => handleNavClick("contact")}
              aria-label="Go to contact section"
              className="px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B1220] bg-gradient-to-r from-[#00D4FF] to-[#7B61FF] rounded-full cursor-pointer transition-all duration-300 flex items-center gap-2 group shadow-[0_4px_18px_rgba(0,212,255,0.28)] hover:shadow-[0_6px_22px_rgba(0,212,255,0.35)] hover:-translate-y-px hover:scale-[1.04] active:scale-98 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
            >
              <span>Connect</span>
              <IconArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>

          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              className="p-2 text-slate-300 hover:text-white border border-white/[0.1] hover:border-[#00D4FF]/30 bg-[#111827]/50 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
            >
              {mobileMenuOpen ? <IconX size={18} /> : <IconMenu size={18} />}
            </button>
          </div>
        </div>

        <div className="absolute -bottom-1 left-0 w-full flex justify-center px-4 sm:px-6 pointer-events-none">
          <div className="w-full max-w-6xl h-[1.5px] bg-white/5 rounded-full overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full bg-gradient-to-r from-[#00D4FF] to-[#7B61FF] shadow-[0_0_6px_rgba(0,212,255,0.45)] transition-[width] duration-150 ease-out"
              style={{ width: "0%" }}
            />
          </div>
        </div>
      </header>

      {mobileMenuOpen && !overlayOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu backdrop"
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden nav-menu-backdrop"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            id="mobile-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed top-24 left-4 right-4 z-40 lg:hidden rounded-[22px] border border-white/[0.1] bg-[#0B1220]/95 backdrop-blur-2xl shadow-[0_24px_64px_-16px_rgba(0,0,0,0.65)] p-5 sm:p-6 flex flex-col gap-2.5 nav-menu-panel"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={activeSection === item.id ? "page" : undefined}
                className={`py-3 px-4 rounded-[14px] text-left text-sm font-semibold border border-transparent transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 ${
                  activeSection === item.id
                    ? "text-[#00D4FF] bg-[#00D4FF]/[0.08] border-[#00D4FF]/25"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.03]"
                }`}
              >
                {item.name === "Certs" ? "Certificates" : item.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick("contact")}
              className="mt-2 py-3.5 text-center bg-gradient-to-r from-[#00D4FF] to-[#7B61FF] rounded-[16px] text-[#0B1220] text-sm font-bold uppercase tracking-wider shadow-[0_4px_18px_rgba(0,212,255,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
            >
              Connect
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;
