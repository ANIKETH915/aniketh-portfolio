import { useRef, useState, useEffect, useCallback } from "react";
import MagneticButton from "@/components/ui/MagneticButton";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import ProfileCard from "./ProfileCard";

const IconArrowRight = ({ size = 15, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
  </svg>
);
const IconDownload = ({ size = 14, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" />
  </svg>
);
const IconMail = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
  </svg>
);
const IconGithub = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);
const IconLinkedin = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const COLORS = {
  cyan: "#00D4FF",
  purple: "#7B61FF",
  deep: "#0B1220",
  white: "#FFFFFF",
};

const TYPING_ROLES = [
  "AI & Data Science Engineer",
  "Full Stack Developer",
  "Java Developer",
  "Machine Learning Enthusiast",
  "Software Developer",
  "Problem Solver",
];

const HERO_STATS = [
  { value: 8, suffix: "+", label: "Projects" },
  { value: 13, suffix: "+", label: "Technologies" },
  { value: 550, suffix: "+", label: "Git Contributions" },
  { value: 15, suffix: "K+", label: "Lines of Code" },
];

const SOCIAL_LINKS = [
  {
    icon: IconGithub,
    href: "https://github.com/ANIKETH915",
    label: "GitHub",
    external: true,
  },
  {
    icon: IconLinkedin,
    href: "https://www.linkedin.com/in/aniketh-shringeshwar123/",
    label: "LinkedIn",
    external: true,
  },
  {
    icon: IconMail,
    href: "mailto:anikethbhat710@gmail.com",
    label: "Email",
  },
  {
    icon: IconDownload,
    href: "/resume/Aniketh_M_Shringeshwar_Resume.pdf",
    label: "Resume",
    download: "Aniketh_M_Shringeshwar_Resume.pdf",
  },
];

