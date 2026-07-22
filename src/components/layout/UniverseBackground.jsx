/**
 * Elevated cinematic AI universe — enhances the existing composition
 * layer-by-layer (deeper, richer, handcrafted). Deterministic. CSS-driven.
 * Does not touch UI / layout / sections.
 */
import { useEffect, useMemo, useRef, memo } from "react";
import { useDocumentVisible } from "@/hooks/useDocumentVisible";
import { onScrollActivity } from "@/hooks/scrollActivity";

const COLORS = {
  cyan: "#00D4FF",
  purple: "#7B61FF",
};

const scatterPos = (i, seed = 0) => {
  const t = i + 1 + seed * 0.37;
  const jx = (((i * 17 + seed * 3) % 7) / 7 - 0.5) * 3.2;
  const jy = (((i * 23 + seed * 5) % 7) / 7 - 0.5) * 3.2;
  return {
    left: Math.min(96, Math.max(2, ((t * 0.61803398875) % 1) * 94 + 3 + jx)),
    top: Math.min(94, Math.max(3, ((t * 0.38196601125 + 0.17) % 1) * 90 + 4 + jy)),
  };
};

/* ── Layer 5: constellation / star field (balanced L·R) ── */
const STARS = Array.from({ length: 120 }, (_, i) => {
  const pos = scatterPos(i, 1);
  return {
    id: i,
    left: pos.left,
    top: pos.top,
    size: i % 12 === 0 ? 2.5 : i % 5 === 0 ? 1.6 : 1,
    layer: i % 3,
    delay: -(i % 18) * 0.45,
    duration: 6.5 + (i % 10) * 1.05,
  };
});

/* ── Layer 6: floating energy dust ── */
const DUST = Array.from({ length: 56 }, (_, i) => {
  const pos = scatterPos(i, 4);
  return {
    id: i,
    left: pos.left,
    top: pos.top,
    size: 1 + (i % 3) * 0.5,
    delay: -(i % 14) * 1.05,
    duration: 32 + (i % 9) * 2.6,
    path: i % 3 === 0 ? "a" : i % 3 === 1 ? "b" : "c",
    tint: i % 2 === 0 ? "rgba(0,212,255,0.28)" : "rgba(123,97,255,0.24)",
  };
});

/* ── Layer 8: foreground glow particles + sparks ── */
const FORE_GLOW = Array.from({ length: 18 }, (_, i) => {
  const pos = scatterPos(i, 11);
  return {
    id: i,
    left: pos.left,
    top: pos.top,
    size: 2 + (i % 3) * 0.8,
    delay: -(i % 8) * 1.6,
    duration: 18 + (i % 5) * 2.2,
    color: i % 2 === 0 ? "rgba(0,212,255,0.45)" : "rgba(123,97,255,0.4)",
  };
});

const SPARKS = Array.from({ length: 14 }, (_, i) => {
  const pos = scatterPos(i, 13);
  return {
    id: i,
    left: pos.left,
    top: pos.top,
    delay: -(i % 9) * 0.9,
    duration: 4.5 + (i % 4) * 0.8,
  };
});

const STREAM_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  top: 14 + ((i * 19) % 72),
  size: 1.4 + (i % 3) * 0.5,
  dur: 34 + (i % 6) * 4,
  delay: -(i % 10) * 2.8,
  color: i % 2 === 0 ? "rgba(0,212,255,0.5)" : "rgba(123,97,255,0.42)",
  band: i % 3,
}));

/* ── Layer 3: nebula — cyan favors hero content zone, purple balances corners ── */
const NEBULA = [
  { left: "52%", top: "28%", size: 380, color: "rgba(0,212,255,0.1)", delay: 0, duration: 44 },
  { left: "58%", top: "48%", size: 300, color: "rgba(0,212,255,0.07)", delay: -10, duration: 48 },
  { left: "0%", top: "6%", size: 280, color: "rgba(123,97,255,0.09)", delay: -6, duration: 42 },
  { left: "78%", top: "8%", size: 260, color: "rgba(123,97,255,0.08)", delay: -14, duration: 46 },
  { left: "4%", top: "70%", size: 240, color: "rgba(123,97,255,0.07)", delay: -8, duration: 40 },
  { left: "72%", top: "68%", size: 250, color: "rgba(0,180,255,0.06)", delay: -16, duration: 50 },
  { left: "28%", top: "58%", size: 220, color: "rgba(0,212,255,0.05)", delay: -4, duration: 38 },
];

