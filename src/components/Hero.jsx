import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { ArrowRight, Download, MapPin, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profileImg from "../assets/aniketh_profile.png";

const COLORS = {
  cyan: "#00D4FF",
  purple: "#7B61FF",
  deep: "#0B1220",
  surface: "#111827",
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

const TECH_BADGES = ["React", "Python", "Java", "Node.js", "MongoDB", "ML"];

const HERO_STATS = [
  { value: 8, suffix: "+", label: "Projects" },
  { value: 13, suffix: "+", label: "Technologies" },
  { value: 550, suffix: "+", label: "Git Contributions" },
  { value: 15, suffix: "K+", label: "Lines of Code" },
];

const SOCIAL_LINKS = [
  {
    icon: FaGithub,
    href: "https://github.com/ANIKETH915",
    label: "GitHub",
    external: true,
  },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/aniketh-shringeshwar123/",
    label: "LinkedIn",
    external: true,
  },
  {
    icon: Mail,
    href: "mailto:anikethbhat710@gmail.com",
    label: "Email",
  },
  {
    icon: Download,
    href: "/resume.pdf",
    label: "Resume",
    download: true,
  },
];

const HERO_STARS = Array.from({ length: 64 }, (_, i) => ({
  id: i,
  left: ((i * 37 + 13) % 97) + 1,
  top: ((i * 53 + 29) % 93) + 3,
  size: i % 9 === 0 ? 2.5 : i % 4 === 0 ? 1.5 : 1,
  layer: i % 3,
  delay: -(i % 14) * 0.55,
  duration: 5 + (i % 8) * 1.05,
}));

const HERO_DUST = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: ((i * 61 + 7) % 94) + 2,
  top: ((i * 43 + 19) % 88) + 5,
  size: 1 + (i % 2),
  delay: -(i % 10) * 1.2,
  duration: 22 + (i % 6) * 2.8,
  color: i % 2 === 0 ? "bg-cyan-400/30" : "bg-purple-400/26",
}));

const DEPTH_PARTICLES = {
  far: Array.from({ length: 24 }, (_, i) => ({
    id: `f${i}`,
    left: (i * 41 + 5) % 95,
    top: (i * 29 + 11) % 90,
    size: 1,
    delay: -(i % 12) * 2,
    dur: 28 + (i % 5) * 3,
  })),
  mid: Array.from({ length: 14 }, (_, i) => ({
    id: `m${i}`,
    left: (i * 37 + 9) % 92,
    top: (i * 31 + 7) % 88,
    size: i % 3 === 0 ? 2 : 1,
    delay: -(i % 9) * 1.5,
    dur: 24 + (i % 4) * 2,
  })),
  near: Array.from({ length: 8 }, (_, i) => ({
    id: `n${i}`,
    left: (i * 43 + 15) % 88,
    top: (i * 33 + 20) % 85,
    size: 2,
    delay: -(i % 6) * 2.5,
    dur: 18 + (i % 3) * 2,
  })),
};

const HERO_NEBULA = [
  { left: "6%", top: "12%", size: 260, color: "rgba(0,212,255,0.09)", delay: 0, duration: 36 },
  { left: "70%", top: "16%", size: 240, color: "rgba(123,97,255,0.1)", delay: -6, duration: 40 },
  { left: "42%", top: "52%", size: 300, color: "rgba(0,212,255,0.06)", delay: -12, duration: 42 },
  { left: "16%", top: "68%", size: 200, color: "rgba(123,97,255,0.07)", delay: -8, duration: 34 },
  { left: "78%", top: "62%", size: 180, color: "rgba(0,212,255,0.05)", delay: -14, duration: 38 },
];

const NETWORK_LINES = [
  { left: "10%", top: "28%", width: "36%", rotate: -8, delay: 0, dur: 16 },
  { left: "54%", top: "20%", width: "30%", rotate: 12, delay: -4, dur: 18 },
  { left: "6%", top: "66%", width: "42%", rotate: 5, delay: -7, dur: 20 },
  { left: "58%", top: "70%", width: "34%", rotate: -6, delay: -2, dur: 17 },
  { left: "28%", top: "46%", width: "26%", rotate: 2, delay: -9, dur: 19 },
  { left: "40%", top: "78%", width: "22%", rotate: -12, delay: -5, dur: 21 },
];

