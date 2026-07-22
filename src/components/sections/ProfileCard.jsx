import { useRef, useEffect } from "react";

const profileImg = "/aniketh_profile.webp";

const COLORS = {
  cyan: "#00D4FF",
  purple: "#7B61FF",
  deep: "#0B1220",
  white: "#FFFFFF",
};

const ORBIT_RINGS = [
  { size: 340, opacity: 0.18, dur: 80, reverse: false },
  { size: 420, opacity: 0.12, dur: 110, reverse: true },
  { size: 500, opacity: 0.08, dur: 140, reverse: false },
];

const TECH_BADGES = ["React", "Python", "Java", "Node.js", "MongoDB", "ML"];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const IconMapPin = ({ size = 11, className = "", style = {} }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
    aria-hidden
  >
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export default function ProfileCard({ enableTilt, mouseRef }) {
  const tiltRef = useRef(null);
  const reduceMotion = prefersReducedMotion();
  const rafRef = useRef(0);

  useEffect(() => {
    if (!enableTilt || reduceMotion) return;

    const apply = () => {
      rafRef.current = 0;
      const el = tiltRef.current;
      if (!el || !mouseRef.current) return;
      const { x, y } = mouseRef.current;
      const rx = y * -14;
      const ry = x * 14;
      el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    };

    const onMove = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(apply);
    };

    window.addEventListener("hero-tilt", onMove);
    return () => {
      window.removeEventListener("hero-tilt", onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enableTilt, reduceMotion, mouseRef]);

  useEffect(() => {
    if (enableTilt && !reduceMotion) return;
    const el = tiltRef.current;
    if (el) el.style.transform = "rotateX(0deg) rotateY(0deg)";
  }, [enableTilt, reduceMotion]);

  return (
    <div
      className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[400px]"
      style={{ perspective: 1100 }}
    >
      <div
        className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 hidden sm:block"
        aria-hidden="true"
      >
        {ORBIT_RINGS.map((ring) => (
          <div
            key={ring.size}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/20"
            style={{
              width: ring.size,
              height: ring.size,
              opacity: ring.opacity,
              boxShadow: `0 0 24px ${COLORS.cyan}10, inset 0 0 24px ${COLORS.purple}08`,
              animation: reduceMotion
                ? "none"
                : `${ring.reverse ? "hero-orbit-spin-reverse" : "hero-orbit-spin"} ${ring.dur}s linear infinite`,
            }}
          />
        ))}
      </div>

      <div
        className="absolute left-1/2 top-[32%] h-[300px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none hero-profile-cyan-cast z-[1]"
        style={{
          background: `radial-gradient(circle, ${COLORS.cyan}30 0%, ${COLORS.purple}16 45%, transparent 72%)`,
          filter: "blur(44px)",
        }}
      />

      <div
        ref={tiltRef}
        className={`relative z-10 w-full will-change-transform ${reduceMotion ? "" : "hero-profile-float"}`}
        style={{ transformStyle: "preserve-3d", transition: enableTilt ? "none" : "transform 0.4s ease" }}
      >
        <div
          className="absolute -bottom-6 left-1/2 h-11 w-[75%] -translate-x-1/2 rounded-[100%] blur-2xl pointer-events-none"
          style={{
            background: `radial-gradient(ellipse, ${COLORS.cyan}35 0%, transparent 70%)`,
            opacity: 0.45,
          }}
        />

        <div className="relative rounded-[28px] p-[1.5px] overflow-hidden">
          <div
            className="absolute inset-[-55%] hero-profile-border-spin opacity-95"
            style={{
              background: `conic-gradient(from 0deg, transparent 0deg, ${COLORS.cyan} 50deg, ${COLORS.purple} 105deg, transparent 155deg, transparent 360deg)`,
            }}
          />
          <div className="pointer-events-none absolute inset-[1px] rounded-[26.5px] border border-cyan-400/25 hero-profile-neon-pulse" />

          <div
            className="relative overflow-hidden rounded-[26.5px] border border-white/[0.12]"
            style={{
              background: `linear-gradient(165deg, rgba(17,24,39,0.52) 0%, rgba(11,18,32,0.62) 100%)`,
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              boxShadow: `
                0 0 0 1px rgba(255,255,255,0.06) inset,
                0 28px 56px rgba(0,0,0,0.45),
                0 0 48px ${COLORS.cyan}1c,
                0 0 72px ${COLORS.purple}14
              `,
            }}
          >
            <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[26.5px]">
              <div className="absolute inset-y-0 w-1/2 hero-profile-light-sweep bg-gradient-to-r from-transparent via-white/[0.08] to-transparent skew-x-[-14deg]" />
            </div>

            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-purple-500/[0.05] pointer-events-none z-[1] rounded-[26.5px]" />

            <div
              className="pointer-events-none absolute left-3 top-3 z-30 h-3 w-3 border-l border-t border-cyan-400/50"
              style={{ boxShadow: `-1px -1px 8px ${COLORS.cyan}22` }}
            />
            <div
              className="pointer-events-none absolute right-3 top-3 z-30 h-3 w-3 border-r border-t border-purple-400/45"
              style={{ boxShadow: `1px -1px 8px ${COLORS.purple}22` }}
            />
            <div className="pointer-events-none absolute bottom-3 left-3 z-30 h-3 w-3 border-b border-l border-purple-400/40" />
            <div className="pointer-events-none absolute bottom-3 right-3 z-30 h-3 w-3 border-b border-r border-cyan-400/40" />

            <div className="relative p-4 pb-3">
              <div
                className="relative overflow-hidden rounded-[18px] border border-cyan-400/30"
                style={{
                  boxShadow: `0 14px 36px rgba(0,0,0,0.48), 0 0 32px ${COLORS.cyan}18, inset 0 1px 0 rgba(255,255,255,0.1)`,
                }}
              >
                <img
                  src={profileImg}
                  alt="Aniketh M Shringeshwar"
                  width={420}
                  height={420}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[1/1] w-full object-cover object-[center_28%]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `linear-gradient(to top, ${COLORS.deep}88 0%, transparent 42%)`,
                  }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent" />
              </div>
            </div>

            <div className="relative z-10 px-5 pb-5 flex flex-col items-center text-center gap-2.5">
              <div className="space-y-1">
                <p className="text-[1.05rem] sm:text-lg font-semibold tracking-[-0.01em] text-white leading-snug">
                  Aniketh M Shringeshwar
                </p>
                <p
                  className="text-[12px] sm:text-[13px] font-medium tracking-[0.04em]"
                  style={{ color: COLORS.cyan }}
                >
                  AI & Data Science Engineer
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-slate-300/90">
                <IconMapPin size={11} style={{ color: COLORS.cyan }} className="opacity-80" />
                <span>India</span>
              </div>

              <div
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5"
                style={{
                  borderColor: `${COLORS.cyan}40`,
                  background: `${COLORS.cyan}12`,
                  boxShadow: `0 0 16px ${COLORS.cyan}18`,
                }}
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span
                    className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-50"
                    style={{ background: COLORS.cyan }}
                  />
                  <span
                    className="relative inline-flex h-1.5 w-1.5 rounded-full"
                    style={{
                      background: COLORS.cyan,
                      boxShadow: `0 0 8px ${COLORS.cyan}`,
                    }}
                  />
                </span>
                <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-white/90">
                  Open To Work
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                {TECH_BADGES.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-1 text-[10px] font-medium tracking-[0.06em] text-slate-300/85 transition-colors duration-300 hover:border-cyan-400/30 hover:text-cyan-200/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
