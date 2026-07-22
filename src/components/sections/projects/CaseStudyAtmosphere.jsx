import { memo, useMemo } from "react";

const THEMES = {
  digidine: {
    base: "linear-gradient(165deg, #04110f 0%, #071a18 42%, #0a1520 100%)",
    glows: [
      { x: "16%", y: "14%", c: "rgba(45, 212, 191, 0.11)", s: 420 },
      { x: "78%", y: "24%", c: "rgba(16, 185, 129, 0.08)", s: 380 },
      { x: "52%", y: "78%", c: "rgba(6, 182, 212, 0.07)", s: 440 },
    ],
    accent: "#2dd4bf",
    secondary: "#34d399",
    grid: "rgba(45, 212, 191, 0.04)",
    neural: "rgba(45, 212, 191, 0.18)",
    particle: "rgba(110, 231, 183, 0.4)",
    motif: "qr",
  },
  agrove: {
    base: "linear-gradient(165deg, #06140c 0%, #0a1a12 40%, #0b1520 100%)",
    glows: [
      { x: "20%", y: "16%", c: "rgba(52, 211, 153, 0.11)", s: 420 },
      { x: "80%", y: "26%", c: "rgba(74, 222, 128, 0.08)", s: 360 },
      { x: "48%", y: "74%", c: "rgba(14, 165, 233, 0.06)", s: 400 },
    ],
    accent: "#34d399",
    secondary: "#4ade80",
    grid: "rgba(74, 222, 128, 0.04)",
    neural: "rgba(52, 211, 153, 0.16)",
    particle: "rgba(134, 239, 172, 0.35)",
    motif: "field",
  },
  car_insurance: {
    base: "linear-gradient(165deg, #050816 0%, #08111F 45%, #0B1020 100%)",
    glows: [
      { x: "18%", y: "14%", c: "rgba(123, 97, 255, 0.11)", s: 420 },
      { x: "76%", y: "22%", c: "rgba(0, 212, 255, 0.08)", s: 380 },
      { x: "50%", y: "78%", c: "rgba(99, 102, 241, 0.07)", s: 440 },
    ],
    accent: "#7B61FF",
    secondary: "#00D4FF",
    grid: "rgba(0, 212, 255, 0.04)",
    neural: "rgba(123, 97, 255, 0.2)",
    particle: "rgba(165, 180, 252, 0.4)",
    motif: "cyber",
  },
};

