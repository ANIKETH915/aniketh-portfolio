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
  ExternalLink,
  Database,
  BarChart2,
  Mail
} from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import profileImg from "../assets/aniketh_profile.png";

const ROLES = [
  "Full Stack Web Developer",
  "Java Developer",
  "Data Analytics",
  "Problem Solver"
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

const ORBITAL_PARTICLES = [
  { id: 1, size: 3, color: "bg-cyan-400 shadow-[0_0_8px_#00f2fe]", radiusPercentage: 54, speed: 22, delay: -3, clockwise: true, initialAngle: 45 },
  { id: 2, size: 2, color: "bg-purple-400 shadow-[0_0_8px_#a855f7]", radiusPercentage: 59, speed: 32, delay: -8, clockwise: false, initialAngle: 120 },
  { id: 3, size: 3.5, color: "bg-blue-400 shadow-[0_0_8px_#3b82f6]", radiusPercentage: 56, speed: 28, delay: -12, clockwise: true, initialAngle: 210 },
  { id: 4, size: 2, color: "bg-cyan-300 shadow-[0_0_6px_#00f2fe]", radiusPercentage: 64, speed: 40, delay: -18, clockwise: false, initialAngle: 300 },
  { id: 5, size: 3, color: "bg-purple-300 shadow-[0_0_8px_#a855f7]", radiusPercentage: 53, speed: 26, delay: -5, clockwise: true, initialAngle: 15 },
  { id: 6, size: 2, color: "bg-cyan-400 shadow-[0_0_6px_#00f2fe]", radiusPercentage: 57, speed: 36, delay: -15, clockwise: false, initialAngle: 165 },
  { id: 7, size: 3, color: "bg-blue-400 shadow-[0_0_8px_#3b82f6]", radiusPercentage: 62, speed: 30, delay: -22, clockwise: true, initialAngle: 255 },
  { id: 8, size: 2, color: "bg-purple-400 shadow-[0_0_6px_#a855f7]", radiusPercentage: 55, speed: 34, delay: -10, clockwise: false, initialAngle: 340 },
  { id: 9, size: 3, color: "bg-cyan-400 shadow-[0_0_8px_#00f2fe]", radiusPercentage: 65, speed: 45, delay: -2, clockwise: true, initialAngle: 85 },
  { id: 10, size: 2, color: "bg-purple-300 shadow-[0_0_6px_#a855f7]", radiusPercentage: 58, speed: 25, delay: -29, clockwise: false, initialAngle: 180 },
  { id: 11, size: 3.5, color: "bg-cyan-300 shadow-[0_0_10px_#00f2fe]", radiusPercentage: 63, speed: 38, delay: -7, clockwise: true, initialAngle: 280 },
  { id: 12, size: 2, color: "bg-blue-300 shadow-[0_0_6px_#3b82f6]", radiusPercentage: 57, speed: 29, delay: -14, clockwise: false, initialAngle: 110 }
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [systemTime, setSystemTime] = useState("");
  const containerRef = useRef(null);

  // Split name for staggered letter-reveal animation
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
      className="relative min-h-screen flex items-center justify-center pt-20 pb-8 lg:pt-24 lg:pb-12 px-6 lg:px-12 select-none overflow-hidden"
      style={{
        "--mouse-x": `${mousePos.x}px`,
        "--mouse-y": `${mousePos.y}px`
      }}
    >
      {/* 2-Column Grid Layout: lg:gap-24 creates premium breathing room */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center z-10">
        
        {/* LEFT SIDE - Hologram Centerpiece & Orbiting Cards */}
        <div className="col-span-1 lg:col-span-6 flex flex-col items-center justify-center relative min-h-[460px] lg:min-h-[500px] order-first">
          
          {/* Volumetric glow backdrop: Layer 1 - Broad ambient glow */}
          <div 
            className="absolute w-[140%] h-[140%] rounded-full opacity-40 pointer-events-none transition-transform duration-300 z-0 blur-[60px]"
            style={{
              background: "radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, rgba(0, 242, 254, 0.1) 50%, transparent 70%)",
              transform: "translate(calc(var(--mouse-x) * -0.4px), calc(var(--mouse-y) * -0.4px))"
            }}
          />
          {/* Volumetric glow backdrop: Layer 2 - Intense soft light bloom / depth fog effect */}
          <div 
            className="absolute w-[110%] h-[110%] rounded-full opacity-50 pointer-events-none transition-transform duration-300 z-0 blur-[40px]"
            style={{
              background: "radial-gradient(circle, rgba(0, 242, 254, 0.25) 0%, rgba(168, 85, 247, 0.1) 40%, transparent 60%)",
              transform: "translate(calc(var(--mouse-x) * -0.6px), calc(var(--mouse-y) * -0.6px))"
            }}
          />

          {/* Centerpiece assembly (prominent size w-56 h-56 md:w-64 md:h-64) */}
          <div className="relative w-56 h-56 md:w-64 md:h-64 flex items-center justify-center z-10">
            
            {/* Concentric HUD Rings */}
            <div className="absolute inset-[-45px] pointer-events-none flex items-center justify-center perspective-[1200px] transform-style-3d">
              {/* Strongest Glow Ring */}
              <div 
                className="absolute border border-cyan-400/10 rounded-full w-[122%] h-[122%] animate-spin-counterclockwise transform transition-transform duration-300 shadow-[0_0_20px_rgba(0,242,254,0.08)]"
                style={{ transform: "rotateX(55deg) rotateY(-16deg) translate(calc(var(--mouse-x) * -0.2px), calc(var(--mouse-y) * -0.2px))" }}
              />
              
              {/* Data sweeps */}
              <div className="absolute w-[125%] h-[125%] rounded-full border border-cyan-500/5 pointer-events-none">
                <div className="w-full h-full rounded-full bg-gradient-to-tr from-cyan-500/5 to-transparent animate-spin-clockwise opacity-30" />
              </div>
            </div>

            {/* Subtle floating particles (energy field) around the portrait */}
            {ORBITAL_PARTICLES.map((p) => {
              const duration = p.speed;
              const angleStart = p.initialAngle;
              const angleEnd = p.clockwise ? angleStart + 360 : angleStart - 360;
              
              return (
                <motion.div
                  key={p.id}
                  className="absolute inset-0 pointer-events-none z-20"
                  animate={{ rotate: [angleStart, angleEnd] }}
                  transition={{
                    duration: duration,
                    repeat: Infinity,
                    ease: "linear",
                    delay: p.delay
                  }}
                >
                  <motion.div 
                    className={`absolute rounded-full ${p.color} opacity-90`}
                    animate={{
                      y: [0, -3, 1, -2, 0],
                      x: [0, 1.5, -1.5, 1, 0]
                    }}
                    transition={{
                      duration: 4 + (p.id % 3) * 1.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    style={{
                      width: `${p.size}px`,
                      height: `${p.size}px`,
                      left: "50%",
                      top: `${50 - p.radiusPercentage}%`,
                      transform: "translate(-50%, -50%)"
                    }}
                  />
                </motion.div>
              );
            })}

            {/* Profile Avatar Shell */}
            <div 
              className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 shadow-[0_0_40px_rgba(6,182,212,0.35)] overflow-hidden z-10 group transition-transform duration-300"
              style={{
                transform: "translate(calc(var(--mouse-x) * -0.12px), calc(var(--mouse-y) * -0.12px))"
              }}
            >
              <div className="w-full h-full rounded-full bg-[#020208] overflow-hidden relative">
                <img 
                  src={profileImg} 
                  alt="ANIKETH M SHRINGESHWAR Profile" 
                  className="w-full h-full object-cover scale-[1.03]" 
                />
                
                {/* Subtle cinematic rim light around shoulders and ambient glow */}
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_bottom,rgba(0,242,254,0.25)_0%,transparent_60%)] pointer-events-none z-20 opacity-75" />
                <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(0,242,254,0.4),inset_0_0_10px_rgba(168,85,247,0.35)] pointer-events-none z-20" />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#020208]/85 via-[#020208]/10 to-transparent pointer-events-none z-10" />
              </div>
            </div>
            
          </div>

          {/* 5 Mini Futuristic Dashboard Cards (Integrated layout closer to core) */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none z-20">
            
            {/* Card 1: Java (Top Left Orbit) */}
            <div 
              className="absolute top-[6%] left-[-14%] pointer-events-auto transition-transform duration-300"
              style={{
                transform: "translate(calc(var(--mouse-x) * 0.22px), calc(var(--mouse-y) * 0.22px))"
              }}
            >
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="glass-cyber-card border-white/5 hover:border-cyan-500/20 p-3 rounded-xl flex flex-col shadow-2xl w-46 group cursor-pointer hover:scale-102 hover:bg-slate-950/20 opacity-75 hover:opacity-100 transition-all duration-300"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-cyan-500/5 border border-cyan-500/10 rounded-lg text-cyan-400 group-hover:bg-cyan-500/10 transition-colors">
                    <Code2 className="w-4 h-4 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold font-display text-white tracking-wide">Java Specialist</h4>
                    <span className="text-[7px] text-emerald-400 font-mono">THREAD: ACTIVE [4]</span>
                  </div>
                </div>
                <svg className="w-full h-6 mt-2 text-cyan-400/40" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <motion.path
                    d="M0,15 Q15,5 30,15 T60,15 T90,15 L100,15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="6 4"
                    animate={{ strokeDashoffset: [0, -20] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  />
                </svg>
              </motion.div>
            </div>

            {/* Card 2: Data Analytics (Top Right Orbit) */}
            <div 
              className="absolute top-[3%] right-[-10%] pointer-events-auto transition-transform duration-300"
              style={{
                transform: "translate(calc(var(--mouse-x) * -0.15px), calc(var(--mouse-y) * -0.15px))"
              }}
            >
              <motion.div 
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="glass-cyber-card border-white/5 hover:border-purple-500/20 p-3 rounded-xl flex flex-col shadow-2xl w-44 group cursor-pointer hover:scale-102 hover:bg-slate-950/20 opacity-75 hover:opacity-100 transition-all duration-300"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-purple-500/5 border border-purple-500/10 rounded-lg text-purple-400 group-hover:bg-purple-500/10 transition-colors">
                    <BarChart2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold font-display text-white tracking-wide">Data Analytics</h4>
                    <span className="text-[7px] text-purple-400 font-mono">LEARNING: ACTIVE // STATS: OK</span>
                  </div>
                </div>
                <svg className="w-full h-6 mt-2 text-purple-400/30" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <path d="M5,25 L25,18 L45,22 L65,10 L85,14 L95,4" fill="none" stroke="currentColor" strokeWidth="1" />
                  <circle cx="95" cy="4" r="1.5" fill="currentColor" />
                  <circle cx="65" cy="10" r="1.5" fill="currentColor" />
                </svg>
              </motion.div>
            </div>

            {/* Card 3: SQL & Databases (Middle Left Orbit) */}
            <div 
              className="absolute bottom-[35%] left-[-18%] pointer-events-auto transition-transform duration-300"
              style={{
                transform: "translate(calc(var(--mouse-x) * 0.28px), calc(var(--mouse-y) * 0.28px))"
              }}
            >
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="glass-cyber-card border-white/5 hover:border-cyan-500/20 p-3 rounded-xl flex flex-col shadow-2xl w-46 group cursor-pointer hover:scale-102 hover:bg-slate-950/20 opacity-75 hover:opacity-100 transition-all duration-300"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-cyan-500/5 border border-cyan-500/10 rounded-lg text-cyan-400 group-hover:bg-cyan-500/10 transition-colors">
                    <Database className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold font-display text-white tracking-wide">SQL & Databases</h4>
                    <span className="text-[7px] text-cyan-400 font-mono">DB: MYSQL // STATUS: ONLINE</span>
                  </div>
                </div>
                <svg className="w-full h-6 mt-2 text-cyan-400/30" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <path d="M20,8 Q20,5 35,5 T50,8 L50,14 Q50,17 35,17 T20,14 Z" fill="none" stroke="currentColor" strokeWidth="0.8" />
                  <path d="M20,14 L20,20 Q20,23 35,23 T50,20 L50,14" fill="none" stroke="currentColor" strokeWidth="0.8" />
                  <path d="M55,14 Q55,11 70,11 T85,14 L85,20 Q85,23 70,23 T55,20 Z" fill="none" stroke="currentColor" strokeWidth="0.8" />
                  <path d="M55,20 L55,26 Q55,29 70,29 T85,26 L85,20" fill="none" stroke="currentColor" strokeWidth="0.8" />
                </svg>
              </motion.div>
            </div>

            {/* Card 4: Full Stack Developer (Middle Right Orbit) */}
            <div 
              className="absolute bottom-[28%] right-[-16%] pointer-events-auto transition-transform duration-300"
              style={{
                transform: "translate(calc(var(--mouse-x) * -0.2px), calc(var(--mouse-y) * -0.2px))"
              }}
            >
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                className="glass-cyber-card border-white/5 hover:border-blue-500/20 p-3 rounded-xl flex flex-col shadow-2xl w-46 group cursor-pointer hover:scale-102 hover:bg-slate-950/20 opacity-75 hover:opacity-100 transition-all duration-300"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-blue-500/5 border border-blue-500/10 rounded-lg text-blue-400 group-hover:bg-blue-500/10 transition-colors">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold font-display text-white tracking-wide">Full Stack Dev</h4>
                    <span className="text-[7px] text-blue-400 font-mono">DB: SQL // API: OK</span>
                  </div>
                </div>
                <svg className="w-full h-6 mt-2 text-blue-400/40" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <rect x="15" y="4" width="70" height="4" rx="1" fill="currentColor" />
                  <rect x="22" y="12" width="56" height="4" rx="1" fill="currentColor" opacity="0.6" />
                  <rect x="29" y="20" width="42" height="4" rx="1" fill="currentColor" opacity="0.3" />
                </svg>
              </motion.div>
            </div>

            {/* Card 5: Problem Solver (Bottom Orbit Center) */}
            <div 
              className="absolute bottom-[-13%] left-[16%] pointer-events-auto transition-transform duration-300"
              style={{
                transform: "translate(calc(var(--mouse-x) * 0.15px), calc(var(--mouse-y) * 0.15px))"
              }}
            >
              <motion.div 
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
                className="glass-cyber-card border-white/5 hover:border-purple-500/20 p-3 rounded-xl flex flex-col shadow-2xl w-46 group cursor-pointer hover:scale-102 hover:bg-slate-950/20 opacity-75 hover:opacity-100 transition-all duration-300"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-purple-500/5 border border-purple-500/10 rounded-lg text-purple-400 group-hover:bg-purple-500/10 transition-colors">
                    <Trophy className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold font-display text-white tracking-wide">Problem Solver</h4>
                    <span className="text-[7px] text-purple-400 font-mono">LEETCODE: 500+ H</span>
                  </div>
                </div>
                <svg className="w-full h-6 mt-2 text-purple-400/35" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <path d="M5,25 L25,21 L50,14 L75,8 L95,2" fill="none" stroke="currentColor" strokeWidth="1" />
                  <circle cx="95" cy="2" r="2" fill="currentColor" className="animate-ping" />
                  <circle cx="95" cy="2" r="2" fill="currentColor" />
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
            className="flex items-center justify-center lg:justify-start gap-2 text-cyan-400 font-mono text-xs uppercase tracking-[0.25em] mb-2"
          >
            <Sparkles size={12} className="animate-spin-slow text-cyan-400" />
            <span>SOFTWARE DEVELOPER</span>
          </motion.div>

          {/* Balanced Name Lines */}
          <div className="max-w-2xl w-full flex flex-col items-center lg:items-start">
            <motion.h1
              variants={nameContainerVariants}
              initial="hidden"
              animate="visible"
              className="text-white text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight leading-none uppercase flex flex-col items-center lg:items-start"
            >
              {/* Row 1: ANIKETH M */}
              <div className="flex flex-nowrap whitespace-nowrap justify-center lg:justify-start gap-x-[0.14em]">
                {nameChars.slice(0, 9).map((char, index) => (
                  <motion.span
                    key={index}
                    variants={letterVariants}
                    className={char === " " ? "w-[0.25em]" : "bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent inline-block hover:text-cyan-400 hover:text-glow-cyan transition duration-300"}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
              
              {/* Row 2: SHRINGESHWAR */}
              <div className="flex flex-nowrap whitespace-nowrap justify-center lg:justify-start gap-x-[0.14em] mt-1">
                {nameChars.slice(10).map((char, index) => (
                  <motion.span
                    key={index + 10}
                    variants={letterVariants}
                    className={char === " " ? "w-[0.25em]" : "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent inline-block hover:text-cyan-400 hover:text-glow-cyan transition duration-300 text-glow-cyan"}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </motion.h1>
          </div>

          {/* Role switcher & Underline block */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="relative flex flex-col items-center lg:items-start w-fit mt-2"
          >
            <div className="h-10 overflow-hidden relative flex items-center justify-center lg:justify-start">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 20, opacity: 0, scale: 0.95 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: -20, opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="text-cyan-400 text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wide font-display text-glow-cyan bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent pb-1"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            
            {/* Subtle animated underline */}
            <div className="w-full h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 relative overflow-hidden rounded-full shadow-[0_0_8px_rgba(6,182,212,0.5)] mt-1">
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent w-1/3"
                animate={{
                  x: ["-100%", "300%"]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </motion.div>

          {/* Limited Description Width (max-w-md constraints width to 3 lines on desktop) */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-slate-400 text-xs sm:text-sm md:text-base max-w-md mt-4 leading-relaxed font-sans"
          >
            Software Developer focused on building modern applications, full-stack web platforms, and data-driven solutions.
            <br /><br />
            Currently expanding expertise in Data Analytics while creating scalable and user-focused software.
          </motion.p>

          {/* Achievement Metrics Row (Placed directly below description) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-3.5 w-full max-w-xl"
          >
            {[
              { val: "8+", label: "Projects Built", color: "text-cyan-400 border-cyan-500/10 hover:border-cyan-500/20 hover:shadow-[0_0_12px_rgba(6,182,212,0.1)]" },
              { val: "13+", label: "Technologies", color: "text-purple-400 border-purple-500/10 hover:border-purple-500/20 hover:shadow-[0_0_12px_rgba(168,85,247,0.1)]" },
              { val: "550+", label: "Git Contributions", color: "text-emerald-400 border-emerald-500/10 hover:border-emerald-500/20 hover:shadow-[0_0_12px_rgba(16,185,129,0.1)]" },
              { val: "15K+", label: "Lines of Code", color: "text-yellow-400 border-yellow-500/10 hover:border-yellow-500/20 hover:shadow-[0_0_12px_rgba(234,179,8,0.1)]" }
            ].map((metric, index) => (
              <div 
                key={index}
                className={`glass-cyber-card p-2 rounded-xl border bg-slate-950/20 hover:scale-102 transition-all duration-300 flex flex-col items-center justify-center text-center ${metric.color}`}
              >
                <span className="text-base sm:text-lg font-black font-mono leading-none">{metric.val}</span>
                <span className="text-[8px] sm:text-[9px] font-mono text-slate-500 mt-1 uppercase tracking-wider">{metric.label}</span>
              </div>
            ))}
          </motion.div>

          {/* Magnetic CTA Buttons (Placed below metrics) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.15 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start w-full sm:w-auto"
          >
            <MagneticButton
              onClick={() => handleScrollToSection("projects")}
              className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-xl text-white font-black text-xs uppercase tracking-widest shadow-[0_6px_20px_rgba(6,182,212,0.25)] hover:shadow-[0_8px_30px_rgba(6,182,212,0.5)] hover:scale-103 transition duration-300 relative overflow-hidden group"
            >
              <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative flex items-center justify-center gap-2">
                <span>View Projects</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </MagneticButton>

            <MagneticButton
              onClick={() => handleScrollToSection("contact")}
              className="w-full sm:w-auto px-6 py-3.5 border border-white/10 hover:border-cyan-500/40 bg-white/[0.01] hover:bg-white/[0.04] text-slate-100 rounded-xl font-black text-xs uppercase tracking-widest transition duration-300 flex items-center justify-center gap-2 group shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] hover:shadow-[0_0_15px_rgba(6,182,212,0.1)]"
            >
              <span>Download Resume</span>
              <Download size={14} className="group-hover:translate-y-0.5 transition-transform" />
            </MagneticButton>
          </motion.div>

          {/* Social Links Row (Placed directly below CTA buttons) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="mt-5 flex justify-center lg:justify-start items-center gap-3.5"
          >
            {[
              { icon: FaGithub, link: "https://github.com/ANIKETH915", label: "GitHub", target: "_blank", rel: "noopener noreferrer" },
              { icon: FaLinkedin, link: "https://www.linkedin.com/in/aniketh-shringeshwar123/", label: "LinkedIn", target: "_blank", rel: "noopener noreferrer" },
              { icon: FaTwitter, link: "https://x.com/Anikethbhat321", label: "Twitter", target: "_blank", rel: "noopener noreferrer" },
              { icon: Mail, link: "mailto:anikethbhat710@gmail.com", label: "Email" }
            ].map((social, index) => {
              const IconComponent = social.icon;
              return (
                <motion.a
                  key={index}
                  href={social.link}
                  target={social.target}
                  rel={social.rel}
                  whileHover={{ scale: 1.12, y: -2 }}
                  className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 relative group shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
                >
                  <div className="absolute inset-0 rounded-full border border-transparent group-hover:border-cyan-500/30 scale-100 group-hover:scale-110 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  <IconComponent size={14} />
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

        {/* Card 2: Data Analytics */}
        <div className="glass-cyber-card border-purple-500/20 p-4 rounded-xl flex items-center gap-3">
          <div className="p-2.5 bg-purple-500/10 border border-purple-500/25 rounded-xl text-purple-400">
            <BarChart2 size={18} />
          </div>
          <div>
            <h4 className="text-xs font-bold font-display text-white">Data Analytics</h4>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">LEARNING: ACTIVE // STATS: OK</p>
          </div>
        </div>

        {/* Card 3: SQL & Databases */}
        <div className="glass-cyber-card border-cyan-500/20 p-4 rounded-xl flex items-center gap-3">
          <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/25 rounded-xl text-cyan-400">
            <Database size={18} />
          </div>
          <div>
            <h4 className="text-xs font-bold font-display text-white">SQL & Databases</h4>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">DB: MYSQL // STATUS: ONLINE</p>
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