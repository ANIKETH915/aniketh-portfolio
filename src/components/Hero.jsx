import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { 
  ArrowRight, 
  Sparkles,
  Mail,
  User,
  Rocket,
  Zap,
  Code2,
  TrendingUp
} from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import profileImg from "../assets/aniketh_profile.png";

const TYPING_ROLES = [
  "Full Stack Developer",
  "AI & Data Science Student",
  "Software Engineer",
  "Machine Learning Enthusiast",
];

const FLOATING_TECH = [
  { label: "React", left: "-6%", top: "10%", delay: 0, dur: 7 },
  { label: "Java", left: "94%", top: "16%", delay: -1.5, dur: 8 },
  { label: "Python", left: "-10%", top: "52%", delay: -2.8, dur: 7.5 },
  { label: "Node.js", left: "96%", top: "46%", delay: -0.9, dur: 8.5 },
  { label: "MongoDB", left: "6%", top: "90%", delay: -2.2, dur: 7 },
  { label: "AI", left: "82%", top: "78%", delay: -3.5, dur: 6.5 },
  { label: "GitHub", left: "48%", top: "-4%", delay: -1.8, dur: 9 },
];

const HERO_STATS = [
  { icon: Rocket, value: 8, suffix: "+", label: "Projects", color: "text-cyan-400", border: "border-cyan-500/15", hoverBorder: "hover:border-cyan-400/40", hoverGlow: "hover:shadow-[0_0_32px_rgba(6,182,212,0.22),inset_0_1px_0_rgba(6,182,212,0.12)]", iconBg: "bg-cyan-500/10 border-cyan-400/20" },
  { icon: Zap, value: 13, suffix: "+", label: "Technologies", color: "text-purple-400", border: "border-purple-500/15", hoverBorder: "hover:border-purple-400/40", hoverGlow: "hover:shadow-[0_0_32px_rgba(168,85,247,0.22),inset_0_1px_0_rgba(168,85,247,0.12)]", iconBg: "bg-purple-500/10 border-purple-400/20" },
  { icon: Code2, value: 550, suffix: "+", label: "Git Contributions", color: "text-emerald-400", border: "border-emerald-500/15", hoverBorder: "hover:border-emerald-400/40", hoverGlow: "hover:shadow-[0_0_32px_rgba(16,185,129,0.2),inset_0_1px_0_rgba(16,185,129,0.1)]", iconBg: "bg-emerald-500/10 border-emerald-400/20" },
  { icon: TrendingUp, value: 15, suffix: "K+", label: "Lines of Code", color: "text-yellow-400", border: "border-yellow-500/15", hoverBorder: "hover:border-yellow-400/40", hoverGlow: "hover:shadow-[0_0_32px_rgba(234,179,8,0.2),inset_0_1px_0_rgba(234,179,8,0.1)]", iconBg: "bg-yellow-500/10 border-yellow-400/20" },
];

const HERO_NEURAL_LINES = [
  { left: "12%", top: "30%", width: "35%", rotate: -8, delay: 0, dur: 12 },
  { left: "55%", top: "22%", width: "28%", rotate: 12, delay: -4, dur: 14 },
  { left: "8%", top: "68%", width: "40%", rotate: 5, delay: -7, dur: 16 },
  { left: "60%", top: "72%", width: "32%", rotate: -6, delay: -2, dur: 13 },
];

const AnimatedCounter = ({ value, suffix = "", delay = 0 }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frame;
    let start;
    const duration = 1400;

    const tick = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    const timeout = setTimeout(() => {
      frame = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
    };
  }, [value, delay]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
};

const HERO_PROFILE_PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: 8 + ((i * 17) % 84),
  top: 6 + ((i * 23) % 88),
  size: i % 3 === 0 ? 3 : 2,
  delay: -(i % 8) * 0.7,
  dur: 3.5 + (i % 5) * 0.6,
  dx: (i % 2 === 0 ? 1 : -1) * (6 + (i % 4) * 3),
  dy: (i % 3 === 0 ? -1 : 1) * (5 + (i % 3) * 4),
  color: i % 2 === 0 ? "bg-cyan-400" : "bg-purple-400",
}));

// Helper Component for spring-based magnetic button pull
const MagneticButton = ({ children, className, onClick, type = "button", ariaLabel }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.28, y: y * 0.28 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.1 }}
      className={`${className} cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020208]`}
    >
      {children}
    </motion.button>
  );
};

const SPHERE_PALETTE = {
  cyan: { inner: "rgba(0,242,254,0.98)", outer: "rgba(0,242,254,0.15)", glow: "rgba(0,242,254,0.65)", trail: "rgba(0,242,254,0.35)" },
  blue: { inner: "rgba(96,165,250,0.98)", outer: "rgba(59,130,246,0.15)", glow: "rgba(59,130,246,0.6)", trail: "rgba(59,130,246,0.3)" },
  purple: { inner: "rgba(192,132,252,0.98)", outer: "rgba(168,85,247,0.15)", glow: "rgba(168,85,247,0.6)", trail: "rgba(168,85,247,0.3)" },
  white: { inner: "rgba(255,255,255,0.95)", outer: "rgba(220,235,255,0.12)", glow: "rgba(255,255,255,0.45)", trail: "rgba(255,255,255,0.25)" },
};

