import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Compass,
  Brain,
  Code2,
  Layers,
  Lightbulb,
  BarChart3,
  Sparkles,
  MapPin,
} from "lucide-react";

const STRENGTHS = [
  {
    title: "Java Development",
    desc: "Desktop apps, backend systems, and scalable software solutions.",
    icon: Code2,
    accent: "#00D4FF",
    glow: "rgba(0,212,255,0.15)",
  },
  {
    title: "Full Stack Web",
    desc: "Responsive products with modern frontend and backend stacks.",
    icon: Layers,
    accent: "#7B61FF",
    glow: "rgba(123,97,255,0.15)",
  },
  {
    title: "Problem Solving",
    desc: "Debugging, optimization, and clean architecture under pressure.",
    icon: Lightbulb,
    accent: "#34d399",
    glow: "rgba(52,211,153,0.12)",
  },
  {
    title: "Data & AI",
    desc: "SQL, ML pipelines, and insight-driven product decisions.",
    icon: BarChart3,
    accent: "#fbbf24",
    glow: "rgba(251,191,36,0.12)",
  },
];

const FOCUS_TAGS = [
  "Full Stack",
  "AI & ML",
  "Java",
  "Data Analytics",
  "Clean Architecture",
];

const AboutBento = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      className="scroll-mt-28 section-y px-6 max-w-7xl mx-auto relative overflow-x-hidden"
    >
      <div className="absolute top-[20%] -left-20 w-96 h-96 bg-[#7B61FF]/[0.06] blur-[140px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-[10%] right-0 w-80 h-80 bg-[#00D4FF]/[0.05] blur-[120px] rounded-full -z-10 pointer-events-none" />

      <div className="mb-8 sm:mb-10 text-left">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          01 // About
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="section-title"
        >
          Engineer. Builder. Learner.
        </motion.h2>
        <div className="section-divider" />
        <p className="section-subtitle">
          A concise look at who I am, how I work, and the domains I care about most.
        </p>
      </div>

      <div
        ref={containerRef}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch"
      >
        {/* Profile narrative */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 group relative overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#111827]/50 backdrop-blur-xl p-7 sm:p-9 flex flex-col transition-all duration-500 hover:-translate-y-1 hover:border-[#00D4FF]/25"
          style={{
            boxShadow:
              "0 24px 64px -24px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          <div
            className="absolute left-0 top-8 bottom-8 w-[3px] rounded-r-full"
            style={{
              background: "linear-gradient(180deg, #00D4FF, #7B61FF)",
              boxShadow: "0 0 16px rgba(0,212,255,0.35)",
            }}
          />
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#00D4FF]/[0.07] blur-[70px] pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-70" />

          <div className="pl-3 sm:pl-4 flex flex-col flex-1">
            <div className="flex flex-wrap items-center gap-3.5 mb-7">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#00D4FF]/25 bg-[#00D4FF]/10"
                style={{ boxShadow: "0 0 24px rgba(0,212,255,0.12)" }}
              >
                <Brain className="w-5 h-5 text-[#00D4FF]" strokeWidth={2} />
              </div>
              <div>
                <h3 className="text-white text-lg sm:text-xl font-semibold tracking-tight font-display">
                  Aniketh M Shringeshwar
                </h3>
                <p className="text-[13px] text-slate-400 mt-0.5">
                  AI & Data Science Engineer · Full Stack Developer
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-cyan-100/90">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00D4FF] opacity-50" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                </span>
                Open to Work
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 text-[11px] text-slate-400">
                <MapPin size={11} className="text-[#00D4FF]" />
                India
              </span>
            </div>

            <p className="text-slate-300/95 text-[15px] sm:text-base leading-[1.9] mb-5">
              I build{" "}
              <span className="text-white/90 font-medium">reliable software</span>
              —from{" "}
              <span className="text-[#00D4FF]">full-stack web platforms</span> to{" "}
              <span className="text-[#00D4FF]">intelligent systems</span>—with a
              focus on{" "}
              <span className="text-white/90 font-medium">performance</span>,{" "}
              <span className="text-white/90 font-medium">clean architecture</span>
              , and experiences people actually enjoy using.
            </p>
            <p className="text-slate-400 text-[14.5px] sm:text-[15px] leading-[1.9] mb-8">
              My path spans{" "}
              <span className="text-white/90">Java systems</span>,{" "}
              <span className="text-white/90">MERN products</span>, and{" "}
              <span className="text-[#00D4FF]">machine learning workflows</span>. I
              care about shipping things that solve real problems, then refining
              them with data and thoughtful engineering.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {FOCUS_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-400 tracking-wide transition-colors duration-300 hover:border-[#00D4FF]/25 hover:text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.07] pt-6 text-[13px] text-slate-400">
              <span className="inline-flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-[#00D4FF]" />
                Building for the real world
              </span>
              <span className="inline-flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#7B61FF]" />
                Always learning in public
              </span>
            </div>
          </div>
        </motion.div>

        {/* Focus areas */}
        <div className="lg:col-span-5 flex flex-col gap-3.5 sm:gap-4">
          {STRENGTHS.map((strength, index) => {
            const Icon = strength.icon;
            return (
              <motion.div
                key={strength.title}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.12 + index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group/strength relative overflow-hidden rounded-[20px] border border-white/[0.09] bg-[#111827]/45 backdrop-blur-xl p-4 sm:p-5 flex gap-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.16]"
                style={{
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 12px 40px -16px ${strength.glow}, inset 0 1px 0 rgba(255,255,255,0.06)`;
                  e.currentTarget.style.borderColor = `${strength.accent}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow =
                    "inset 0 1px 0 rgba(255,255,255,0.04)";
                  e.currentTarget.style.borderColor = "";
                }}
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover/strength:scale-105"
                  style={{
                    borderColor: `${strength.accent}33`,
                    background: `${strength.accent}14`,
                    color: strength.accent,
                  }}
                >
                  <Icon className="w-4 h-4" strokeWidth={2.2} />
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <h4 className="text-white text-sm font-semibold font-display tracking-tight mb-1">
                    {strength.title}
                  </h4>
                  <p className="text-slate-400 text-[12.5px] leading-relaxed">
                    {strength.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutBento;