const Hero = () => {
  const [typedText, setTypedText] = useState("");
  const [typingIndex, setTypingIndex] = useState(0);
  const [phase, setPhase] = useState("typing");
  const [roleOpacity, setRoleOpacity] = useState(1);
  const [enableTilt, setEnableTilt] = useState(false);
  const [typingReady, setTypingReady] = useState(false);
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const fullName = "Aniketh M Shringeshwar";

  useEffect(() => {
    const enable = () => setEnableTilt(true);
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(enable, { timeout: 2400 });
      return () => cancelIdleCallback(id);
    }
    const t = window.setTimeout(enable, 2000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const ready = () => setTypingReady(true);
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(ready, { timeout: 900 });
      return () => cancelIdleCallback(id);
    }
    const t = window.setTimeout(ready, 400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!typingReady) return;
    const current = TYPING_ROLES[typingIndex];
    let timeout;

    if (phase === "typing") {
      if (typedText === current) {
        timeout = setTimeout(() => setPhase("holding"), 0);
      } else {
        timeout = setTimeout(() => {
          setTypedText(current.substring(0, typedText.length + 1));
        }, 70);
      }
    } else if (phase === "holding") {
      timeout = setTimeout(() => {
        setRoleOpacity(0);
        setPhase("fading");
      }, 2000);
    } else if (phase === "fading") {
      timeout = setTimeout(() => {
        setTypedText("");
        setTypingIndex((prev) => (prev + 1) % TYPING_ROLES.length);
        setRoleOpacity(1);
        setPhase("typing");
      }, 320);
    }

    return () => clearTimeout(timeout);
  }, [typedText, typingIndex, phase, typingReady]);

  const containerRectRef = useRef(null);
  const tiltRafRef = useRef(0);

  useEffect(() => {
    return () => {
      if (tiltRafRef.current) cancelAnimationFrame(tiltRafRef.current);
    };
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      if (!enableTilt || !containerRef.current) return;
      if (!containerRectRef.current) {
        containerRectRef.current = containerRef.current.getBoundingClientRect();
      }
      const { left, top, width, height } = containerRectRef.current;
      mouseRef.current = {
        x: (e.clientX - left) / width - 0.5,
        y: (e.clientY - top) / height - 0.5,
      };

      if (!tiltRafRef.current) {
        tiltRafRef.current = requestAnimationFrame(() => {
          tiltRafRef.current = 0;
          window.dispatchEvent(new Event("hero-tilt"));
        });
      }
    },
    [enableTilt]
  );

  const handleMouseLeave = useCallback(() => {
    containerRectRef.current = null;
    mouseRef.current = { x: 0, y: 0 };
    window.dispatchEvent(new Event("hero-tilt"));
  }, []);

  const handleScrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.lenis) {
      window.lenis.scrollTo(el, { offset: -96, duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center scroll-mt-28 pt-24 pb-18 sm:pt-28 sm:pb-22 lg:pb-24 px-4 sm:px-6 lg:px-8 overflow-x-hidden bg-transparent"
    >
      <div className="relative z-10 w-full max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.35fr)] gap-14 lg:gap-20 xl:gap-24 items-center lg:pl-2 xl:pl-4">
        <div className="flex w-full justify-center lg:justify-start order-first hero-reveal hero-reveal-d0">
          <ProfileCard enableTilt={enableTilt} mouseRef={mouseRef} />
        </div>

        <div className="relative flex w-full justify-center lg:justify-start lg:-translate-x-6 xl:-translate-x-10">
          <div className="relative z-10 flex w-full max-w-[680px] lg:max-w-[720px] flex-col items-center lg:items-start text-center lg:text-left gap-5 sm:gap-6">
            <div className="hero-hello-badge-float inline-flex shrink-0 self-center lg:self-start hero-reveal hero-reveal-d1">
              <div
                className="group/badge relative rounded-full p-[1px] transition-shadow duration-300 hover:shadow-[0_0_28px_rgba(0,212,255,0.35),0_0_48px_rgba(123,97,255,0.2)]"
                style={{
                  background: `linear-gradient(90deg, ${COLORS.cyan}cc, ${COLORS.purple}99, ${COLORS.cyan}cc)`,
                  boxShadow: `0 0 24px ${COLORS.cyan}28, 0 0 40px ${COLORS.purple}18`,
                }}
              >
                <div
                  className="flex items-center gap-2.5 sm:gap-3 rounded-full border border-white/[0.1] px-4 py-2.5 sm:px-5 sm:py-3 backdrop-blur-xl"
                  style={{
                    background: "rgba(17,24,39,0.72)",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
                  }}
                >
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span
                      className="absolute inline-flex h-full w-full rounded-full opacity-60 hero-pulse-dot"
                      style={{ background: COLORS.cyan }}
                    />
                    <span
                      className="relative inline-flex h-2 w-2 rounded-full"
                      style={{
                        background: COLORS.cyan,
                        boxShadow: `0 0 8px ${COLORS.cyan}`,
                      }}
                    />
                  </span>
                  <span className="text-sm leading-none" aria-hidden="true">
                    👋
                  </span>
                  <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-cyan-100/95">
                    Hello World, I&apos;m
                  </span>
                </div>
              </div>
            </div>

            <h1
              className="w-full max-w-full whitespace-normal sm:whitespace-nowrap text-[clamp(1.2rem,5.2vw,2.85rem)] font-semibold font-display tracking-[-0.04em] leading-[1.15] hero-reveal hero-reveal-d2"
              style={{
                background: `linear-gradient(135deg, ${COLORS.white} 0%, ${COLORS.cyan} 48%, ${COLORS.purple} 100%)`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              {fullName}
            </h1>

            <div className="flex w-full flex-col items-center lg:items-start gap-3 hero-reveal hero-reveal-d3">
              <div
                className="relative w-full max-w-[420px] h-9 sm:h-10 overflow-hidden self-center lg:self-start"
                aria-live="polite"
                aria-atomic="true"
              >
                <div className="absolute inset-0 flex items-center justify-start gap-0.5 text-left">
                  <span
                    className="inline-block max-w-[calc(100%-12px)] overflow-hidden whitespace-nowrap text-[clamp(0.95rem,2.4vw,1.35rem)] font-semibold tracking-[-0.015em] transition-opacity duration-300 ease-out"
                    style={{
                      opacity: roleOpacity,
                      background: `linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.purple})`,
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    }}
                  >
                    {typedText}
                  </span>
                  <span
                    className="inline-block h-5 w-[2px] sm:h-6 shrink-0 animate-pulse"
                    style={{
                      opacity: roleOpacity,
                      background: COLORS.cyan,
                      boxShadow: `0 0 10px ${COLORS.cyan}`,
                      transition: "opacity 300ms ease-out",
                    }}
                  />
                </div>
              </div>
              <div
                className="h-px w-20 sm:w-24 rounded-full overflow-hidden relative self-center lg:self-start"
                style={{
                  background: `linear-gradient(90deg, ${COLORS.cyan}99, ${COLORS.purple}66, transparent)`,
                }}
              >
                <div className="absolute inset-y-0 w-1/3 hero-name-shine bg-gradient-to-r from-transparent via-white/70 to-transparent" />
              </div>
            </div>

            <p className="w-full max-w-md lg:max-w-lg text-[14.5px] sm:text-[15.5px] leading-[1.8] tracking-[0.01em] text-slate-300 font-normal hero-reveal hero-reveal-d4">
              Build scalable software, intelligent AI systems and modern web
              applications focused on performance, clean architecture and
              exceptional user experience.
            </p>

            <div className="flex w-full flex-col gap-3.5 sm:flex-row sm:items-stretch hero-reveal hero-reveal-d5">
              <MagneticButton
                onClick={() => handleScrollToSection("projects")}
                ariaLabel="View projects section"
                className="group relative w-full sm:flex-1 min-h-[3.35rem] overflow-hidden rounded-2xl px-7 py-3.5 text-white font-semibold text-[12px] uppercase tracking-[0.16em] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,212,255,0.32),0_6px_20px_rgba(123,97,255,0.22)]"
              >
                <span
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${COLORS.cyan} 0%, ${COLORS.purple} 100%)`,
                  }}
                />
                <span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{
                    background: `linear-gradient(135deg, ${COLORS.purple} 0%, ${COLORS.cyan} 100%)`,
                  }}
                />
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[-16deg]" />
                <span className="relative flex items-center gap-2.5">
                  View Projects
                  <IconArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                  />
                </span>
              </MagneticButton>

              <MagneticButton
                href="/resume/Aniketh_M_Shringeshwar_Resume.pdf"
                download="Aniketh_M_Shringeshwar_Resume.pdf"
                ariaLabel="Download Resume"
                className="group relative w-full sm:flex-1 min-h-[3.35rem] overflow-hidden rounded-2xl px-7 py-3.5 font-semibold text-[12px] uppercase tracking-[0.16em] text-white/90 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <span
                  className="absolute inset-0 rounded-2xl border border-white/[0.14] bg-white/[0.05] backdrop-blur-md transition-all duration-300 group-hover:border-[#00D4FF]/50 group-hover:bg-white/[0.08] group-hover:shadow-[0_0_0_1px_rgba(0,212,255,0.3),0_0_32px_rgba(0,212,255,0.18),0_0_48px_rgba(123,97,255,0.12)]"
                  style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)" }}
                />
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-16deg]" />
                <span className="relative flex items-center gap-2.5">
                  <IconDownload
                    size={14}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  Download Resume
                </span>
              </MagneticButton>
            </div>

            <div className="grid w-full grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5 hero-reveal hero-reveal-d6">
              {HERO_STATS.map((metric, index) => (
                <div
                  key={metric.label}
                  className="group/stat relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111827]/50 backdrop-blur-md min-h-[5.25rem] h-full p-3.5 sm:p-4 flex flex-col items-center justify-center text-center gap-1.5 transition-all duration-300 hover:-translate-y-[3px] hover:border-[#00D4FF]/30 hover:shadow-[0_12px_28px_-14px_rgba(0,212,255,0.25)]"
                  style={{
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
                    background: `linear-gradient(165deg, rgba(17,24,39,0.55) 0%, rgba(11,18,32,0.7) 100%)`,
                    animationDelay: `${0.95 + index * 0.08}s`,
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/stat:opacity-100"
                    style={{
                      background: `radial-gradient(circle at 50% 0%, ${COLORS.cyan}14 0%, transparent 65%)`,
                    }}
                  />
                  <span className="relative text-xl sm:text-[1.35rem] font-semibold font-display tracking-tight tabular-nums text-white transition-colors duration-300 group-hover/stat:text-[#00D4FF]">
                    <AnimatedCounter
                      value={metric.value}
                      suffix={metric.suffix}
                      delay={1000 + index * 120}
                    />
                  </span>
                  <span className="relative text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400 leading-tight">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="relative z-20 flex w-full items-center justify-center lg:justify-start gap-3 sm:gap-3.5 hero-reveal hero-reveal-d7">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    download={social.download || undefined}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    aria-label={social.label}
                    className="relative flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-[#111827]/55 text-slate-300 backdrop-blur-md transition-all duration-300 hover:-translate-y-[3px] hover:border-[#00D4FF]/45 hover:text-[#00D4FF] hover:shadow-[0_0_20px_rgba(0,212,255,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 active:scale-95"
                    style={{
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.07)",
                    }}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => handleScrollToSection("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 rounded-full"
        aria-label="Scroll to about section"
      >
        <div className="relative flex h-9 w-5 items-start justify-center rounded-full border border-white/15 bg-white/[0.03] pt-1.5 backdrop-blur-sm group-hover:border-[#00D4FF]/35 transition-colors duration-300">
          <div
            className="h-1.5 w-1 rounded-full hero-scroll-dot"
            style={{
              background: COLORS.cyan,
              boxShadow: `0 0 6px ${COLORS.cyan}`,
            }}
          />
        </div>
        <span className="text-[9px] uppercase font-mono tracking-[0.22em] text-slate-400 group-hover:text-[#00D4FF]/80 transition-colors duration-300">
          Scroll
        </span>
      </button>
    </section>
  );
};

export default Hero;
