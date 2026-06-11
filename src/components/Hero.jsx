import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { 
  Code2, 
  Cpu, 
  Gamepad2, 
  Layers, 
  Trophy, 
  Download, 
  ArrowRight, 
  Terminal, 
  Activity,
  Sparkles,
  ExternalLink
} from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import profileImg from "../assets/aniketh_profile.png";

const ROLES = [
  "Java Developer",
  "Full Stack Developer",
  "AI Enthusiast",
  "Software Engineer",
  "Game Developer"
];

// Helper Component for spring-based magnetic button pull
const MagneticButton = ({ children, className, onClick }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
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
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.1 }}
      className={`${className} cursor-pointer`}
    >
      {children}
    </motion.button>
  );
};

// Simulated Live FPS Counter for Game Forge Card
const LiveStatsCounter = () => {
  const [count, setCount] = useState(991);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 999) return 980;
        return prev + 1;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return <span className="font-mono text-cyan-400">{count} FPS</span>;
};

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [systemTime, setSystemTime] = useState("");
  const containerRef = useRef(null);

  // Split name for staggered letter-reveal animation
  const nameStr = "M.S. ANIKETH BHAT";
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

  // System clock telemetry
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      setSystemTime(`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Auto switcher interval
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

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
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      id="home" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center pt-32 pb-16 px-6 lg:px-12 select-none overflow-hidden"
      style={{
        "--mouse-x": `${mousePos.x}px`,
        "--mouse-y": `${mousePos.y}px`
      }}
    >
      {/* 2-Column Grid Layout: lg:gap-24 creates premium breathing room */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-24 items-center z-10">
        
        {/* LEFT SIDE - Hologram AI Core Centerpiece & Orbiting Cards */}
        <div className="col-span-1 lg:col-span-6 flex flex-col items-center justify-center relative min-h-[460px] lg:min-h-[600px] order-first">
          
          {/* Volumetric glow backdrop centered directly behind Core */}
          <div 
            className="absolute w-[130%] h-[130%] rounded-full opacity-60 pointer-events-none transition-transform duration-300 z-0"
            style={{
              background: "radial-gradient(circle, rgba(0, 242, 254, 0.22) 0%, rgba(168, 85, 247, 0.1) 45%, transparent 70%)",
              transform: "translate(calc(var(--mouse-x) * -0.5px), calc(var(--mouse-y) * -0.5px))"
            }}
          />

          {/* SVG data/energy linkages from Core to Cards (desktop only) */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none z-0 hidden lg:block overflow-visible"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="pulse-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00f2fe" stopOpacity="0" />
                <stop offset="50%" stopColor="#00f2fe" stopOpacity="1" />
                <stop offset="100%" stopColor="#00f2fe" stopOpacity="0" />
              </linearGradient>
            </defs>
            
            {/* Symmetrical circuit traces mapping to card centers */}
            <path d="M 50 50 L 16 14" fill="none" stroke="rgba(6, 182, 212, 0.18)" strokeWidth="0.6" />
            <path d="M 50 50 L 81 10" fill="none" stroke="rgba(168, 85, 247, 0.18)" strokeWidth="0.6" />
            <path d="M 50 50 L 8 52" fill="none" stroke="rgba(6, 182, 212, 0.18)" strokeWidth="0.6" />
            <path d="M 50 50 L 92 60" fill="none" stroke="rgba(59, 130, 246, 0.18)" strokeWidth="0.6" />
            <path d="M 50 50 L 46 90" fill="none" stroke="rgba(168, 85, 247, 0.18)" strokeWidth="0.6" />

            {/* Glowing pulses (strokeDashoffset loop) */}
            <motion.path
              d="M 50 50 L 16 14"
              fill="none"
              stroke="url(#pulse-grad-1)"
              strokeWidth="1.2"
              strokeDasharray="6 22"
              animate={{ strokeDashoffset: [0, -28] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 50 50 L 81 10"
              fill="none"
              stroke="url(#pulse-grad-1)"
              strokeWidth="1.2"
              strokeDasharray="6 22"
              animate={{ strokeDashoffset: [0, -28] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 50 50 L 8 52"
              fill="none"
              stroke="url(#pulse-grad-1)"
              strokeWidth="1.2"
              strokeDasharray="6 22"
              animate={{ strokeDashoffset: [0, -28] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 50 50 L 92 60"
              fill="none"
              stroke="url(#pulse-grad-1)"
              strokeWidth="1.2"
              strokeDasharray="6 22"
              animate={{ strokeDashoffset: [0, -28] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M 50 50 L 46 90"
              fill="none"
              stroke="url(#pulse-grad-1)"
              strokeWidth="1.2"
              strokeDasharray="6 22"
              animate={{ strokeDashoffset: [0, -28] }}
              transition={{ duration: 4.0, repeat: Infinity, ease: "linear" }}
            />
          </svg>

          {/* AI Core hologram centerpiece assembly */}
          <div className="relative w-56 h-56 md:w-68 md:h-68 flex items-center justify-center z-10">
            
            {/* Concentric HUD Rings */}
            <div className="absolute inset-[-45px] pointer-events-none flex items-center justify-center perspective-[1200px] transform-style-3d">
              {/* Inner ring */}
              <div 
                className="absolute border border-cyan-400/25 border-dashed rounded-full w-[108%] h-[108%] animate-spin-clockwise transform transition-transform duration-300" 
                style={{ transform: "rotateX(68deg) rotateY(10deg) translate(calc(var(--mouse-x) * 0.15px), calc(var(--mouse-y) * 0.15px))" }}
              />
              
              {/* Middle ring with radar beacons */}
              <div 
                className="absolute border-2 border-purple-500/20 rounded-full w-[122%] h-[122%] animate-spin-counterclockwise transform transition-transform duration-300"
                style={{ transform: "rotateX(55deg) rotateY(-16deg) translate(calc(var(--mouse-x) * -0.2px), calc(var(--mouse-y) * -0.2px))" }}
              >
                <div className="absolute top-0 left-1/2 w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_10px_#a855f7] -translate-x-1/2" />
                <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_10px_#a855f7] -translate-x-1/2" />
              </div>
              
              {/* Outer ring with neon dots */}
              <div 
                className="absolute border border-cyan-500/10 rounded-full w-[138%] h-[138%] animate-spin-clockwise transform transition-transform duration-300"
                style={{ transform: "rotateX(72deg) rotateY(12deg) translate(calc(var(--mouse-x) * 0.35px), calc(var(--mouse-y) * 0.35px))" }}
              >
                <div className="absolute top-1/2 left-0 w-2.5 h-2.5 border border-cyan-400 bg-[#020208] rounded-full shadow-[0_0_12px_#00f2fe] -translate-y-1/2" />
                <div className="absolute top-1/2 right-0 w-2.5 h-2.5 border border-cyan-400 bg-[#020208] rounded-full shadow-[0_0_12px_#00f2fe] -translate-y-1/2" />
              </div>

              {/* Data sweeps */}
              <div className="absolute w-[125%] h-[125%] rounded-full border border-cyan-500/5 pointer-events-none">
                <div className="w-full h-full rounded-full bg-gradient-to-tr from-cyan-500/5 to-transparent animate-spin-clockwise opacity-40" />
              </div>
            </div>

            {/* Profile Avatar Shell with scanline horizontal laser */}
            <div 
              className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 shadow-[0_0_40px_rgba(6,182,212,0.35)] overflow-hidden z-10 group transition-transform duration-300"
              style={{
                transform: "translate(calc(var(--mouse-x) * -0.12px), calc(var(--mouse-y) * -0.12px))"
              }}
            >
              {/* Laser line horizontal beam */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#00f2fe,0_0_24px_rgba(6,182,212,0.7)] animate-scanline z-20 pointer-events-none" />
              
              {/* Scanline pattern mask */}
              <div className="absolute inset-0 hologram-scanlines z-20 pointer-events-none opacity-25" />
              
              <div className="w-full h-full rounded-full bg-[#020208] overflow-hidden relative">
                <img 
                  src={profileImg} 
                  alt="M.S. Aniketh Bhat Profile" 
                  className="w-full h-full object-cover scale-[1.03]" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020208]/85 via-[#020208]/10 to-transparent pointer-events-none z-10" />
              </div>
            </div>

            {/* Dynamic Telemetry coordinate overlay */}
            <div 
              className="absolute bottom-[-55px] bg-[#070715]/90 border border-white/10 rounded-2xl px-4 py-2.5 flex flex-col items-center gap-0.5 shadow-2xl z-20 transition-transform duration-300 font-mono text-[9px] text-slate-400"
              style={{
                transform: "translate(calc(var(--mouse-x) * 0.18px), calc(var(--mouse-y) * 0.18px))"
              }}
            >
              <div className="flex items-center gap-1.5 font-bold text-cyan-400">
                <Activity size={10} className="animate-pulse" />
                <span>LOC: 12.9716° N / 77.5946° E</span>
              </div>
              <div className="text-[8px] text-slate-500 mt-0.5">
                SYS_TIME: {systemTime || "00:00:00"} // SECURE_LINK: ONLINE
              </div>
            </div>
            
          </div>

          {/* 5 Mini Futuristic Dashboard Cards (Balanced circular orbit desktop layout) */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none z-20">
            
            {/* Card 1: Java (Top Left Orbit) */}
            <div 
              className="absolute top-[4%] left-[-20%] pointer-events-auto transition-transform duration-300"
              style={{
                transform: "translate(calc(var(--mouse-x) * 0.35px), calc(var(--mouse-y) * 0.35px))"
              }}
            >
              <motion.div 
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="glass-cyber-card border-cyan-500/20 hover:border-cyan-400/50 p-4 rounded-2xl flex flex-col shadow-2xl w-56 group cursor-pointer hover:scale-105"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-cyan-500/10 border border-cyan-500/25 rounded-xl text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                    <Code2 className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-display text-white tracking-wide">Java Specialist</h4>
                    <span className="text-[8px] text-emerald-400 font-mono">THREAD: ACTIVE [4]</span>
                  </div>
                </div>
                <svg className="w-full h-8 mt-3 text-cyan-400/60" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <motion.path
                    d="M0,15 Q15,5 30,15 T60,15 T90,15 L100,15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="8 6"
                    animate={{ strokeDashoffset: [0, -28] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  />
                </svg>
              </motion.div>
            </div>

            {/* Card 2: AI Enthusiast (Top Right Orbit) */}
            <div 
              className="absolute top-[0%] right-[-18%] pointer-events-auto transition-transform duration-300"
              style={{
                transform: "translate(calc(var(--mouse-x) * -0.25px), calc(var(--mouse-y) * -0.25px))"
              }}
            >
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="glass-cyber-card border-purple-500/20 hover:border-purple-400/50 p-4 rounded-2xl flex flex-col shadow-2xl w-52 group cursor-pointer hover:scale-105"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/10 border border-purple-500/25 rounded-xl text-purple-400 group-hover:bg-purple-500/20 transition-colors">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-display text-white tracking-wide">AI Builder</h4>
                    <span className="text-[8px] text-purple-400 font-mono">MODEL: ONLINE // L: 0.01</span>
                  </div>
                </div>
                <svg className="w-full h-8 mt-3 text-purple-400/50" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <circle cx="20" cy="15" r="3" fill="currentColor" />
                  <circle cx="50" cy="8" r="3" fill="currentColor" className="animate-pulse" />
                  <circle cx="80" cy="22" r="3" fill="currentColor" />
                  <line x1="20" y1="15" x2="50" y2="8" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
                  <line x1="50" y1="8" x2="80" y2="22" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
                </svg>
              </motion.div>
            </div>

            {/* Card 3: Game Forge Project (Middle Left Orbit) */}
            <div 
              className="absolute bottom-[38%] left-[-26%] pointer-events-auto transition-transform duration-300"
              style={{
                transform: "translate(calc(var(--mouse-x) * 0.42px), calc(var(--mouse-y) * 0.42px))"
              }}
            >
              <motion.div 
                animate={{ y: [0, 14, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="glass-cyber-card border-cyan-500/20 hover:border-cyan-400/50 p-4 rounded-2xl flex flex-col shadow-2xl w-56 group cursor-pointer hover:scale-105"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-cyan-500/10 border border-cyan-500/25 rounded-xl text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                    <Gamepad2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-display text-white tracking-wide">Game Forge</h4>
                    <span className="text-[8px] text-cyan-400 font-mono flex items-center gap-1">
                      UPLINK: <LiveStatsCounter />
                    </span>
                  </div>
                </div>
                <svg className="w-full h-8 mt-3 text-cyan-400/40" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <rect x="5" y="12" width="7" height="18" fill="currentColor" className="animate-pulse" />
                  <rect x="18" y="6" width="7" height="24" fill="currentColor" />
                  <rect x="31" y="16" width="7" height="14" fill="currentColor" className="animate-pulse" />
                  <rect x="44" y="8" width="7" height="22" fill="currentColor" />
                  <rect x="57" y="15" width="7" height="15" fill="currentColor" />
                  <rect x="70" y="4" width="7" height="26" fill="currentColor" className="animate-pulse" />
                  <rect x="83" y="10" width="7" height="20" fill="currentColor" />
                </svg>
              </motion.div>
            </div>

            {/* Card 4: Full Stack Developer (Middle Right Orbit) */}
            <div 
              className="absolute bottom-[30%] right-[-24%] pointer-events-auto transition-transform duration-300"
              style={{
                transform: "translate(calc(var(--mouse-x) * -0.32px), calc(var(--mouse-y) * -0.32px))"
              }}
            >
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                className="glass-cyber-card border-blue-500/20 hover:border-blue-400/50 p-4 rounded-2xl flex flex-col shadow-2xl w-56 group cursor-pointer hover:scale-105"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 border border-blue-500/25 rounded-xl text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-display text-white tracking-wide">Full Stack Dev</h4>
                    <span className="text-[8px] text-blue-400 font-mono">DB: SQL_READY // API: OK</span>
                  </div>
                </div>
                <svg className="w-full h-8 mt-3 text-blue-400/60" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <rect x="15" y="2" width="70" height="5" rx="1.5" fill="currentColor" />
                  <rect x="22" y="11" width="56" height="5" rx="1.5" fill="currentColor" opacity="0.6" />
                  <rect x="29" y="20" width="42" height="5" rx="1.5" fill="currentColor" opacity="0.3" />
                </svg>
              </motion.div>
            </div>

            {/* Card 5: Problem Solver (Bottom Orbit Center) */}
            <div 
              className="absolute bottom-[-16%] left-[16%] pointer-events-auto transition-transform duration-300"
              style={{
                transform: "translate(calc(var(--mouse-x) * 0.22px), calc(var(--mouse-y) * 0.22px))"
              }}
            >
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
                className="glass-cyber-card border-purple-500/20 hover:border-purple-400/50 p-4 rounded-2xl flex flex-col shadow-2xl w-56 group cursor-pointer hover:scale-105"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/10 border border-purple-500/25 rounded-xl text-purple-400 group-hover:bg-purple-500/20 transition-colors">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-display text-white tracking-wide">Problem Solver</h4>
                    <span className="text-[8px] text-purple-400 font-mono">LEETCODE: ELITE // 500+ H</span>
                  </div>
                </div>
                <svg className="w-full h-8 mt-3 text-purple-400/50" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <path d="M5,25 L25,21 L50,14 L75,8 L95,2" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="95" cy="2" r="2.5" fill="currentColor" className="animate-ping" />
                  <circle cx="95" cy="2" r="2.5" fill="currentColor" />
                </svg>
              </motion.div>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE - Text contents with editorial gap & strict alignment */}
        <div className="col-span-1 lg:col-span-6 flex flex-col items-center lg:items-start justify-center text-center lg:text-left z-10 px-4 md:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center lg:justify-start gap-2 text-cyan-400 font-mono text-xs uppercase tracking-[0.25em] mb-4"
          >
            <Sparkles size={12} className="animate-spin-slow text-cyan-400" />
            <span>ELITE SOFTWARE ENGINEER & AI BUILDER</span>
          </motion.div>

          {/* Balanced Name Lines */}
          <div className="max-w-md w-full flex flex-col items-center lg:items-start">
            <motion.h1
              variants={nameContainerVariants}
              initial="hidden"
              animate="visible"
              className="text-white text-4xl sm:text-6xl md:text-7xl font-black font-display tracking-tight leading-none uppercase flex flex-col items-center lg:items-start"
            >
              {/* Row 1: M.S. ANIKETH */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-x-[0.16em]">
                {nameChars.slice(0, 12).map((char, index) => (
                  <motion.span
                    key={index}
                    variants={letterVariants}
                    className={char === " " ? "w-[0.25em]" : "bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent inline-block hover:text-cyan-400 hover:text-glow-cyan transition duration-300"}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
              
              {/* Row 2: BHAT */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-x-[0.16em] mt-1">
                {nameChars.slice(12).map((char, index) => (
                  <motion.span
                    key={index + 12}
                    variants={letterVariants}
                    className={char === " " ? "w-[0.25em]" : "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent inline-block hover:text-cyan-400 hover:text-glow-cyan transition duration-300 text-glow-cyan"}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </motion.h1>
          </div>

          {/* Role switcher */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="h-16 overflow-hidden relative flex items-center justify-center lg:justify-start mt-6"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ y: 35, opacity: 0, scale: 0.95 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: -35, opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="text-cyan-400 text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-wide font-display text-glow-cyan bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
              >
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* Limited Description Width (max-w-md constraints width to 3 lines on desktop) */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-slate-400 text-sm sm:text-base md:text-lg max-w-md mt-4 leading-relaxed font-sans"
          >
            Crafting state-of-the-art software systems, robust full-stack architectures, and immersive interactive games. Specialized in engineering high-performance Java applications and AI-driven client solutions.
          </motion.p>

          {/* Magnetic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
            className="mt-10 flex flex-col sm:flex-row gap-5 items-center justify-center lg:justify-start w-full sm:w-auto"
          >
            <MagneticButton
              onClick={() => handleScrollToSection("projects")}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-xl text-white font-black text-xs uppercase tracking-widest shadow-[0_8px_30px_rgba(6,182,212,0.3)] hover:shadow-[0_8px_35px_rgba(6,182,212,0.65)] hover:scale-103 transition duration-300 relative overflow-hidden group"
            >
              <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative flex items-center justify-center gap-2">
                <span>View Projects</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </MagneticButton>

            <MagneticButton
              onClick={() => handleScrollToSection("contact")}
              className="w-full sm:w-auto px-8 py-4 border border-white/10 hover:border-cyan-500/40 bg-white/[0.01] hover:bg-white/[0.04] text-slate-100 rounded-xl font-black text-xs uppercase tracking-widest transition duration-300 flex items-center justify-center gap-2 group shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] hover:shadow-[0_0_15px_rgba(6,182,212,0.1)]"
            >
              <span>Download Resume</span>
              <Download size={14} className="group-hover:translate-y-0.5 transition-transform" />
            </MagneticButton>
          </motion.div>

          {/* Social Links Row (Aligned with buttons) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-10 flex justify-center lg:justify-start items-center gap-5"
          >
            {[
              { icon: FaGithub, link: "https://github.com/AnikethBhat", label: "GitHub" },
              { icon: FaLinkedin, link: "https://linkedin.com", label: "LinkedIn" },
              { icon: FaTwitter, link: "https://twitter.com", label: "Twitter" },
              { icon: Terminal, link: "#", label: "Registry" }
            ].map((social, index) => {
              const IconComponent = social.icon;
              return (
                <motion.a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.12, y: -2 }}
                  className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 relative group shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
                >
                  <div className="absolute inset-0 rounded-full border border-transparent group-hover:border-cyan-500/30 scale-100 group-hover:scale-110 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  <IconComponent size={16} />
                </motion.a>
              );
            })}
          </motion.div>

        </div>

      </div>

      {/* MOBILE ONLY LAYOUT - Responsive grids of the 5 cards underneath profile centerpiece */}
      <div className="lg:hidden w-full max-w-2xl mx-auto mt-16 px-4 z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Card 1: Java */}
        <div className="glass-cyber-card border-cyan-500/20 p-4 rounded-xl flex items-center gap-3">
          <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/25 rounded-xl text-cyan-400">
            <Code2 size={18} />
          </div>
          <div>
            <h4 className="text-xs font-bold font-display text-white">Java Specialist</h4>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">THREAD: ACTIVE [4]</p>
          </div>
        </div>

        {/* Card 2: AI */}
        <div className="glass-cyber-card border-purple-500/20 p-4 rounded-xl flex items-center gap-3">
          <div className="p-2.5 bg-purple-500/10 border border-purple-500/25 rounded-xl text-purple-400">
            <Cpu size={18} />
          </div>
          <div>
            <h4 className="text-xs font-bold font-display text-white">AI Builder</h4>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">MODEL: ONLINE // L: 0.01</p>
          </div>
        </div>

        {/* Card 3: Game Forge */}
        <div className="glass-cyber-card border-cyan-500/20 p-4 rounded-xl flex items-center gap-3">
          <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/25 rounded-xl text-cyan-400">
            <Gamepad2 size={18} />
          </div>
          <div>
            <h4 className="text-xs font-bold font-display text-white">Game Forge</h4>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5 flex items-center gap-1.5">
              UPLINK: <LiveStatsCounter />
            </p>
          </div>
        </div>

        {/* Card 4: Full Stack */}
        <div className="glass-cyber-card border-blue-500/20 p-4 rounded-xl flex items-center gap-3">
          <div className="p-2.5 bg-blue-500/10 border border-blue-500/25 rounded-xl text-blue-400">
            <Layers size={18} />
          </div>
          <div>
            <h4 className="text-xs font-bold font-display text-white">Full Stack Dev</h4>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">React + Java + SQL</p>
          </div>
        </div>

        {/* Card 5: Problem Solver */}
        <div className="glass-cyber-card border-purple-500/20 p-4 rounded-xl flex items-center gap-3 md:col-span-2">
          <div className="p-2.5 bg-purple-500/10 border border-purple-500/25 rounded-xl text-purple-400">
            <Trophy size={18} />
          </div>
          <div>
            <h4 className="text-xs font-bold font-display text-white">Problem Solver</h4>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">LEETCODE: ELITE // 500+ H</p>
          </div>
        </div>

      </div>

      {/* Bottom Scrolling Helper */}
      <div 
        onClick={() => handleScrollToSection("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer select-none hidden md:flex"
      >
        <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 group-hover:text-cyan-400 transition-colors">
          Compile Modules
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowRight size={12} className="text-slate-500 rotate-90" />
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;