/* ── Layer 2: soft galaxy fog ── */
const LIGHT_FOG = [
  { left: "-4%", top: "18%", w: "46%", h: "36%", color: "rgba(0,212,255,0.05)", dur: 54, delay: "0s" },
  { left: "54%", top: "12%", w: "48%", h: "38%", color: "rgba(0,212,255,0.045)", dur: 60, delay: "-16s" },
  { left: "48%", top: "50%", w: "50%", h: "36%", color: "rgba(123,97,255,0.05)", dur: 56, delay: "-24s" },
  { left: "0%", top: "62%", w: "42%", h: "32%", color: "rgba(123,97,255,0.04)", dur: 58, delay: "-8s" },
  { left: "30%", top: "40%", w: "38%", h: "28%", color: "rgba(0,180,255,0.035)", dur: 62, delay: "-32s" },
];

/* ── Layer 7: light trails / energy ribbons (softer, more currents) ── */
const ENERGY_RIBBONS = [
  { top: "16%", h: 2, dur: 40, delay: "0s", opacity: 0.38, tint: "cyan", skew: -3 },
  { top: "30%", h: 1.5, dur: 48, delay: "-14s", opacity: 0.28, tint: "purple", skew: 2.5 },
  { top: "44%", h: 2.2, dur: 44, delay: "-7s", opacity: 0.34, tint: "mix", skew: -1.5 },
  { top: "58%", h: 1.5, dur: 52, delay: "-20s", opacity: 0.26, tint: "cyan", skew: 4 },
  { top: "70%", h: 2, dur: 46, delay: "-10s", opacity: 0.3, tint: "purple", skew: -2.5 },
  { top: "82%", h: 1.5, dur: 50, delay: "-26s", opacity: 0.24, tint: "mix", skew: 3 },
];

const WAVE_PATHS = [
  { d: "M-10,28 C18,16 38,40 58,26 S88,18 110,32", dur: 42, delay: "0s", stroke: "url(#streamCyan)", width: 0.32 },
  { d: "M-10,48 C22,60 42,36 62,50 S92,56 110,44", dur: 50, delay: "-16s", stroke: "url(#streamPurple)", width: 0.26 },
  { d: "M-10,68 C26,56 46,76 66,64 S96,70 110,58", dur: 46, delay: "-9s", stroke: "url(#streamMix)", width: 0.28 },
  { d: "M-10,20 C28,30 48,10 68,22 S98,14 110,26", dur: 54, delay: "-22s", stroke: "url(#streamCyan)", width: 0.2 },
  { d: "M-10,80 C24,72 50,88 74,76 S100,82 110,70", dur: 48, delay: "-12s", stroke: "url(#streamPurple)", width: 0.22 },
];

/* ── Layer 4: intelligent neural mesh (SVG graph) ── */
const NEURAL_NODES = [
  { x: 10, y: 20 },
  { x: 24, y: 14 },
  { x: 38, y: 22 },
  { x: 52, y: 16 },
  { x: 66, y: 24 },
  { x: 80, y: 18 },
  { x: 92, y: 28 },
  { x: 16, y: 40 },
  { x: 32, y: 46 },
  { x: 48, y: 38 },
  { x: 62, y: 44 },
  { x: 78, y: 40 },
  { x: 90, y: 50 },
  { x: 12, y: 62 },
  { x: 28, y: 68 },
  { x: 44, y: 60 },
  { x: 58, y: 66 },
  { x: 74, y: 62 },
  { x: 88, y: 72 },
  { x: 20, y: 82 },
  { x: 50, y: 78 },
  { x: 70, y: 84 },
];