// Profile diameters: 280px (17.5rem) / 312px (19.5rem) — orbit at ~2× for satellite ring
const ORBIT_RING = {
  r: 560,
  rMd: 686,
  tiltX: 76,
  border: "border-cyan-400/24",
  ringGlow: "rgba(0,242,254,0.12)",
  speed: 112,
};

const ORBIT_PARTICLE_COLORS = ["cyan", "blue", "purple", "cyan", "blue", "purple", "cyan", "blue"];

const ORBIT_PARTICLES = ORBIT_PARTICLE_COLORS.map((color, i) => ({
  id: `p${i}`,
  color,
  size: 7 + (i % 3),
  delay: -(ORBIT_RING.speed / ORBIT_PARTICLE_COLORS.length) * i,
}));

const HERO_STARS = Array.from({ length: 72 }, (_, i) => ({
  id: i,
  left: ((i * 37 + 13) % 97) + 1,
  top: ((i * 53 + 29) % 93) + 3,
  size: i % 7 === 0 ? 2 : 1,
  layer: i % 3,
  delay: -(i % 14) * 0.5,
  duration: 4 + (i % 7) * 0.9,
}));

const HERO_DUST = Array.from({ length: 32 }, (_, i) => ({
  id: i,
  left: ((i * 61 + 7) % 94) + 2,
  top: ((i * 43 + 19) % 88) + 5,
  size: 1 + (i % 2),
  delay: -(i % 10) * 1.2,
  duration: 18 + (i % 6) * 2,
  color: i % 3 === 0 ? "bg-white/20" : i % 3 === 1 ? "bg-cyan-400/20" : "bg-purple-400/18",
}));

const HERO_NEBULA = [
  { left: "8%", top: "15%", size: 220, color: "rgba(0,242,254,0.06)", delay: 0, duration: 32 },
  { left: "72%", top: "20%", size: 200, color: "rgba(168,85,247,0.07)", delay: -6, duration: 34 },
  { left: "45%", top: "55%", size: 280, color: "rgba(59,130,246,0.05)", delay: -12, duration: 36 },
  { left: "18%", top: "70%", size: 180, color: "rgba(0,242,254,0.04)", delay: -8, duration: 30 },
];

const DEPTH_PARTICLES = {
  far: Array.from({ length: 36 }, (_, i) => ({
    id: `f${i}`,
    left: (i * 41 + 5) % 95,
    top: (i * 29 + 11) % 90,
    size: 1,
    delay: -(i % 12) * 2,
    dur: 24 + (i % 5) * 3,
  })),
  mid: Array.from({ length: 22 }, (_, i) => ({
    id: `m${i}`,
    left: (i * 37 + 9) % 92,
    top: (i * 31 + 7) % 88,
    size: i % 3 === 0 ? 2 : 1,
    delay: -(i % 9) * 1.5,
    dur: 20 + (i % 4) * 2,
  })),
  near: Array.from({ length: 14 }, (_, i) => ({
    id: `n${i}`,
    left: (i * 43 + 15) % 88,
    top: (i * 33 + 20) % 85,
    size: 2,
    delay: -(i % 6) * 2.5,
    dur: 16 + (i % 3) * 2,
  })),
};

const getSphereSurface = (color, size = 10) => {
  const p = SPHERE_PALETTE[color] || SPHERE_PALETTE.cyan;
  const glowSize = size >= 20 ? 28 : size >= 11 ? 18 : 12;
  return {
    background: `radial-gradient(circle at 30% 26%, ${p.inner}, ${p.outer})`,
    boxShadow: `0 0 ${glowSize}px ${p.glow}, 0 0 ${glowSize * 1.8}px ${p.glow.replace(/[\d.]+\)$/, "0.18)")}, inset 0 -4px 8px rgba(0,0,0,0.45)`,
  };
};

const renderOrbitRing = (useMd, key) => {
  const size = useMd ? ORBIT_RING.rMd : ORBIT_RING.r;
  return (
    <div
      key={key}
      className={`absolute left-1/2 top-1/2 rounded-full border ${ORBIT_RING.border}`}
      style={{
        width: size,
        height: size,
        transform: `translate(-50%, -50%) rotateX(${ORBIT_RING.tiltX}deg)`,
        transformStyle: "preserve-3d",
        opacity: 0.38,
        boxShadow: `0 0 1px ${ORBIT_RING.ringGlow}, inset 0 0 32px ${ORBIT_RING.ringGlow}`,
      }}
    />
  );
};