const NETWORK_NODES = [
  { left: "18%", top: "30%" },
  { left: "48%", top: "24%" },
  { left: "72%", top: "34%" },
  { left: "32%", top: "58%" },
  { left: "62%", top: "64%" },
  { left: "84%", top: "52%" },
];

const ORBIT_RINGS = [
  { size: 340, opacity: 0.18, dur: 80, reverse: false },
  { size: 420, opacity: 0.12, dur: 110, reverse: true },
  { size: 500, opacity: 0.08, dur: 140, reverse: false },
];

const AnimatedCounter = ({ value, suffix = "", delay = 0 }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frame;
    let start;
    const duration = 1700;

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
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value, delay]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
};

const MagneticButton = ({
  children,
  className,
  onClick,
  type = "button",
  ariaLabel,
  href,
  download,
}) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    setPosition({
      x: (clientX - (left + width / 2)) * 0.26,
      y: (clientY - (top + height / 2)) * 0.26,
    });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  const sharedProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: { x: position.x, y: position.y },
    transition: { type: "spring", stiffness: 240, damping: 18, mass: 0.1 },
    className: `${className} cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/55 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1220]`,
  };

  if (href) {
    return (
      <motion.a
        {...sharedProps}
        href={href}
        download={download}
        aria-label={ariaLabel}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      {...sharedProps}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};

const ProfileCard = ({ mouseX, mouseY }) => {
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 140,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 140,
    damping: 18,
  });

  return (
    <div
      className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[400px]"
      style={{ perspective: 1100 }}
    >
      {/* Orbit rings behind card */}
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
              animation: `${ring.reverse ? "hero-orbit-spin-reverse" : "hero-orbit-spin"} ${ring.dur}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* Soft cyan cast */}
      <div
        className="absolute left-1/2 top-[32%] h-[300px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none hero-profile-cyan-cast z-[1]"
        style={{
          background: `radial-gradient(circle, ${COLORS.cyan}30 0%, ${COLORS.purple}16 45%, transparent 72%)`,
          filter: "blur(44px)",
        }}
      />

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-full will-change-transform"
      >
        {/* Soft reflection under card */}
        <div
          className="absolute -bottom-6 left-1/2 h-11 w-[75%] -translate-x-1/2 rounded-[100%] blur-2xl pointer-events-none"
          style={{
            background: `radial-gradient(ellipse, ${COLORS.cyan}35 0%, transparent 70%)`,
            opacity: 0.45,
          }}
        />

        {/* Animated glowing border */}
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
            {/* Moving light sweep */}
            <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[26.5px]">
              <div className="absolute inset-y-0 w-1/2 hero-profile-light-sweep bg-gradient-to-r from-transparent via-white/[0.08] to-transparent skew-x-[-14deg]" />
            </div>

            {/* Glass highlight */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-purple-500/[0.05] pointer-events-none z-[1] rounded-[26.5px]" />

            {/* Corner accents */}
            <div
              className="pointer-events-none absolute left-3 top-3 z-30 h-3 w-3 border-l border-t border-cyan-400/50"
              style={{ boxShadow: `-1px -1px 8px ${COLORS.cyan}22` }}
            />
            <div
              className="pointer-events-none absolute right-3 top-3 z-30 h-3 w-3 border-r border-t border-purple-400/45"
              style={{ boxShadow: `1px -1px 8px ${COLORS.purple}22` }}
            />
            <div
              className="pointer-events-none absolute bottom-3 left-3 z-30 h-3 w-3 border-b border-l border-purple-400/40"
            />
            <div
              className="pointer-events-none absolute bottom-3 right-3 z-30 h-3 w-3 border-b border-r border-cyan-400/40"
            />

            {/* Image — unchanged proportions */}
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
                  loading="eager"
                  fetchPriority="high"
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

            {/* Card identity */}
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

              <div className="flex items-center gap-1.5 text-[11px] text-white/45">
                <MapPin size={11} style={{ color: COLORS.cyan }} className="opacity-80" />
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
                    className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-1 text-[10px] font-medium tracking-[0.06em] text-white/55 transition-colors duration-300 hover:border-cyan-400/30 hover:text-cyan-200/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Hero = () => {
  const [typedText, setTypedText] = useState("");
  const [typingIndex, setTypingIndex] = useState(0);
  const [phase, setPhase] = useState("typing"); // typing | holding | fading
  const [roleOpacity, setRoleOpacity] = useState(1);
  const [mousePos, setMousePos] = useState({ x: 50, y: 45 });
  const [dockHover, setDockHover] = useState(null);
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const parallaxX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 60,
    damping: 20,
  });
  const parallaxY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), {
    stiffness: 60,
    damping: 20,
  });

  const fullName = "Aniketh M Shringeshwar";

  const nameContainerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.035 } },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { type: "spring", stiffness: 130, damping: 16 },
    },
  };

  useEffect(() => {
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
  }, [typedText, typingIndex, phase]);

  const handleMouseMove = useCallback(
    (e) => {
      if (!containerRef.current) return;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const nx = (e.clientX - left) / width - 0.5;
      const ny = (e.clientY - top) / height - 0.5;
      mouseX.set(nx);
      mouseY.set(ny);
      setMousePos({
        x: ((e.clientX - left) / width) * 100,
        y: ((e.clientY - top) / height) * 100,
      });
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
    setMousePos({ x: 50, y: 45 });
  }, [mouseX, mouseY]);

  const handleScrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.lenis) {
      window.lenis.scrollTo(el, { offset: -96, duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const staggerParent = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const renderNameLine = (text, gradient) =>
    Array.from(text).map((char, index) => (
      <motion.span
        key={`${text}-${index}`}
        variants={letterVariants}
        className={char === " " ? "inline-block w-[0.28em]" : "inline-block"}
        style={
          char !== " "
            ? {
                background: gradient,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }
            : undefined
        }
      >
        {char}
      </motion.span>
    ));

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100dvh] flex items-center justify-center scroll-mt-28 pt-24 pb-32 sm:pt-28 sm:pb-36 lg:pb-40 px-4 sm:px-6 lg:px-8 overflow-x-hidden bg-transparent"
    >
      {/* ── Cinematic living background ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 50% 40%, rgba(11,18,32,0.2) 0%, rgba(11,18,32,0.08) 55%, transparent 100%)`,
          }}
        />

        <div className="absolute inset-0 z-0 bg-grid-cyber opacity-[0.2] hero-grid-drift" />

        {/* Cinematic lighting — blue left / purple right */}
        <div
          className="absolute -left-[10%] top-[10%] w-[55%] h-[70%] rounded-full opacity-60 hero-orb-drift"
          style={{
            "--orb-dur": "40s",
            "--orb-delay": "0s",
            background: "radial-gradient(ellipse, rgba(0,212,255,0.18) 0%, transparent 68%)",
            filter: "blur(70px)",
          }}
        />
        <div
          className="absolute -right-[8%] top-[8%] w-[55%] h-[70%] rounded-full opacity-55 hero-orb-drift"
          style={{
            "--orb-dur": "44s",
            "--orb-delay": "-12s",
            background: "radial-gradient(ellipse, rgba(123,97,255,0.2) 0%, transparent 68%)",
            filter: "blur(74px)",
          }}
        />

        {/* Aurora */}
        <div
          className="absolute inset-0 opacity-60 hero-aurora-drift-1"
          style={{
            background: `
              radial-gradient(ellipse 80% 50% at 20% 40%, rgba(0,212,255,0.16) 0%, transparent 55%),
              radial-gradient(ellipse 70% 45% at 80% 60%, rgba(123,97,255,0.14) 0%, transparent 50%)
            `,
            filter: "blur(42px)",
          }}
        />
        <div
          className="absolute inset-x-0 top-[18%] h-[48%] opacity-45 hero-aurora-band"
          style={{
            background:
              "linear-gradient(105deg, transparent 22%, rgba(0,212,255,0.12) 42%, rgba(123,97,255,0.1) 58%, transparent 78%)",
            filter: "blur(52px)",
          }}
        />

        {/* Nebula clouds */}
        {HERO_NEBULA.map((orb) => (
          <div
            key={`neb-${orb.left}`}
            className="absolute rounded-full hero-orb-drift"
            style={{
              left: orb.left,
              top: orb.top,
              width: orb.size,
              height: orb.size,
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
              filter: "blur(44px)",
              "--orb-dur": `${orb.duration}s`,
              "--orb-delay": `${orb.delay}s`,
            }}
          />
        ))}

        {/* Parallax depth layer */}
        <motion.div className="absolute inset-0" style={{ x: parallaxX, y: parallaxY }}>
          {DEPTH_PARTICLES.far.map((p) => (
            <div
              key={p.id}
              className="absolute rounded-full bg-white/22 hero-depth-far"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: p.size,
                height: p.size,
                "--depth-dur": `${p.dur}s`,
                "--depth-delay": `${p.delay}s`,
              }}
            />
          ))}

          {HERO_STARS.map((star) => (
            <div
              key={star.id}
              className={`absolute rounded-full hero-star-twinkle ${
                star.layer === 0
                  ? "bg-white/45"
                  : star.layer === 1
                    ? "bg-cyan-300/55"
                    : "bg-purple-300/50"
              }`}
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: star.size,
                height: star.size,
                opacity: star.layer === 0 ? 0.45 : star.layer === 1 ? 0.58 : 0.62,
                "--twinkle-dur": `${star.duration}s`,
                "--twinkle-delay": `${star.delay}s`,
              }}
            />
          ))}
        </motion.div>

        {HERO_DUST.map((dust) => (
          <div
            key={dust.id}
            className={`absolute rounded-full hero-dust-float ${dust.color}`}
            style={{
              left: `${dust.left}%`,
              top: `${dust.top}%`,
              width: dust.size,
              height: dust.size,
              filter: "blur(0.5px)",
              "--dust-dur": `${dust.duration}s`,
              "--dust-delay": `${dust.delay}s`,
            }}
          />
        ))}

        {DEPTH_PARTICLES.mid.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-cyan-400/28 hero-depth-mid"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              "--depth-dur": `${p.dur}s`,
              "--depth-delay": `${p.delay}s`,
            }}
          />
        ))}

        {DEPTH_PARTICLES.near.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-white/30 hero-depth-near"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              boxShadow: `0 0 6px ${COLORS.cyan}40`,
              "--depth-dur": `${p.dur}s`,
              "--depth-delay": `${p.delay}s`,
            }}
          />
        ))}

        {/* Light rays */}
        <div
          className="absolute top-0 left-[8%] w-[84%] h-full hero-ray-sweep opacity-40"
          style={{
            background:
              "conic-gradient(from 200deg at 35% 45%, transparent 0deg, rgba(0,212,255,0.08) 35deg, transparent 75deg, rgba(123,97,255,0.07) 130deg, transparent 190deg)",
            filter: "blur(38px)",
          }}
        />

        {/* Neural network */}
        {NETWORK_LINES.map((line, i) => (
          <div
            key={`neural-${i}`}
            className="absolute h-px hero-neural-line"
            style={{
              left: line.left,
              top: line.top,
              width: line.width,
              transform: `rotate(${line.rotate}deg)`,
              background:
                "linear-gradient(90deg, transparent, rgba(0,212,255,0.4), rgba(123,97,255,0.32), transparent)",
              "--neural-dur": `${line.dur}s`,
              "--neural-delay": `${line.delay}s`,
            }}
          />
        ))}
        {NETWORK_NODES.map((node, i) => (
          <div
            key={`node-${i}`}
            className="absolute h-1.5 w-1.5 rounded-full hero-pulse-dot"
            style={{
              left: node.left,
              top: node.top,
              background: i % 2 === 0 ? COLORS.cyan : COLORS.purple,
              boxShadow: `0 0 10px ${i % 2 === 0 ? COLORS.cyan : COLORS.purple}`,
              opacity: 0.55,
              animationDelay: `${-i * 0.4}s`,
            }}
          />
        ))}

        {/* Mouse-reactive glow */}
        <div
          className="absolute w-[46vw] h-[46vw] max-w-[560px] max-h-[560px] rounded-full pointer-events-none transition-[left,top] duration-700 ease-out will-change-[left,top]"
          style={{
            left: `calc(${mousePos.x}% - 23vw)`,
            top: `calc(${mousePos.y}% - 23vw)`,
            background: `radial-gradient(circle, ${COLORS.cyan}26 0%, ${COLORS.purple}16 38%, transparent 68%)`,
            filter: "blur(44px)",
            opacity: 0.9,
          }}
        />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_38%,rgba(11,18,32,0.12)_80%,rgba(11,18,32,0.32)_100%)]" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.35fr)] gap-14 lg:gap-20 xl:gap-24 items-center lg:pl-2 xl:pl-4">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full justify-center lg:justify-start order-first"
        >
          <ProfileCard mouseX={mouseX} mouseY={mouseY} />
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate="visible"
          className="relative flex w-full justify-center lg:justify-start lg:-translate-x-6 xl:-translate-x-10"
        >
          <div className="relative z-10 flex w-full max-w-[680px] lg:max-w-[720px] flex-col items-center lg:items-start text-center lg:text-left gap-6 sm:gap-7">
            {/* Greeting badge */}
            <motion.div
              variants={fadeUp}
              className="hero-hello-badge-float inline-flex shrink-0 self-center lg:self-start"
            >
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
            </motion.div>

            {/* Name — single line */}
            <motion.h1
              variants={nameContainerVariants}
              initial="hidden"
              animate="visible"
              className="w-full max-w-full overflow-visible whitespace-normal sm:whitespace-nowrap text-[clamp(1.15rem,5.2vw,2.85rem)] font-semibold font-display tracking-[-0.045em] leading-[1.15] text-white drop-shadow-[0_0_40px_rgba(0,212,255,0.15)]"
              aria-label="Aniketh M Shringeshwar"
            >
              <span className="inline-flex flex-nowrap justify-center lg:justify-start gap-x-[0.16em]">
                {renderNameLine(
                  fullName,
                  `linear-gradient(135deg, ${COLORS.white} 0%, ${COLORS.cyan} 48%, ${COLORS.purple} 100%)`
                )}
              </span>
            </motion.h1>

            {/* Animated role — fixed-size container, no CLS */}
            <motion.div
              variants={fadeUp}
              className="flex w-full flex-col items-center lg:items-start gap-3"
            >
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
            </motion.div>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="w-full max-w-lg text-[14.5px] sm:text-[15.5px] leading-[1.85] tracking-[0.01em] text-slate-300/90 font-normal"
            >
              Build scalable software, intelligent AI systems and modern web
              applications focused on performance, clean architecture and
              exceptional user experience.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              className="flex w-full flex-col gap-3.5 sm:flex-row sm:items-stretch"
            >
              <MagneticButton
                onClick={() => handleScrollToSection("projects")}
                ariaLabel="View projects section"
                className="group relative w-full sm:flex-1 min-h-[3.35rem] overflow-hidden rounded-2xl px-7 py-3.5 text-white font-semibold text-[12px] uppercase tracking-[0.16em] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(0,212,255,0.38),0_8px_28px_rgba(123,97,255,0.3)]"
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
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                  />
                </span>
              </MagneticButton>

              <MagneticButton
                href="/resume.pdf"
                download
                ariaLabel="Download Resume"
                className="group relative w-full sm:flex-1 min-h-[3.35rem] overflow-hidden rounded-2xl px-7 py-3.5 font-semibold text-[12px] uppercase tracking-[0.16em] text-white/90 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <span
                  className="absolute inset-0 rounded-2xl border border-white/[0.14] bg-white/[0.05] backdrop-blur-md transition-all duration-300 group-hover:border-[#00D4FF]/50 group-hover:bg-white/[0.08] group-hover:shadow-[0_0_0_1px_rgba(0,212,255,0.3),0_0_32px_rgba(0,212,255,0.18),0_0_48px_rgba(123,97,255,0.12)]"
                  style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)" }}
                />
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-16deg]" />
                <span className="relative flex items-center gap-2.5">
                  <Download
                    size={14}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  Download Resume
                </span>
              </MagneticButton>
            </motion.div>

            {/* Statistics */}
            <motion.div
              variants={fadeUp}
              className="grid w-full grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5"
            >
              {HERO_STATS.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.95 + index * 0.08 }}
                  whileHover={{ y: -6, rotate: index % 2 === 0 ? -1.2 : 1.2, scale: 1.02 }}
                  className="group/stat relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111827]/40 backdrop-blur-md min-h-[5.4rem] h-full p-3.5 sm:p-4 flex flex-col items-center justify-center text-center gap-1.5 transition-[border-color,box-shadow] duration-300 hover:border-[#00D4FF]/40 hover:shadow-[0_0_32px_rgba(0,212,255,0.22),0_0_48px_rgba(123,97,255,0.12)]"
                  style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)" }}
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/stat:opacity-100"
                    style={{
                      background: `radial-gradient(circle at 50% 0%, ${COLORS.cyan}22 0%, transparent 65%)`,
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 opacity-0 group-hover/stat:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-y-0 w-1/2 -translate-x-full group-hover/stat:translate-x-[200%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent skew-x-[-14deg]" />
                  </div>
                  <span
                    className="relative text-lg sm:text-xl font-semibold font-mono tracking-tight tabular-nums"
                    style={{ color: COLORS.cyan }}
                  >
                    <AnimatedCounter
                      value={metric.value}
                      suffix={metric.suffix}
                      delay={1000 + index * 120}
                    />
                  </span>
                  <span className="relative text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.14em] text-white/40 leading-tight">
                    {metric.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Social dock — independent floating dock below stats */}
            <motion.div
              variants={fadeUp}
              className="relative z-20 flex w-full justify-center overflow-visible"
            >
              <div
                className="relative inline-flex items-center justify-center gap-3 sm:gap-3.5 rounded-full border border-white/[0.14] bg-[#111827]/55 px-4 py-3 sm:px-5 sm:py-3.5 backdrop-blur-2xl overflow-visible"
                style={{
                  boxShadow: `
                    0 12px 36px rgba(0,0,0,0.35),
                    0 0 0 1px rgba(255,255,255,0.06) inset,
                    0 0 32px ${COLORS.cyan}18,
                    0 0 44px ${COLORS.purple}0e
                  `,
                }}
                onMouseLeave={() => setDockHover(null)}
              >
                <div
                  className="pointer-events-none absolute -bottom-4 left-1/2 h-3.5 w-[65%] -translate-x-1/2 rounded-[100%] blur-xl opacity-45"
                  style={{
                    background: `radial-gradient(ellipse, ${COLORS.cyan}45 0%, transparent 70%)`,
                  }}
                />

                {SOCIAL_LINKS.map((social, index) => {
                  const Icon = social.icon;
                  const isActive = dockHover === index;
                  const dist =
                    dockHover === null ? 0 : Math.abs(dockHover - index);
                  const scale =
                    dockHover === null ? 1 : Math.max(1, 1.22 - dist * 0.1);

                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      download={social.download || undefined}
                      target={social.external ? "_blank" : undefined}
                      rel={social.external ? "noopener noreferrer" : undefined}
                      aria-label={social.label}
                      onMouseEnter={() => setDockHover(index)}
                      animate={{
                        scale,
                        y: isActive ? -6 : 0,
                      }}
                      transition={{ type: "spring", stiffness: 380, damping: 22 }}
                      whileTap={{ scale: 0.94 }}
                      className="relative flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.07] text-white/70 transition-colors duration-300 hover:border-[#00D4FF]/60 hover:text-[#00D4FF] hover:shadow-[0_0_26px_rgba(0,212,255,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
                      style={{
                        boxShadow: isActive
                          ? `0 8px 22px ${COLORS.cyan}35`
                          : "inset 0 1px 0 rgba(255,255,255,0.08)",
                      }}
                    >
                      <Icon size={17} className="relative z-10" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => handleScrollToSection("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 cursor-pointer opacity-45 hover:opacity-100 transition-opacity duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 rounded-full"
        aria-label="Scroll to about section"
      >
        <div className="relative flex h-9 w-5 items-start justify-center rounded-full border border-white/15 bg-white/[0.03] pt-1.5 backdrop-blur-sm group-hover:border-[#00D4FF]/35 transition-colors duration-300">
          <motion.div
            className="h-1.5 w-1 rounded-full"
            style={{
              background: COLORS.cyan,
              boxShadow: `0 0 6px ${COLORS.cyan}`,
            }}
            animate={{ y: [0, 8, 0], opacity: [1, 0.25, 1] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <span className="text-[9px] uppercase font-mono tracking-[0.22em] text-white/30 group-hover:text-[#00D4FF]/80 transition-colors duration-300">
          Scroll
        </span>
      </button>
    </section>
  );
};

export default Hero;