const NEURAL_EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6],
  [0, 7], [1, 8], [2, 9], [3, 10], [4, 11], [5, 12],
  [7, 8], [8, 9], [9, 10], [10, 11], [11, 12],
  [7, 13], [8, 14], [9, 15], [10, 16], [11, 17], [12, 18],
  [13, 14], [14, 15], [15, 16], [16, 17], [17, 18],
  [13, 19], [15, 20], [17, 21],
  [19, 20], [20, 21],
  [2, 8], [9, 15], [4, 10], [6, 12],
];

const CONSTELLATIONS = [
  {
    nodes: [
      { x: 5, y: 11 },
      { x: 11, y: 7 },
      { x: 16, y: 14 },
      { x: 8, y: 19 },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 0], [1, 3]],
  },
  {
    nodes: [
      { x: 84, y: 9 },
      { x: 91, y: 13 },
      { x: 87, y: 21 },
      { x: 80, y: 15 },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 0]],
  },
  {
    nodes: [
      { x: 6, y: 81 },
      { x: 13, y: 87 },
      { x: 19, y: 79 },
      { x: 10, y: 75 },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 0]],
  },
  {
    nodes: [
      { x: 81, y: 77 },
      { x: 89, y: 71 },
      { x: 94, y: 83 },
      { x: 84, y: 87 },
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]],
  },
  {
    nodes: [
      { x: 46, y: 6 },
      { x: 52, y: 10 },
      { x: 49, y: 16 },
    ],
    edges: [[0, 1], [1, 2], [2, 0]],
  },
  {
    nodes: [
      { x: 36, y: 88 },
      { x: 42, y: 92 },
      { x: 48, y: 86 },
    ],
    edges: [[0, 1], [1, 2], [2, 0]],
  },
];

const MICRO_ORBITS = [
  {
    cx: "20%",
    cy: "26%",
    size: 52,
    dur: 30,
    start: 18,
    reverse: false,
    color: "#00D4FF",
    dots: [{ angle: 0, size: 2.8 }, { angle: 180, size: 2 }],
  },
  {
    cx: "80%",
    cy: "30%",
    size: 60,
    dur: 36,
    start: 95,
    reverse: true,
    color: "#7B61FF",
    dots: [{ angle: 40, size: 2.8 }],
  },
  {
    cx: "16%",
    cy: "74%",
    size: 46,
    dur: 28,
    start: 210,
    reverse: true,
    color: "#00D4FF",
    dots: [{ angle: 100, size: 2.4 }],
  },
  {
    cx: "84%",
    cy: "70%",
    size: 54,
    dur: 34,
    start: 270,
    reverse: false,
    color: "#7B61FF",
    dots: [{ angle: 0, size: 2.8 }, { angle: 150, size: 2 }],
  },
  {
    cx: "48%",
    cy: "18%",
    size: 40,
    dur: 32,
    start: 60,
    reverse: false,
    color: "#00D4FF",
    dots: [{ angle: 90, size: 2.2 }],
  },
];

/* Tiny spiral galaxies — very low opacity */
const GALAXY_SWIRLS = [
  { cx: "14%", cy: "22%", size: 180, dur: 100, reverse: false, opacity: 0.07 },
  { cx: "86%", cy: "20%", size: 200, dur: 115, reverse: true, opacity: 0.065 },
  { cx: "50%", cy: "42%", size: 300, dur: 95, reverse: false, opacity: 0.08 },
  { cx: "18%", cy: "68%", size: 170, dur: 108, reverse: true, opacity: 0.06 },
  { cx: "82%", cy: "64%", size: 190, dur: 102, reverse: false, opacity: 0.065 },
];

