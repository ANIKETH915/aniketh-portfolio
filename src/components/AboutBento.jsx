import { motion } from "framer-motion";
import CountUp from "react-countup";
import { Terminal, Award, Compass, Heart, Brain, ChevronRight } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const CountUpComponent = typeof CountUp === "object" && CountUp.default ? CountUp.default : CountUp;

const AboutBento = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const [activeTab, setActiveTab] = useState("java");

  const bentoVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const domainDetails = {
    java: {
      title: "Java & Desktop Architecture",
      desc: "Architecting robust desktop systems and local toolkits. Proficient in crafting responsive Swing structures, multi-threading processes, database synchronization via MySQL, and object-oriented algorithms.",
      highlight: "Projects: Game Forge, Student Management System"
    },
    web: {
      title: "Full Stack Web Portals",
      desc: "Structuring clean, animated client interfaces and server routing. Skilled in React, dynamic state hook structures, custom Tailwind styling systems, RESTful API hooks, and MERN application bundles.",
      highlight: "Projects: Developer Portfolio, MERN stacks"
    },
    games: {
      title: "Interactive Game Engineering",
      desc: "Developing lightweight game loops, collision detections, sprite mapping, and game states. Combined user authentication gates with high-score tracking networks.",
      highlight: "Projects: Snake, Flappy Bird, Car Racer, Hangman"
    },
    ai: {
      title: "AI Integration & Workflows",
      desc: "Harnessing LLM endpoints, AI-assisted development tools, custom prompts, and automated workflows to write modular systems and increase development velocity.",
      highlight: "Skills: Prompt engineering, API integration, Agentic tools"
    }
  };

  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto relative select-none">
      
      {/* Background glowing bubbles */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-purple-500/5 blur-[120px] rounded-full -z-10 animate-pulse-slow" />

      {/* Section Header */}
      <div className="mb-16 text-left">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-2"
        >
          01 // Profiler
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white text-4xl md:text-5xl font-black font-display tracking-tight uppercase"
        >
          About & Focus Areas
        </motion.h2>
        <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-purple-500 mt-4 rounded-full" />
      </div>

      {/* Bento Grid layout */}
      <div 
        ref={containerRef}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* CARD 1: BIO (2 Columns wide) */}
        <motion.div
          variants={bentoVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.1 }}
          className="md:col-span-2 glass-card rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between border border-white/5"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-[50px] rounded-full pointer-events-none" />
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Brain className="text-cyan-400 w-6 h-6" />
              <h3 className="text-white text-lg font-bold font-mono uppercase tracking-wider">Aniketh Bhat // System Profile</h3>
            </div>
            
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              I am a passionate software developer specializing in building optimized desktop solutions, games, and modern full-stack web applications. 
            </p>
            <p className="text-slate-400 text-base leading-relaxed">
              My engineering approach focuses on bridges between classic backend logic and fluid frontend graphics. I am deeply interested in problem solving, data structures, and incorporating artificial intelligence tools to optimize developer velocity and software robustness.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8 border-t border-white/5 pt-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <Compass className="text-cyan-400 w-4 h-4" />
              <span>Based in India</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="text-purple-400 w-4 h-4" />
              <span>Code, Design & Tech Gaming</span>
            </div>
          </div>
        </motion.div>

        {/* CARD 2: STATS (1 Column wide) */}
        <motion.div
          variants={bentoVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden border border-white/5"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 blur-[40px] rounded-full pointer-events-none" />
          
          <div className="flex items-center gap-3 mb-4">
            <Terminal className="text-purple-400 w-5 h-5" />
            <h3 className="text-white text-base font-bold font-mono uppercase tracking-wider">System Metrics</h3>
          </div>

          <div className="grid grid-cols-2 gap-6 my-auto">
            <div className="text-left">
              <div className="text-3xl md:text-4xl font-extrabold text-cyan-400 font-display">
                {isInView ? <CountUpComponent end={8} duration={2.5} suffix="+" /> : "0+"}
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-wider">Core Projects</p>
            </div>
            <div className="text-left">
              <div className="text-3xl md:text-4xl font-extrabold text-purple-400 font-display">
                {isInView ? <CountUpComponent end={13} duration={2.5} suffix="+" /> : "0+"}
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-wider">Tech Stack</p>
            </div>
            <div className="text-left">
              <div className="text-3xl md:text-4xl font-extrabold text-emerald-400 font-display">
                {isInView ? <CountUpComponent end={550} duration={2} suffix="+" /> : "0+"}
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-wider">Git Commits</p>
            </div>
            <div className="text-left">
              <div className="text-3xl md:text-4xl font-extrabold text-yellow-400 font-display">
                {isInView ? <CountUpComponent end={280} duration={2.2} suffix="+" /> : "0+"}
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-wider">Coffee Cups</p>
            </div>
          </div>

          <div className="text-slate-500 text-[10px] font-mono border-t border-white/5 pt-4 text-center">
            ACTIVE SYSTEM UPTIME: 100%
          </div>
        </motion.div>

        {/* CARD 3: WIREFRAME RADAR VISUALIZER (1 Column wide) */}
        <motion.div
          variants={bentoVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-3xl p-8 flex flex-col justify-between items-center relative overflow-hidden border border-white/5"
        >
          <div className="flex items-center gap-3 w-full mb-4">
            <Award className="text-yellow-400 w-5 h-5" />
            <h3 className="text-white text-base font-bold font-mono uppercase tracking-wider">Diagnostics</h3>
          </div>

          {/* Interactive SVG Radar scanner */}
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Radial boundaries */}
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(6,182,212,0.1)" strokeWidth="1" />
              <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(168,85,247,0.15)" strokeWidth="1" />
              <circle cx="50" cy="50" r="15" fill="none" stroke="rgba(6,182,212,0.2)" strokeWidth="1" />
              
              {/* Axes lines */}
              <line x1="50" y1="5" x2="50" y2="95" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
              <line x1="5" y1="50" x2="95" y2="50" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />

              {/* Sweep glow */}
              <motion.line 
                x1="50" y1="50" x2="50" y2="5" 
                stroke="url(#radarGradient)" strokeWidth="2"
                animate={{ rotate: 360 }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                style={{ originX: "50px", originY: "50px" }}
              />

              <defs>
                <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00f2fe" />
                  <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
            
            {/* Blinking central node */}
            <div className="absolute w-3 h-3 bg-cyan-400 rounded-full border border-slate-950 shadow-[0_0_8px_#00f2fe] animate-pulse" />
          </div>

          <div className="text-center mt-4 text-[10px] font-mono text-cyan-300 tracking-wider">
            GRID RADAR // ACTIVE SCAN
          </div>
        </motion.div>

        {/* CARD 4: STACK DOMAINS (2 Columns wide) */}
        <motion.div
          variants={bentoVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.4 }}
          className="md:col-span-2 glass-card rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between border border-white/5"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[50px] rounded-full pointer-events-none" />
          
          <div>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <Compass className="text-emerald-400 w-6 h-6" />
                <h3 className="text-white text-lg font-bold font-mono uppercase tracking-wider">Domain Focus</h3>
              </div>

              {/* Navigation Tabs */}
              <div className="flex gap-1 bg-slate-950/70 p-1 border border-white/5 rounded-full overflow-x-auto">
                {Object.keys(domainDetails).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                      activeTab === tab
                        ? "bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab descriptions */}
            <div className="min-h-36 flex flex-col justify-between">
              <div>
                <h4 className="text-white text-xl font-bold font-display mb-2">
                  {domainDetails[activeTab].title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {domainDetails[activeTab].desc}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs sm:text-sm text-emerald-400 font-mono">
                <ChevronRight size={14} className="flex-shrink-0" />
                <span>{domainDetails[activeTab].highlight}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutBento;