/** Few static particles — no continuous JS animation */
const PARTICLES = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 97}%`,
  top: `${(i * 53) % 94}%`,
  size: 1.4 + (i % 3) * 0.4,
}));

const NEURAL_NODES = [
  [14, 22],
  [32, 48],
  [22, 72],
  [48, 28],
  [55, 58],
  [70, 36],
  [78, 68],
  [88, 44],
];

const NEURAL_EDGES = [
  [0, 1],
  [1, 2],
  [0, 3],
  [3, 4],
  [3, 5],
  [5, 6],
  [5, 7],
  [4, 6],
  [1, 4],
];

const DigiMotif = memo(function DigiMotif({ color }) {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.04]" aria-hidden>
      <defs>
        <pattern id="cs-qr" width="48" height="48" patternUnits="userSpaceOnUse">
          <rect x="4" y="4" width="10" height="10" fill={color} />
          <rect x="34" y="4" width="10" height="10" fill={color} />
          <rect x="4" y="34" width="10" height="10" fill={color} />
          <rect x="18" y="18" width="4" height="4" fill={color} />
          <rect x="26" y="18" width="4" height="4" fill={color} />
          <rect x="18" y="26" width="4" height="4" fill={color} />
          <rect x="30" y="30" width="6" height="6" fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#cs-qr)" />
    </svg>
  );
});

const FieldMotif = memo(function FieldMotif({ color }) {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.06]" aria-hidden>
      {Array.from({ length: 6 }).map((_, i) => (
        <line
          key={`f-${i}`}
          x1={`${14 + i * 14}%`}
          y1="100%"
          x2="50%"
          y2="58%"
          stroke={color}
          strokeWidth="0.55"
          opacity={0.35}
        />
      ))}
      {Array.from({ length: 4 }).map((_, i) => (
        <line
          key={`h-${i}`}
          x1="10%"
          y1={`${62 + i * 8}%`}
          x2="90%"
          y2={`${62 + i * 8}%`}
          stroke={color}
          strokeWidth="0.45"
          opacity={0.22}
        />
      ))}
      <circle cx="78%" cy="22%" r="36" fill="none" stroke={color} strokeWidth="0.6" opacity="0.3" />
      <circle cx="78%" cy="22%" r="58" fill="none" stroke={color} strokeWidth="0.45" opacity="0.2" />
    </svg>
  );
});

const CyberMotif = memo(function CyberMotif({ color, secondary }) {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.08]" aria-hidden>
      <path
        d="M8 20 H28 V40 H48 M48 40 V70 H72 M20 80 H45 V55"
        fill="none"
        stroke={color}
        strokeWidth="0.75"
        opacity="0.7"
      />
      <path
        d="M90 18 H70 V38 H55 M55 38 V62 H35"
        fill="none"
        stroke={secondary}
        strokeWidth="0.65"
        opacity="0.55"
      />
      <path
        d="M50 24 L60 29 V40 C60 48 55 53 50 56 C45 53 40 48 40 40 V29 Z"
        fill="none"
        stroke={color}
        strokeWidth="0.9"
        opacity="0.45"
      />
      <polyline
        points="14,86 24,76 34,80 44,66 54,70 64,58 74,64 84,52"
        fill="none"
        stroke={secondary}
        strokeWidth="0.9"
        opacity="0.4"
      />
    </svg>
  );
});

const NeuralLayer = memo(function NeuralLayer({ color }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.28]"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      {NEURAL_EDGES.map(([a, b], i) => (
        <line
          key={`e-${i}`}
          x1={NEURAL_NODES[a][0]}
          y1={NEURAL_NODES[a][1]}
          x2={NEURAL_NODES[b][0]}
          y2={NEURAL_NODES[b][1]}
          stroke={color}
          strokeWidth="0.16"
          opacity="0.55"
        />
      ))}
      {NEURAL_NODES.map(([x, y], i) => (
        <circle key={`n-${i}`} cx={x} cy={y} r="0.42" fill={color} opacity="0.75" />
      ))}
    </svg>
  );
});

/**
 * Performance-first cinematic backdrop.
 * Static layers + one lightweight CSS drift. No mouse tracking / Framer Motion.
 */
const CaseStudyAtmosphere = memo(function CaseStudyAtmosphere({ projectId }) {
  const theme = THEMES[projectId] || THEMES.car_insurance;
  const particles = useMemo(() => PARTICLES, []);

  return (
    <div className="cs-atmosphere pointer-events-none absolute inset-0 overflow-hidden runtime-anim" aria-hidden>
      {/* Layer 1 — base */}
      <div className="absolute inset-0" style={{ background: theme.base }} />

      {/* Layer 2 — soft radial glows (static, GPU-friendly opacity) */}
      {theme.glows.map((g, i) => (
        <div
          key={`glow-${i}`}
          className="absolute rounded-full cs-glow-soft"
          style={{
            left: g.x,
            top: g.y,
            width: g.s,
            height: g.s,
            marginLeft: -g.s / 2,
            marginTop: -g.s / 2,
            background: `radial-gradient(circle, ${g.c}, transparent 70%)`,
          }}
        />
      ))}

      {/* Layer 3 — static grid (no continuous drift) */}
      <div
        className="absolute inset-0 opacity-100"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${theme.grid} 1px, transparent 1px),
            linear-gradient(to bottom, ${theme.grid} 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 65% 55% at 50% 40%, black 15%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(ellipse 65% 55% at 50% 40%, black 15%, transparent 72%)",
        }}
      />

      {/* Motifs — static SVG */}
      {theme.motif === "qr" && <DigiMotif color={theme.accent} />}
      {theme.motif === "field" && <FieldMotif color={theme.accent} />}
      {theme.motif === "cyber" && (
        <CyberMotif color={theme.accent} secondary={theme.secondary} />
      )}

      <NeuralLayer color={theme.neural} />

      {/* Sparse static particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: theme.particle,
            opacity: 0.55,
            transform: "translateZ(0)",
          }}
        />
      ))}

      {/* Soft vignette for readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 50% 45%, transparent 40%, rgba(2,6,23,0.5) 100%)",
        }}
      />

      {/* Single lightweight opacity breathe — transform/opacity only */}
      <div
        className="absolute inset-0 cs-ambient-pulse pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 50% 40% at 70% 20%, ${theme.accent}14, transparent 60%)`,
        }}
      />
    </div>
  );
});

export const SectionDivider = memo(function SectionDivider({ accent = "#00D4FF" }) {
  return (
    <div className="relative flex items-center justify-center py-1.5 sm:py-2" aria-hidden>
      <div
        className="h-px w-full max-w-3xl"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}40, ${accent}88, ${accent}40, transparent)`,
          transform: "translateZ(0)",
        }}
      />
      <span
        className="absolute h-1.5 w-1.5 rounded-full"
        style={{ background: accent, opacity: 0.85, boxShadow: `0 0 12px ${accent}` }}
      />
    </div>
  );
});

export const SectionPanel = memo(function SectionPanel({ children, className = "", accent }) {
  return (
    <div
      className={`cs-section-panel relative rounded-[18px] sm:rounded-[22px] border border-white/[0.08] bg-[#0B1220]/45 p-5 sm:p-6 lg:p-7 ${className}`}
      style={{
        boxShadow: `0 20px 48px -30px ${accent || "rgba(0,0,0,0.45)"}`,
        transform: "translateZ(0)",
      }}
    >
      <div className="relative z-[1]">{children}</div>
    </div>
  );
});

export default CaseStudyAtmosphere;