const ribbonGradient = (tint) => {
  if (tint === "purple") {
    return "linear-gradient(90deg, transparent 0%, rgba(123,97,255,0) 6%, rgba(123,97,255,0.5) 36%, rgba(0,212,255,0.28) 58%, rgba(123,97,255,0) 92%, transparent 100%)";
  }
  if (tint === "mix") {
    return "linear-gradient(90deg, transparent 0%, rgba(0,212,255,0) 8%, rgba(0,212,255,0.42) 32%, rgba(123,97,255,0.48) 55%, rgba(0,212,255,0.28) 78%, transparent 100%)";
  }
  return "linear-gradient(90deg, transparent 0%, rgba(0,212,255,0) 6%, rgba(0,212,255,0.52) 34%, rgba(123,97,255,0.3) 60%, rgba(0,212,255,0) 92%, transparent 100%)";
};

const UniverseBackground = ({ heavy = true, particleScale = 1 }) => {
  const docVisible = useDocumentVisible();
  const farRef = useRef(null);
  const midRef = useRef(null);
  const nearRef = useRef(null);
  const ambientRef = useRef(null);

  const limits = useMemo(
    () => ({
      stars: Math.max(12, Math.floor((heavy ? 48 : 28) * particleScale)),
      dust: Math.max(4, Math.floor((heavy ? 16 : 8) * particleScale)),
      foreGlow: Math.max(2, Math.floor((heavy ? 6 : 3) * particleScale)),
      sparks: Math.max(2, Math.floor((heavy ? 5 : 2) * particleScale)),
      stream: Math.max(2, Math.floor((heavy ? 6 : 3) * particleScale)),
      nebula: heavy ? NEBULA.slice(0, 3) : NEBULA.slice(0, 1),
      fog: heavy ? LIGHT_FOG.slice(0, 2) : LIGHT_FOG.slice(0, 1),
      ribbons: heavy ? ENERGY_RIBBONS.slice(0, 2) : ENERGY_RIBBONS.slice(0, 1),
    }),
    [heavy, particleScale]
  );

  const trackParallax = heavy && particleScale > 0.45;

  useEffect(() => {
    if (!trackParallax) return;

    let raf = 0;
    let mouseX = 55;
    let mouseY = 42;
    let scrollY = window.scrollY || 0;
    let scrolling = false;

    const apply = () => {
      raf = 0;
      if (scrolling) return;
      const farY = scrollY * -0.018;
      const midY = scrollY * -0.04;
      const nearY = scrollY * -0.068;
      const mx = mouseX - 50;
      const my = mouseY - 42;

      if (farRef.current) {
        farRef.current.style.transform = `translate3d(${mx * -0.025}px, ${my * -0.018 + farY}px, 0)`;
      }
      if (midRef.current) {
        midRef.current.style.transform = `translate3d(${mx * -0.07}px, ${my * -0.05 + midY}px, 0)`;
      }
      if (nearRef.current) {
        nearRef.current.style.transform = `translate3d(${mx * -0.12}px, ${my * -0.09 + nearY}px, 0)`;
      }
      if (ambientRef.current) {
        ambientRef.current.style.left = `calc(${mouseX}% - 20vw)`;
        ambientRef.current.style.top = `calc(${mouseY}% - 20vw)`;
      }
    };

    const schedule = () => {
      if (!raf && !scrolling) raf = requestAnimationFrame(apply);
    };

    const onMove = (e) => {
      if (scrolling) return;
      mouseX = (e.clientX / window.innerWidth) * 100;
      mouseY = (e.clientY / window.innerHeight) * 100;
      schedule();
    };

    const unsub = onScrollActivity((active) => {
      scrolling = active;
      if (!active) {
        scrollY = window.scrollY || 0;
        schedule();
      }
    });

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      unsub();
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [trackParallax]);

  return (
    <div
      className={`fixed inset-0 z-[-1] overflow-hidden select-none pointer-events-none runtime-anim runtime-layer ${
        docVisible ? "" : "universe-paused"
      }`}
      aria-hidden="true"
    >
      {/* ═══ Layer 1 — Deep space gradient ═══ */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 90% 70% at 50% 35%, rgba(14, 24, 48, 0.55) 0%, transparent 70%),
            radial-gradient(ellipse 50% 40% at 15% 80%, rgba(20, 12, 48, 0.35) 0%, transparent 60%),
            linear-gradient(180deg, rgba(2,6,18,0.15) 0%, transparent 40%, rgba(2,6,18,0.2) 100%)
          `,
        }}
      />
      <div className="absolute inset-0 bg-grid-cyber opacity-[0.07] hero-grid-drift" />
      <div className="absolute inset-0 hero-bg-noise opacity-[0.03]" />

      {/* ═══ Layer 2 — Soft galaxy fog ═══ */}
      <div
        className="absolute inset-0 universe-atmosphere-breathe"
        style={{
          background: `
            radial-gradient(ellipse 80% 55% at 28% 32%, rgba(0,212,255,0.07) 0%, transparent 58%),
            radial-gradient(ellipse 75% 50% at 78% 58%, rgba(123,97,255,0.065) 0%, transparent 55%),
            radial-gradient(ellipse 50% 35% at 50% 88%, rgba(0,60,120,0.05) 0%, transparent 55%)
          `,
        }}
      />
      {limits.fog.map((fog, i) => (
        <div
          key={`fog-${i}`}
          className="absolute rounded-full universe-fog-drift runtime-blur"
          style={{
            left: fog.left,
            top: fog.top,
            width: fog.w,
            height: fog.h,
            background: `radial-gradient(ellipse, ${fog.color} 0%, transparent 72%)`,
            filter: "blur(24px)",
            "--fog-dur": `${fog.dur}s`,
            "--fog-delay": fog.delay,
          }}
        />
      ))}

      {/* ═══ Cinematic lighting — cyan behind hero content, purple corners ═══ */}
      <div
        className="absolute left-[58%] top-[40%] w-[48%] h-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full universe-hero-cyan-glow runtime-blur"
        style={{
          background: "radial-gradient(ellipse, rgba(0,212,255,0.14) 0%, rgba(0,212,255,0.04) 45%, transparent 72%)",
          filter: "blur(24px)",
        }}
      />
      <div
        className="absolute -left-[8%] -top-[5%] w-[42%] h-[48%] rounded-full opacity-55 hero-orb-drift runtime-blur"
        style={{
          "--orb-dur": "48s",
          "--orb-delay": "0s",
          background: "radial-gradient(ellipse, rgba(123,97,255,0.14) 0%, transparent 68%)",
          filter: "blur(24px)",
        }}
      />
      <div
        className="absolute -right-[6%] -bottom-[8%] w-[40%] h-[46%] rounded-full opacity-50 hero-orb-drift runtime-blur"
        style={{
          "--orb-dur": "52s",
          "--orb-delay": "-18s",
          background: "radial-gradient(ellipse, rgba(123,97,255,0.12) 0%, transparent 68%)",
          filter: "blur(24px)",
        }}
      />
      {/* Soft volumetric light */}
      <div
        className="absolute inset-x-0 top-[12%] h-[50%] opacity-30 universe-volumetric"
        style={{
          background:
            "linear-gradient(105deg, transparent 12%, rgba(0,212,255,0.07) 32%, rgba(123,97,255,0.06) 55%, rgba(0,212,255,0.05) 72%, transparent 90%)",
          filter: "blur(24px)",
        }}
      />

      {/* Soft aurora bands */}
      <div
        className="absolute inset-0 opacity-50 hero-aurora-drift-1"
        style={{
          background: `
            radial-gradient(ellipse 65% 42% at 20% 36%, rgba(0,212,255,0.12) 0%, transparent 55%),
            radial-gradient(ellipse 60% 38% at 82% 60%, rgba(123,97,255,0.11) 0%, transparent 52%)
          `,
          filter: "blur(24px)",
        }}
      />
      <div
        className="absolute inset-x-0 top-[22%] h-[40%] opacity-35 hero-aurora-band"
        style={{
          background:
            "linear-gradient(100deg, transparent 10%, rgba(0,212,255,0.09) 30%, rgba(123,97,255,0.1) 52%, rgba(0,212,255,0.07) 74%, transparent 92%)",
          filter: "blur(24px)",
        }}
      />

      {/* ═══ Layer 3 — Blue & purple nebula clouds ═══ */}
      {limits.nebula.map((orb) => (
        <div
          key={`neb-${orb.left}-${orb.top}`}
          className="absolute rounded-full hero-orb-drift"
          style={{
            left: orb.left,
            top: orb.top,
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: "blur(24px)",
            "--orb-dur": `${orb.duration}s`,
            "--orb-delay": `${orb.delay}s`,
          }}
        />
      ))}

      {/* ═══ FAR depth — stars + tiny spiral galaxies ═══ */}
      <div ref={farRef} className="absolute inset-0 runtime-gpu">
        {STARS.slice(0, limits.stars).map((star) => (
          <div
            key={star.id}
            className={`absolute rounded-full hero-star-twinkle ${
              star.layer === 0
                ? "bg-white/38"
                : star.layer === 1
                  ? "bg-cyan-300/48"
                  : "bg-purple-300/42"
            }`}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              opacity: star.layer === 0 ? 0.38 : 0.5,
              "--twinkle-dur": `${star.duration}s`,
              "--twinkle-delay": `${star.delay}s`,
            }}
          />
        ))}

        {heavy &&
          GALAXY_SWIRLS.map((g, i) => (
          <div
            key={`swirl-${i}`}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: g.cx, top: g.cy, width: g.size, height: g.size }}
          >
            <div
              className={`absolute inset-0 rounded-full ${
                g.reverse ? "universe-spiral-spin-rev" : "universe-spiral-spin"
              }`}
              style={{
                opacity: g.opacity,
                background: `
                  conic-gradient(from 0deg,
                    transparent 0deg,
                    rgba(0,212,255,0.45) 32deg,
                    transparent 68deg,
                    rgba(123,97,255,0.4) 125deg,
                    transparent 170deg,
                    rgba(0,212,255,0.28) 225deg,
                    transparent 270deg,
                    rgba(123,97,255,0.22) 315deg,
                    transparent 360deg)
                `,
                filter: "blur(9px)",
                maskImage:
                  "radial-gradient(circle, transparent 24%, #000 42%, #000 66%, transparent 84%)",
                WebkitMaskImage:
                  "radial-gradient(circle, transparent 24%, #000 42%, #000 66%, transparent 84%)",
                "--spiral-dur": `${g.dur}s`,
              }}
            />
          </div>
        ))}
      </div>

      {/* ═══ Layer 6 — Floating energy dust ═══ */}
      {DUST.slice(0, limits.dust).map((d) => (
        <div
          key={d.id}
          className={`absolute rounded-full universe-dust-${d.path}`}
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            background: d.tint,
            filter: "blur(0.5px)",
            boxShadow: `0 0 3px ${d.tint}`,
            "--dust-dur": `${d.duration}s`,
            "--dust-delay": `${d.delay}s`,
          }}
        />
      ))}

      {/* ═══ MID — neural + constellations + energy flow ═══ */}
      <div ref={midRef} className="absolute inset-0 runtime-gpu">
        {/* Layer 7 — light trails */}
        {limits.ribbons.map((r, i) => (
          <div
            key={`ribbon-${i}`}
            className="absolute left-0 right-0 overflow-hidden"
            style={{
              top: r.top,
              height: r.h + 26,
              opacity: r.opacity,
              transform: `skewY(${r.skew}deg)`,
            }}
          >
            <div
              className="absolute inset-y-[40%] h-[2.5px] w-[50%] universe-ribbon-flow"
              style={{
                background: ribbonGradient(r.tint),
                filter: "blur(1px)",
                boxShadow:
                  r.tint === "purple"
                    ? "0 0 14px rgba(123,97,255,0.28)"
                    : "0 0 14px rgba(0,212,255,0.32)",
                "--ribbon-dur": `${r.dur}s`,
                "--ribbon-delay": r.delay,
              }}
            />
            <div
              className="absolute inset-y-[32%] h-[7px] w-[36%] universe-ribbon-flow"
              style={{
                background: ribbonGradient(r.tint),
                filter: "blur(7px)",
                opacity: 0.45,
                "--ribbon-dur": `${r.dur * 1.12}s`,
                "--ribbon-delay": r.delay,
              }}
            />
          </div>
        ))}

        {/* Digital current paths */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="streamCyan" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00D4FF" stopOpacity="0" />
              <stop offset="28%" stopColor="#00D4FF" stopOpacity="0.5" />
              <stop offset="72%" stopColor="#7B61FF" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="streamPurple" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7B61FF" stopOpacity="0" />
              <stop offset="32%" stopColor="#7B61FF" stopOpacity="0.45" />
              <stop offset="68%" stopColor="#00D4FF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#7B61FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="streamMix" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00D4FF" stopOpacity="0" />
              <stop offset="40%" stopColor="#00D4FF" stopOpacity="0.4" />
              <stop offset="60%" stopColor="#7B61FF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="neuralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#7B61FF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          {WAVE_PATHS.map((w, i) => (
            <path
              key={`wave-${i}`}
              d={w.d}
              fill="none"
              stroke={w.stroke}
              strokeWidth={w.width}
              strokeLinecap="round"
              className="universe-wave-dash"
              style={{
                "--wave-dur": `${w.dur}s`,
                "--wave-delay": w.delay,
              }}
            />
          ))}
        </svg>

        {STREAM_PARTICLES.slice(0, limits.stream).map((p) => (
          <span
            key={`sp-${p.id}`}
            className={`absolute rounded-full universe-stream-particle-${p.band}`}
            style={{
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              background: p.color,
              boxShadow: `0 0 7px ${p.color}`,
              "--stream-dur": `${p.dur}s`,
              "--stream-delay": `${p.delay}s`,
            }}
          />
        ))}

        {/* Layer 5 — constellation clusters */}
        {heavy && (
          <>
            <svg
              className="absolute inset-0 h-full w-full hero-constellation"
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid slice"
            >
              {CONSTELLATIONS.map((cluster, ci) => (
                <g
                  key={`const-${ci}`}
                  className="hero-constellation-cluster"
                  style={{ "--c-delay": `${-ci * 2.5}s` }}
                >
                  {cluster.edges.map(([a, b]) => (
                    <line
                      key={`${ci}-${a}-${b}`}
                      x1={cluster.nodes[a].x}
                      y1={cluster.nodes[a].y}
                      x2={cluster.nodes[b].x}
                      y2={cluster.nodes[b].y}
                      stroke="rgba(0,212,255,0.2)"
                      strokeWidth="0.065"
                    />
                  ))}
                  {cluster.nodes.map((n, ni) => (
                    <circle
                      key={`${ci}-n-${ni}`}
                      cx={n.x}
                      cy={n.y}
                      r="0.22"
                      fill={ni % 2 === 0 ? "#00D4FF" : "#7B61FF"}
                      opacity="0.45"
                    />
                  ))}
                </g>
              ))}
            </svg>

            {/* Layer 4 — AI neural network (connected graph) */}
            <svg
              className="absolute inset-0 h-full w-full hero-neural-system"
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid slice"
            >
              {NEURAL_EDGES.map(([a, b], ei) => {
                const na = NEURAL_NODES[a];
                const nb = NEURAL_NODES[b];
                if (!na || !nb) return null;
                return (
                  <line
                    key={`ne-${a}-${b}`}
                    x1={na.x}
                    y1={na.y}
                    x2={nb.x}
                    y2={nb.y}
                    stroke="url(#neuralGrad)"
                    strokeWidth="0.09"
                    className="hero-neural-edge"
                    style={{ "--edge-delay": `${-(ei % 12) * 0.55}s` }}
                  />
                );
              })}
              {NEURAL_NODES.map((node, i) => (
                <circle
                  key={`nn-${i}`}
                  cx={node.x}
                  cy={node.y}
                  r={i % 5 === 0 ? 0.42 : 0.3}
                  fill={i % 2 === 0 ? "#00D4FF" : "#7B61FF"}
                  className="hero-neural-node"
                  style={{ "--node-delay": `${-(i % 10) * 0.5}s` }}
                />
              ))}
            </svg>
          </>
        )}
      </div>

      {/* Soft light rays */}
      <div
        className="absolute top-0 left-[6%] w-[88%] h-full hero-ray-sweep opacity-32"
        style={{
          background:
            "conic-gradient(from 200deg at 55% 40%, transparent 0deg, rgba(0,212,255,0.06) 28deg, transparent 65deg, rgba(123,97,255,0.05) 115deg, transparent 175deg)",
          filter: "blur(24px)",
        }}
      />

      {/* ═══ NEAR — micro orbits + foreground glow ═══ */}
      {heavy && (
      <div ref={nearRef} className="absolute inset-0 runtime-gpu">
        {MICRO_ORBITS.map((orbit, i) => (
          <div
            key={`micro-${i}`}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: orbit.cx,
              top: orbit.cy,
              width: orbit.size,
              height: orbit.size,
            }}
          >
            <div
              className="absolute inset-0 rounded-full opacity-30"
              style={{
                border: `1px solid ${orbit.color}18`,
                boxShadow: `0 0 10px ${orbit.color}0c`,
              }}
            />
            <div style={{ transform: `rotate(${orbit.start}deg)` }} className="absolute inset-0">
              {orbit.dots.map((dot, di) => (
                <div
                  key={`md-${i}-${di}`}
                  className="absolute inset-0"
                  style={{ transform: `rotate(${dot.angle}deg)` }}
                >
                  <div
                    className={`absolute inset-0 ${
                      orbit.reverse ? "hero-orbit-spin-rev" : "hero-orbit-spin"
                    }`}
                    style={{
                      "--orbit-dur": `${orbit.dur}s`,
                      "--orbit-delay": "0s",
                    }}
                  >
                    <span
                      className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{
                        width: dot.size,
                        height: dot.size,
                        background: orbit.color,
                        boxShadow: `0 0 9px ${orbit.color}99`,
                        opacity: 0.82,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Layer 8 — foreground glow particles */}
        {FORE_GLOW.slice(0, limits.foreGlow).map((p) => (
          <div
            key={`fg-${p.id}`}
            className="absolute rounded-full universe-fore-glow"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              background: p.color,
              boxShadow: `0 0 10px ${p.color}`,
              "--fg-dur": `${p.duration}s`,
              "--fg-delay": `${p.delay}s`,
            }}
          />
        ))}

        {/* Tiny energy sparks */}
        {SPARKS.slice(0, limits.sparks).map((s) => (
          <span
            key={`spark-${s.id}`}
            className="absolute h-[2px] w-[2px] rounded-full universe-spark"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              background: s.id % 2 === 0 ? COLORS.cyan : COLORS.purple,
              boxShadow: `0 0 6px ${s.id % 2 === 0 ? COLORS.cyan : COLORS.purple}`,
              "--spark-dur": `${s.duration}s`,
              "--spark-delay": `${s.delay}s`,
            }}
          />
        ))}
      </div>
      )}

      {trackParallax && (
      <div
        ref={ambientRef}
        className="absolute w-[40vw] h-[40vw] max-w-[480px] max-h-[480px] rounded-full runtime-gpu"
        style={{
          left: "calc(55% - 20vw)",
          top: "calc(42% - 20vw)",
          background: `radial-gradient(circle, ${COLORS.cyan}1c 0%, ${COLORS.purple}12 42%, transparent 68%)`,
          filter: "blur(24px)",
          opacity: 0.75,
        }}
      />
      )}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_42%,transparent_38%,rgba(11,18,32,0.06)_78%,rgba(11,18,32,0.22)_100%)]" />
    </div>
  );
};

export default memo(UniverseBackground);