const renderOrbitParticle = (particle, useMd, keyPrefix) => {
  const ringSize = useMd ? ORBIT_RING.rMd : ORBIT_RING.r;
  const palette = SPHERE_PALETTE[particle.color] || SPHERE_PALETTE.cyan;
  const surface = getSphereSurface(particle.color, particle.size);

  return (
    <div
      key={`${keyPrefix}-${particle.id}`}
      className="absolute left-1/2 top-1/2"
      style={{
        width: ringSize,
        height: ringSize,
        transform: `translate(-50%, -50%) rotateX(${ORBIT_RING.tiltX}deg)`,
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          animationName: "hero-orbit-spin",
          animationDuration: `${ORBIT_RING.speed}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          animationDelay: `${particle.delay}s`,
        }}
      >
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <div
            className="absolute pointer-events-none rounded-full blur-[4px]"
            style={{
              width: particle.size * 2.8,
              height: particle.size * 0.55,
              left: "50%",
              top: "50%",
              transform: "translate(calc(-50% - 52%), -50%)",
              background: `linear-gradient(90deg, transparent 0%, ${palette.trail} 60%, transparent 100%)`,
              opacity: 0.6,
            }}
          />
          <div
            className="absolute pointer-events-none rounded-full blur-[5px]"
            style={{
              width: particle.size * 1.6,
              height: particle.size * 1.6,
              left: "50%",
              top: "50%",
              transform: "translate(calc(-50% - 16%), -50%)",
              background: palette.trail,
              opacity: 0.3,
            }}
          />
          <div
            className="relative rounded-full"
            style={{
              width: particle.size,
              height: particle.size,
              ...surface,
            }}
          />
        </div>
      </div>
    </div>
  );
};

const renderOrbitSystem = (useMd, keyPrefix) => (
  <>
    {renderOrbitRing(useMd, `${keyPrefix}-ring`)}
    {ORBIT_PARTICLES.map((p) => renderOrbitParticle(p, useMd, keyPrefix))}
  </>
);

const Hero = () => {
  const [typedText, setTypedText] = useState("");
  const [typingIndex, setTypingIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const nameStr = "ANIKETH M SHRINGESHWAR";
  const nameChars = Array.from(nameStr);

  // Stagger reveal config
  const nameContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      }
    }
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.75, 
      filter: "blur(4px)",
      textShadow: "0 0 0px rgba(6,182,212,0)"
    },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      textShadow: [
        "0 0 0px rgba(6,182,212,0)",
        "0 0 16px rgba(6,182,212,0.8)",
        "0 0 4px rgba(6,182,212,0.4)"
      ],
      transition: {
        type: "spring",
        stiffness: 140,
        damping: 14
      }
    }
  };



  // Typing effect for job titles
  useEffect(() => {
    const current = TYPING_ROLES[typingIndex];
    let timeout;

    if (!isDeleting && typedText === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && typedText === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setTypingIndex((prev) => (prev + 1) % TYPING_ROLES.length);
      }, 50);
    } else {
      timeout = setTimeout(() => {
        setTypedText(
          isDeleting
            ? current.substring(0, typedText.length - 1)
            : current.substring(0, typedText.length + 1)
        );
      }, isDeleting ? 35 : 75);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, typingIndex]);

  // Mouse coordinate parallax
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) / 25;
    const y = (clientY - (top + height / 2)) / 25;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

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
      className="relative min-h-[100dvh] flex items-center justify-center scroll-mt-28 pt-24 pb-20 sm:pt-28 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        "--mouse-x": `${mousePos.x}px`,
        "--mouse-y": `${mousePos.y}px`
      }}
    >
      {/* ── Deep space background — starfield & nebula depth ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">

        {/* LAYER 3 — Far: cosmic void */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-grid-cyber opacity-[0.22] hero-grid-drift" />
          <div
            className="absolute inset-0 opacity-50"
            style={{
              background: "radial-gradient(ellipse at 28% 48%, rgba(0,242,254,0.05) 0%, transparent 50%), radial-gradient(ellipse at 72% 45%, rgba(168,85,247,0.06) 0%, transparent 48%)",
            }}
          />
          <div
            className="absolute -top-[15%] -left-[10%] w-[70%] h-[60%] rounded-full opacity-45 hero-orb-drift"
            style={{
              "--orb-dur": "32s", "--orb-delay": "0s",
              background: "radial-gradient(ellipse, rgba(0,242,254,0.09) 0%, transparent 72%)",
              filter: "blur(60px)",
            }}
          />
          <div
            className="absolute -bottom-[10%] -right-[8%] w-[70%] h-[60%] rounded-full opacity-45 hero-orb-drift"
            style={{
              "--orb-dur": "36s", "--orb-delay": "-10s",
              background: "radial-gradient(ellipse, rgba(168,85,247,0.1) 0%, transparent 72%)",
              filter: "blur(65px)",
            }}
          />
          <div
            className="absolute inset-0 opacity-40 hero-aurora-drift-1 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse 80% 50% at 20% 40%, rgba(0,242,254,0.08) 0%, transparent 55%), radial-gradient(ellipse 70% 45% at 80% 60%, rgba(168,85,247,0.07) 0%, transparent 50%)",
              filter: "blur(40px)",
            }}
          />
          <div
            className="absolute inset-x-0 top-[20%] h-[45%] opacity-25 hero-aurora-band pointer-events-none"
            style={{
              background: "linear-gradient(105deg, transparent 25%, rgba(0,242,254,0.05) 42%, rgba(59,130,246,0.04) 50%, rgba(168,85,247,0.05) 58%, transparent 75%)",
              filter: "blur(50px)",
            }}
          />
          {HERO_NEBULA.map((orb) => (
            <div
              key={`neb-${orb.left}`}
              className="absolute rounded-full hero-orb-drift"
              style={{
                left: orb.left, top: orb.top, width: orb.size, height: orb.size,
                background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
                filter: "blur(42px)",
                "--orb-dur": `${orb.duration}s`, "--orb-delay": `${orb.delay}s`,
              }}
            />
          ))}
          {DEPTH_PARTICLES.far.map((p) => (
            <div
              key={p.id}
              className="absolute rounded-full bg-white/18 hero-depth-far"
              style={{
                left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size,
                "--depth-dur": `${p.dur}s`, "--depth-delay": `${p.delay}s`,
              }}
            />
          ))}
          {HERO_STARS.map((star) => (
            <div
              key={star.id}
              className={`absolute rounded-full hero-star-twinkle ${
                star.layer === 0 ? "bg-white/35" : star.layer === 1 ? "bg-cyan-300/45" : "bg-purple-300/40"
              }`}
              style={{
                left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size,
                opacity: star.layer === 0 ? 0.28 : star.layer === 1 ? 0.42 : 0.5,
                "--twinkle-dur": `${star.duration}s`, "--twinkle-delay": `${star.delay}s`,
              }}
            />
          ))}
        </div>

        {/* LAYER 2 — Mid: cosmic dust drift */}
        <div className="absolute inset-0 z-[1]">
          {DEPTH_PARTICLES.mid.map((p) => (
            <div
              key={p.id}
              className="absolute rounded-full bg-cyan-400/22 hero-depth-mid"
              style={{
                left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size,
                "--depth-dur": `${p.dur}s`, "--depth-delay": `${p.delay}s`,
              }}
            />
          ))}
          {HERO_DUST.map((dust) => (
            <div
              key={dust.id}
              className={`absolute rounded-full hero-dust-float ${dust.color}`}
              style={{
                left: `${dust.left}%`, top: `${dust.top}%`, width: dust.size, height: dust.size,
                filter: "blur(0.5px)",
                "--dust-dur": `${dust.duration}s`, "--dust-delay": `${dust.delay}s`,
              }}
            />
          ))}
          <div
            className="absolute top-0 left-[10%] w-[80%] h-full hero-ray-sweep opacity-25"
            style={{
              background: "conic-gradient(from 200deg at 32% 48%, transparent 0deg, rgba(0,242,254,0.03) 40deg, transparent 80deg, rgba(168,85,247,0.03) 140deg, transparent 200deg)",
              filter: "blur(35px)",
            }}
          />
        </div>

        {/* LAYER 1 — Foreground: distant star shimmer only */}
        <div className="absolute inset-0 z-[2]">
          {DEPTH_PARTICLES.near.slice(0, 6).map((p) => (
            <div
              key={p.id}
              className="absolute rounded-full bg-white/25 hero-depth-near"
              style={{
                left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size,
                boxShadow: "0 0 4px rgba(0,242,254,0.2)",
                "--depth-dur": `${p.dur}s`, "--depth-delay": `${p.delay}s`,
              }}
            />
          ))}
        </div>

        <div className="absolute inset-0 z-[3] bg-[radial-gradient(ellipse_at_50%_48%,transparent_12%,rgba(2,2,8,0.12)_55%,rgba(2,2,8,0.5)_100%)]" />

        {/* Neural network lines */}
        {HERO_NEURAL_LINES.map((line, i) => (
          <div
            key={`neural-${i}`}
            className="absolute h-px hero-neural-line pointer-events-none"
            style={{
              left: line.left,
              top: line.top,
              width: line.width,
              transform: `rotate(${line.rotate}deg)`,
              background: "linear-gradient(90deg, transparent, rgba(0,242,254,0.25), rgba(168,85,247,0.2), transparent)",
              "--neural-dur": `${line.dur}s`,
              "--neural-delay": `${line.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Column ambient glow blobs */}
      <div className="absolute inset-0 pointer-events-none z-[4] overflow-hidden" aria-hidden="true">
        <div
          className="absolute left-[5%] top-[28%] w-[42%] h-[50%] rounded-full opacity-50 hero-orb-drift"
          style={{
            background: "radial-gradient(circle, rgba(0,242,254,0.1) 0%, rgba(59,130,246,0.04) 45%, transparent 70%)",
            filter: "blur(55px)",
            "--orb-dur": "28s",
            "--orb-delay": "-4s",
          }}
        />
        <div
          className="absolute right-[4%] top-[22%] w-[44%] h-[55%] rounded-full opacity-45 hero-orb-drift"
          style={{
            background: "radial-gradient(circle, rgba(168,85,247,0.09) 0%, rgba(0,242,254,0.04) 50%, transparent 72%)",
            filter: "blur(58px)",
            "--orb-dur": "32s",
            "--orb-delay": "-8s",
          }}
        />
      </div>

      {/* Hero — two-column balanced layout (42% / 58%) */}
      <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,42%)_minmax(0,58%)] gap-12 lg:gap-14 xl:gap-16 items-center z-10 relative">

        {/* LEFT — profile + orbital ring */}
        <div className="flex w-full justify-center lg:justify-end order-first">
          <div
            className="relative w-full max-w-[390px] sm:max-w-[400px] lg:max-w-[380px] isolate"
            style={{ perspective: "900px" }}
          >
          {/* Orbit ring + particles — behind profile card */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[23rem] h-[23rem] sm:w-[26rem] sm:h-[26rem] md:w-[30rem] md:h-[30rem] lg:w-[32rem] lg:h-[32rem] pointer-events-none z-[2] overflow-visible" aria-hidden="true">
            <div className="absolute inset-0 flex items-center justify-center md:hidden" style={{ transformStyle: "preserve-3d" }}>
              {renderOrbitSystem(false, "orbit")}
            </div>
            <div className="absolute inset-0 hidden md:flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
              {renderOrbitSystem(true, "orbit-md")}
            </div>
          </div>

          {/* Corona glow — bridges core and orbit */}
          <div
            className="absolute left-1/2 top-1/2 w-[16rem] h-[16rem] sm:w-[18rem] sm:h-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none z-[5] blur-[55px] opacity-45 hero-core-glow"
            style={{
              background: "radial-gradient(circle, rgba(0,242,254,0.24) 0%, rgba(59,130,246,0.1) 40%, rgba(168,85,247,0.06) 65%, transparent 80%)",
              transform: "translate(calc(var(--mouse-x) * -0.2px), calc(var(--mouse-y) * -0.2px))",
            }}
          />

          {/* Profile — futuristic glass developer card */}
          <div className="relative z-[20] flex w-full items-center justify-center hero-profile-float">
            {/* Large soft cyan cast glow */}
            <div
              className="absolute left-1/2 top-[38%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none hero-profile-cyan-cast"
              style={{
                background: "radial-gradient(circle, rgba(0,229,255,0.22) 0%, rgba(139,92,246,0.1) 42%, transparent 72%)",
                filter: "blur(48px)",
              }}
            />

            {/* Subtle transparent grid */}
            <div
              className="absolute inset-[-36px] pointer-events-none opacity-[0.08] hero-profile-grid-drift rounded-[32px]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0,229,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.35) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
                maskImage: "radial-gradient(ellipse at center, black 30%, transparent 78%)",
              }}
            />

            {/* Floating blurred glow orbs */}
            <div className="absolute -left-12 top-8 h-28 w-28 rounded-full bg-cyan-500/25 blur-3xl pointer-events-none hero-profile-glow-breathe" />
            <div className="absolute -right-10 bottom-16 h-24 w-24 rounded-full bg-purple-500/20 blur-2xl pointer-events-none hero-profile-glow-breathe" style={{ animationDelay: "-2.5s" }} />
            <div className="absolute left-1/2 -top-6 h-20 w-20 -translate-x-1/2 rounded-full bg-blue-500/15 blur-2xl pointer-events-none hero-profile-glow-breathe" style={{ animationDelay: "-1.2s" }} />

            {/* Holographic particles */}
            {HERO_PROFILE_PARTICLES.map((p) => (
              <div
                key={`profile-p-${p.id}`}
                className={`absolute rounded-full ${p.color} pointer-events-none hero-profile-holo-particle`}
                style={{
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                  width: p.size,
                  height: p.size,
                  "--particle-dx": `${p.dx}px`,
                  "--particle-dy": `${p.dy}px`,
                  "--particle-dur": `${p.dur}s`,
                  "--particle-delay": `${p.delay}s`,
                  boxShadow: p.color.includes("cyan")
                    ? "0 0 8px rgba(0,229,255,0.6)"
                    : "0 0 8px rgba(139,92,246,0.55)",
                }}
              />
            ))}

            {/* Floating tech labels */}
            {FLOATING_TECH.map((tech) => (
              <div
                key={tech.label}
                className="absolute pointer-events-none hero-tech-float z-[15] hidden sm:block"
                style={{
                  left: tech.left,
                  top: tech.top,
                  "--tech-dur": `${tech.dur}s`,
                  "--tech-delay": `${tech.delay}s`,
                }}
              >
                <span className="inline-block rounded-lg border border-white/[0.08] bg-[rgba(8,12,28,0.55)] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-300/40 backdrop-blur-sm">
                  {tech.label}
                </span>
              </div>
            ))}

            {/* Main card */}
            <div
              className="group/profile relative w-full rounded-[30px] p-[2px] overflow-hidden transition-all duration-300 ease-out hover:scale-[1.02] will-change-transform"
              style={{
                transform: `rotateX(calc(var(--mouse-y) * -0.3deg)) rotateY(calc(var(--mouse-x) * 0.3deg))`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Rotating border light sweep */}
              <div
                className="absolute inset-0 hero-profile-border-spin opacity-80"
                style={{
                  background: "conic-gradient(from 0deg, transparent 0deg, rgba(0,229,255,0.65) 45deg, rgba(139,92,246,0.5) 95deg, transparent 140deg, transparent 360deg)",
                }}
              />

              {/* Layered neon borders */}
              <div className="pointer-events-none absolute inset-[1px] rounded-[28px] border border-cyan-400/25 hero-profile-neon-pulse" />
              <div className="pointer-events-none absolute inset-[3px] rounded-[26px] border border-purple-500/20" />

              <div
                className="relative overflow-hidden rounded-[28px] border border-cyan-400/25 transition-all duration-[400ms] ease-out group-hover/profile:border-cyan-400/45 group-hover/profile:shadow-[0_0_56px_rgba(0,229,255,0.28),0_0_100px_rgba(139,92,246,0.2),0_28px_70px_rgba(0,0,0,0.6),inset_0_0_36px_rgba(255,255,255,0.04)]"
                style={{
                  background: "rgba(8,12,28,0.55)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  boxShadow:
                    "0 0 40px rgba(0,229,255,0.16), 0 0 72px rgba(139,92,246,0.12), 0 24px 56px rgba(0,0,0,0.5), inset 0 0 32px rgba(255,255,255,0.03)",
                }}
              >
                {/* Moving light reflection */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-30 rounded-[28px]">
                  <div className="absolute inset-y-0 w-1/2 hero-profile-light-sweep bg-gradient-to-r from-transparent via-white/[0.07] to-transparent skew-x-[-12deg]" />
                </div>

                {/* Glass inner highlight */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-purple-500/[0.04] pointer-events-none z-20 rounded-[28px]" />

                {/* Profile image frame */}
                <div className="relative p-5">
                  <div className="relative overflow-hidden rounded-[24px] border border-cyan-400/20 shadow-[0_14px_36px_rgba(0,0,0,0.5),0_0_28px_rgba(0,229,255,0.12),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-[400ms] group-hover/profile:border-cyan-400/35 group-hover/profile:shadow-[0_16px_40px_rgba(0,0,0,0.55),0_0_36px_rgba(0,229,255,0.18)]">
                    <img
                      src={profileImg}
                      alt="ANIKETH M SHRINGESHWAR Profile"
                      loading="eager"
                      fetchPriority="high"
                      className="aspect-[4/5] w-full object-cover object-[center_12%] transition-transform duration-[400ms] ease-out group-hover/profile:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020208]/40 via-transparent to-white/[0.03] pointer-events-none" />

                    {/* Status badge */}
                    <div className="absolute bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-400/25 bg-[rgba(8,12,28,0.82)] px-3 py-1.5 backdrop-blur-md shadow-[0_0_16px_rgba(16,185,129,0.15)]">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                      </span>
                      <span className="whitespace-nowrap text-[10px] font-semibold text-emerald-200/90">
                        Open to Opportunities
                      </span>
                    </div>
                  </div>

                  {/* Floating tech badge — top right */}
                  <div className="absolute right-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/30 bg-[rgba(8,12,28,0.75)] backdrop-blur-md shadow-[0_0_20px_rgba(0,229,255,0.25),inset_0_0_12px_rgba(0,229,255,0.08)] hero-profile-badge-float">
                    <span className="font-mono text-sm font-bold text-cyan-300 drop-shadow-[0_0_8px_rgba(0,229,255,0.6)]">&lt;/&gt;</span>
                  </div>

                  {/* Floating role badge — bottom left */}
                  <div
                    className="absolute bottom-4 left-4 z-40 max-w-[11.5rem] rounded-full border border-purple-400/25 bg-[rgba(8,12,28,0.78)] px-3 py-1.5 backdrop-blur-md shadow-[0_0_18px_rgba(139,92,246,0.2),inset_0_0_10px_rgba(139,92,246,0.06)] hero-profile-badge-float"
                    style={{ animationDelay: "-1.8s" }}
                  >
                    <span className="block text-[10px] font-semibold uppercase tracking-wide text-purple-200/95 leading-tight">
                      AI &amp; Data Science Student
                    </span>
                  </div>
                </div>

                {/* Premium glass info card */}
                <div className="px-5 pb-5 pt-0">
                  <div className="rounded-2xl border border-cyan-400/15 bg-white/[0.04] px-4 py-4 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_20px_rgba(0,229,255,0.06)]">
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 shadow-[0_0_12px_rgba(0,229,255,0.2)]">
                      <User className="h-3.5 w-3.5 text-cyan-300 drop-shadow-[0_0_6px_rgba(0,229,255,0.5)]" strokeWidth={2.2} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white/95 leading-snug">
                        Passionate Software Developer
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-400/90">
                        Building AI, Full Stack &amp; Data Analytics Solutions
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <Sparkles className="h-3 w-3 text-purple-400 drop-shadow-[0_0_6px_rgba(139,92,246,0.5)]" />
                    <div className="h-px flex-1 bg-gradient-to-r from-cyan-400/30 via-purple-400/20 to-transparent" />
                  </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* RIGHT — personal branding */}
        <div className="relative flex w-full justify-center lg:justify-start">
          {/* Soft nebula atmosphere behind text */}
          <div className="absolute inset-0 -left-8 -right-4 pointer-events-none overflow-hidden hidden lg:block" aria-hidden="true">
            <div
              className="absolute top-[18%] right-[5%] w-[75%] h-[65%] rounded-full opacity-35 hero-nebula-breathe"
              style={{
                background: "radial-gradient(circle, rgba(168,85,247,0.07) 0%, rgba(0,242,254,0.04) 45%, transparent 72%)",
                filter: "blur(45px)",
              }}
            />
            <div
              className="absolute top-[45%] left-[10%] w-[50%] h-[40%] rounded-full opacity-25 hero-orb-drift"
              style={{
                background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)",
                filter: "blur(35px)",
                "--orb-dur": "30s",
                "--orb-delay": "-5s",
              }}
            />
            {[48, 62, 78, 55, 70].map((left, i) => (
              <div
                key={`rp-p-${i}`}
                className="absolute rounded-full bg-white/20 hero-depth-mid"
                style={{
                  left: `${left}%`,
                  top: `${20 + (i % 3) * 22}%`,
                  width: i % 2 === 0 ? 2 : 1,
                  height: i % 2 === 0 ? 2 : 1,
                  "--depth-dur": `${14 + i * 2}s`,
                  "--depth-delay": `${-i * 2}s`,
                }}
              />
            ))}
            <div
              className="absolute top-[35%] left-[20%] w-[60%] h-px opacity-20 hero-neural-line"
              style={{
                background: "linear-gradient(90deg, rgba(0,242,254,0.3), rgba(168,85,247,0.2), transparent)",
                "--neural-dur": "14s", "--neural-delay": "-3s",
              }}
            />
            <div
              className="absolute top-[58%] left-[15%] w-[50%] h-px opacity-15 hero-neural-line"
              style={{
                background: "linear-gradient(90deg, rgba(168,85,247,0.25), transparent)",
                "--neural-dur": "16s", "--neural-delay": "-6s",
              }}
            />
          </div>

          <div className="relative z-10 flex w-full max-w-[720px] lg:max-w-none flex-col items-center lg:items-start text-center lg:text-left gap-5 sm:gap-6">
          
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="hero-hello-badge-float inline-flex shrink-0"
          >
            <div className="relative rounded-full p-[1px] bg-gradient-to-r from-cyan-400/80 via-blue-500/55 to-purple-500/80 shadow-[0_0_28px_rgba(6,182,212,0.25),0_0_56px_rgba(139,92,246,0.12)]">
              <div className="flex items-center gap-3 rounded-full border border-white/[0.1] bg-[rgba(8,12,28,0.78)] px-4 py-2.5 sm:px-5 sm:py-3 backdrop-blur-xl">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-60 hero-pulse-dot" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                </span>
                <span className="text-sm leading-none" aria-hidden="true">👋</span>
                <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.32em] text-cyan-200/95">
                  Hello World, I&apos;m
                </span>
              </div>
            </div>
          </motion.div>

          {/* Name — primary hierarchy */}
          <div className="relative w-full">
            <motion.h1
              variants={nameContainerVariants}
              initial="hidden"
              animate="visible"
              className="relative text-white text-[clamp(1.75rem,6.5vw,4.5rem)] font-black font-display tracking-[0.02em] leading-[1.05] uppercase flex flex-col items-center lg:items-start drop-shadow-[0_0_40px_rgba(6,182,212,0.15)]"
            >
              <div className="absolute inset-0 overflow-hidden pointer-events-none hero-name-shine-mask rounded-lg" aria-hidden="true">
                <div className="absolute inset-y-0 w-1/3 hero-name-shine bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-12deg]" />
              </div>
              {/* Row 1: ANIKETH M */}
              <div className="flex flex-wrap sm:flex-nowrap justify-center lg:justify-start gap-x-[0.14em]">
                {nameChars.slice(0, 9).map((char, index) => (
                  <motion.span
                    key={`name-1-${index}`}
                    variants={letterVariants}
                    className={char === " " ? "w-[0.25em]" : "bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent inline-block hover:text-cyan-400 hover:text-glow-cyan transition duration-300"}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
              
              {/* Row 2: SHRINGESHWAR */}
              <div className="flex flex-wrap sm:flex-nowrap justify-center lg:justify-start gap-x-[0.14em] mt-1.5 sm:mt-2">
                {nameChars.slice(10).map((char, index) => (
                  <motion.span
                    key={`name-2-${index + 10}`}
                    variants={letterVariants}
                    className={char === " " ? "w-[0.25em]" : "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent inline-block hover:text-cyan-400 hover:text-glow-cyan transition duration-300 text-glow-cyan"}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </motion.h1>
          </div>

          {/* Job title — typing effect */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="relative flex w-full flex-col items-center lg:items-start"
          >
            <div className="flex h-10 sm:h-11 w-full items-center justify-center lg:justify-start font-display" aria-live="polite" aria-atomic="true">
              <span className="text-lg sm:text-2xl md:text-[1.85rem] font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                {typedText}
              </span>
              <span className="ml-0.5 inline-block h-6 w-[2px] animate-pulse bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
            </div>

            <div className="relative mt-3 h-[2px] w-full overflow-hidden rounded-full">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent shadow-[0_0_16px_rgba(6,182,212,0.4)]" />
              <motion.div
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/90 to-transparent"
                animate={{ x: ["-120%", "320%"] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.88 }}
            className="w-full max-w-xl text-slate-400/85 text-sm sm:text-[15px] leading-[1.85] font-normal"
          >
            Software Developer building{" "}
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">modern full-stack applications</span>
            {" "}and{" "}
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">data-driven solutions</span>
            {" "}— focused on scalable, user-centered engineering.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="grid w-full grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {HERO_STATS.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.45, delay: 1.05 + index * 0.08 }}
                  className={`glass-cyber-card group/stat h-[5rem] sm:h-[5.25rem] p-3 rounded-xl border ${metric.border} ${metric.hoverBorder} ${metric.hoverGlow} bg-slate-950/50 backdrop-blur-lg hover:-translate-y-2 transition-all duration-300 ease-out flex flex-col items-center justify-center text-center gap-1.5 ${metric.color}`}
                >
                  <div className={`flex h-7 w-7 items-center justify-center rounded-lg border ${metric.iconBg} transition-transform duration-300 group-hover/stat:scale-110`}>
                    <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </div>
                  <span className="text-lg sm:text-xl font-black font-mono leading-none tracking-tight">
                    <AnimatedCounter value={metric.value} suffix={metric.suffix} delay={1100 + index * 120} />
                  </span>
                  <span className="text-[8px] sm:text-[9px] font-mono text-slate-400/75 uppercase tracking-[0.14em] leading-tight">{metric.label}</span>
                </motion.div>
              );
            })}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.15 }}
            className="flex w-full flex-col gap-3 sm:flex-row sm:items-stretch"
          >
            <MagneticButton
              onClick={() => handleScrollToSection("projects")}
              ariaLabel="View projects section"
              className="w-full sm:flex-1 min-h-[3.5rem] px-8 py-3.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-xl text-white font-black text-xs uppercase tracking-[0.18em] shadow-[0_8px_28px_rgba(6,182,212,0.35),0_4px_16px_rgba(139,92,246,0.2)] hover:shadow-[0_12px_40px_rgba(6,182,212,0.5),0_6px_24px_rgba(139,92,246,0.25)] hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 ease-out relative overflow-hidden group flex items-center justify-center"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/15 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <span className="relative flex items-center justify-center gap-2.5">
                <span>View Projects</span>
                <ArrowRight size={16} className="transition-transform duration-[400ms] ease-out group-hover:translate-x-1.5" />
              </span>
            </MagneticButton>

            <MagneticButton
              onClick={() => handleScrollToSection("contact")}
              ariaLabel="Get in touch via contact section"
              className="w-full sm:flex-1 min-h-[3.5rem] px-8 py-3.5 border border-white/12 hover:border-cyan-400/45 bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-sm text-slate-100 rounded-xl font-black text-xs uppercase tracking-[0.18em] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] flex items-center justify-center gap-2.5 group shadow-[inset_0_1px_1px_rgba(255,255,255,0.06),0_4px_16px_rgba(0,0,0,0.25)] hover:shadow-[0_0_24px_rgba(6,182,212,0.15),inset_0_1px_0_rgba(6,182,212,0.1)]"
            >
              <span>Get In Touch</span>
              <Mail size={16} className="transition-transform duration-[400ms] ease-out group-hover:translate-x-0.5" />
            </MagneticButton>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.3 }}
            className="flex w-full justify-center lg:justify-start items-center gap-4 sm:gap-5"
          >
            {[
              { icon: FaGithub, link: "https://github.com/ANIKETH915", label: "GitHub", target: "_blank", rel: "noopener noreferrer" },
              { icon: FaLinkedin, link: "https://www.linkedin.com/in/aniketh-shringeshwar123/", label: "LinkedIn", target: "_blank", rel: "noopener noreferrer" },
              { icon: FaTwitter, link: "https://x.com/Anikethbhat321", label: "Twitter", target: "_blank", rel: "noopener noreferrer" },
              { icon: Mail, link: "mailto:anikethbhat710@gmail.com", label: "Email" }
            ].map((social, index) => {
              const IconComponent = social.icon;
              return (
                <div
                  key={index}
                  className="hero-social-float"
                  style={{ animationDelay: `${-index * 0.6}s` }}
                >
                  <motion.a
                    href={social.link}
                    target={social.target}
                    rel={social.rel}
                    aria-label={social.label}
                    whileHover={{ scale: 1.08, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-14 h-14 sm:w-[3.75rem] sm:h-[3.75rem] rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md flex items-center justify-center text-slate-400 hover:text-cyan-300 hover:border-cyan-400/35 transition-all duration-[400ms] ease-out relative group shadow-[0_6px_20px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.06)] hover:shadow-[0_0_28px_rgba(6,182,212,0.22),0_8px_24px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(6,182,212,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50"
                  >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/0 to-purple-500/0 group-hover:from-cyan-400/10 group-hover:to-purple-500/10 transition-all duration-[400ms]" />
                    <IconComponent size={20} className="relative z-10" />
                  </motion.a>
                </div>
              );
            })}
          </motion.div>
          </div>
        </div>

      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => handleScrollToSection("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 cursor-pointer opacity-60 hover:opacity-100 transition-opacity duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 rounded-full"
        aria-label="Scroll to about section"
      >
        <div className="relative flex h-9 w-5 items-start justify-center rounded-full border border-white/20 bg-white/[0.03] pt-1.5 backdrop-blur-sm group-hover:border-cyan-400/35 transition-colors duration-300">
          <motion.div
            className="h-1.5 w-1 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(6,182,212,0.6)]"
            animate={{ y: [0, 8, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <div className="h-5 w-px bg-gradient-to-b from-cyan-400/50 via-purple-400/30 to-transparent" />
        <span className="text-[9px] uppercase font-mono tracking-[0.22em] text-slate-500 group-hover:text-cyan-400/80 transition-colors duration-300">
          Scroll Down
        </span>
      </button>

    </section>
  );
};

export default Hero;