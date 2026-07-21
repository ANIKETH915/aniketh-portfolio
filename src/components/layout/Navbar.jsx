import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";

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
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateFromScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((y / totalHeight) * 100);
      }

      const scrollPosition = y + window.innerHeight / 3;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(item.id);
        }
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });

    const onLenisScroll = () => updateFromScroll();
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
      window.removeEventListener("scroll", updateFromScroll);
      clearInterval(interval);
      window.lenis?.off?.("scroll", onLenisScroll);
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
    const el = document.getElementById(id);
    if (!el) return;
    if (window.lenis) {
      window.lenis.scrollTo(el, { offset: -96, duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header className="fixed top-6 left-0 w-full z-50 flex justify-center px-4 pointer-events-none">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full max-w-6xl rounded-full border pointer-events-auto flex items-center justify-between px-5 sm:px-6 py-3 transition-all duration-500 ${
            scrolled
              ? "bg-[#0B1220]/85 border-[#00D4FF]/20 shadow-[0_16px_48px_rgba(0,0,0,0.55),0_0_20px_rgba(0,212,255,0.06)] backdrop-blur-xl"
              : "bg-[#111827]/40 border-white/[0.09] backdrop-blur-lg shadow-[0_8px_32px_rgba(0,0,0,0.25)]"
          }`}
        >
          <motion.button
            type="button"
            onClick={() => handleNavClick("home")}
            aria-label="Go to home section"
            className="flex items-center gap-2 cursor-pointer font-display text-lg font-bold tracking-tight text-white group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 rounded-lg"
            whileHover={{ scale: 1.02 }}
          >
            <span className="relative">
              Aniketh
              <span className="text-[#00D4FF] group-hover:text-[#7B61FF] transition-colors duration-300">
                .dev
              </span>
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#00D4FF] to-[#7B61FF] group-hover:w-full transition-all duration-300" />
            </span>
          </motion.button>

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
                      ? "text-[#00D4FF]"
                      : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-[#00D4FF]/[0.08] border border-[#00D4FF]/25 rounded-full -z-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <motion.button
              type="button"
              onClick={() => handleNavClick("contact")}
              aria-label="Go to contact section"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0B1220] bg-gradient-to-r from-[#00D4FF] to-[#7B61FF] rounded-full cursor-pointer transition-all duration-300 flex items-center gap-2 group shadow-[0_4px_18px_rgba(0,212,255,0.28)] hover:shadow-[0_6px_22px_rgba(0,212,255,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
            >
              <span>Connect</span>
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </motion.button>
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
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </motion.div>

        <div className="absolute -bottom-1 left-0 w-full flex justify-center px-4 sm:px-6 pointer-events-none">
          <div className="w-full max-w-6xl h-[1.5px] bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#00D4FF] to-[#7B61FF] shadow-[0_0_6px_rgba(0,212,255,0.45)]"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-label="Close menu backdrop"
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              id="mobile-nav-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed top-24 left-4 right-4 z-40 lg:hidden rounded-[22px] border border-white/[0.1] bg-[#0B1220]/95 backdrop-blur-2xl shadow-[0_24px_64px_-16px_rgba(0,0,0,0.65)] p-5 sm:p-6 flex flex-col gap-2.5"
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
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
