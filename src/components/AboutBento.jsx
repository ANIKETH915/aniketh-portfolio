import { motion } from "framer-motion";
import { Compass, Heart, Brain } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AboutBento = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const bentoVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="about" className="scroll-mt-28 py-24 px-6 max-w-7xl mx-auto relative select-none">
      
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
        className="grid grid-cols-1 lg:grid-cols-10 gap-6 lg:gap-8"
      >
        {/* CARD 1: BIO (7 Columns wide - Left Column Row 1) */}
        <motion.div
          variants={bentoVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.1 }}
          className="lg:col-span-7 glass-card rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between border border-white/5"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-[50px] rounded-full pointer-events-none" />
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Brain className="text-cyan-400 w-6 h-6" />
              <h3 className="text-white text-lg font-bold font-mono uppercase tracking-wider">ANIKETH M SHRINGESHWAR // SYSTEM PROFILE</h3>
            </div>
            
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Software Developer focused on creating reliable applications, modern web platforms, and data-driven solutions.
            </p>
            <p className="text-slate-400 text-base leading-relaxed mb-6">
              From developing desktop applications and interactive games to building full-stack web projects, I enjoy exploring different areas of software engineering and continuously improving my technical expertise. My work emphasizes clean architecture, scalability, and user-centered design.
            </p>
            <p className="text-slate-400 text-base leading-relaxed">
              Currently exploring Data Analytics to bridge software development with meaningful insights, enabling smarter and more impactful solutions. Driven by curiosity, continuous learning, and the goal of building technology that solves real-world problems.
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

        {/* RIGHT COLUMN: CORE STRENGTHS (3 Columns wide - Right Column Row 1) */}
        <motion.div
          variants={bentoVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 flex flex-col gap-4"
        >
          {[
            {
              title: "Java Development",
              desc: "Building desktop applications, backend systems, and scalable software solutions.",
              icon: "◉",
              color: "border-cyan-500/10 hover:border-cyan-500/35 hover:shadow-[0_0_15px_rgba(6,182,212,0.08)] text-cyan-400"
            },
            {
              title: "Full Stack Web Development",
              desc: "Creating responsive web applications with modern frontend and backend technologies.",
              icon: "◉",
              color: "border-purple-500/10 hover:border-purple-500/35 hover:shadow-[0_0_15px_rgba(168,85,247,0.08)] text-purple-400"
            },
            {
              title: "Problem Solving",
              desc: "Strong focus on logical thinking, debugging, optimization, and clean architecture.",
              icon: "◉",
              color: "border-emerald-500/10 hover:border-emerald-500/35 hover:shadow-[0_0_15px_rgba(16,185,129,0.08)] text-emerald-400"
            },
            {
              title: "Data Analytics",
              desc: "Currently learning data analysis, visualization, SQL querying, and insight generation.",
              icon: "◉",
              color: "border-yellow-500/10 hover:border-yellow-500/35 hover:shadow-[0_0_15px_rgba(234,179,8,0.08)] text-yellow-400"
            }
          ].map((strength, index) => (
            <div 
              key={index}
              className={`glass-card p-4 rounded-2xl border transition-all duration-300 flex flex-col gap-1 bg-white/[0.01] hover:scale-[1.02] ${strength.color}`}
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs">{strength.icon}</span>
                <h4 className="text-white text-xs sm:text-sm font-bold font-display">{strength.title}</h4>
              </div>
              <p className="text-slate-400 text-[10px] sm:text-[11px] leading-relaxed pl-4">
                {strength.desc}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutBento;
