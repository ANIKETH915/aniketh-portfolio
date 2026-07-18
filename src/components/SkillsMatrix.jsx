import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Brain, Code2, Layout, Server, Database, Wrench } from "lucide-react";
import { FaJava, FaChartBar, FaDatabase } from "react-icons/fa";
import {
  SiPython,
  SiC,
  SiCplusplus,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiFlask,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiFirebase,
  SiSqlite,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiIntellijidea,
  SiMysql,
  SiMongodb,
} from "react-icons/si";
import { TbApi, TbBrandCSharp, TbBrandVscode } from "react-icons/tb";

const BackgroundParticles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
    <div className="absolute top-10 left-[10%] w-1.5 h-1.5 rounded-full bg-[#00D4FF]/25 blur-[1px] animate-particle-drift-1" />
    <div className="absolute top-1/3 right-[15%] w-2 h-2 rounded-full bg-[#7B61FF]/25 blur-[1px] animate-particle-drift-2" />
    <div className="absolute bottom-1/4 left-[20%] w-1 h-1 rounded-full bg-[#00D4FF]/20 blur-[0.5px] animate-particle-drift-3" />
    <div className="absolute bottom-10 right-[30%] w-2.5 h-2.5 rounded-full bg-[#7B61FF]/15 blur-[1.5px] animate-particle-drift-4" />
  </div>
);

const BentoSpotlightCard = ({
  children,
  className,
  glowColor,
  accentColor,
  watermark: WatermarkIcon,
  watermarkColor,
  watermarkSize,
  watermarkOpacity,
  spinWatermark,
}) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - left, y: e.clientY - top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsFocused(true)}
      onMouseLeave={() => setIsFocused(false)}
      className="group relative h-full rounded-[22px] border border-white/[0.1] bg-[#111827]/50 backdrop-blur-xl overflow-hidden transition-all duration-500 ease-out hover:-translate-y-1.5"
      style={{
        borderColor: isFocused ? `${accentColor}45` : undefined,
        boxShadow: isFocused
          ? `0 28px 64px -24px ${glowColor}, 0 0 0 1px rgba(255,255,255,0.06) inset`
          : "0 16px 40px -22px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset",
      }}
    >
      {/* Top accent rail */}
      <div
        className="absolute top-0 inset-x-0 h-px z-20 opacity-60 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
        }}
      />

      {/* Left category rail */}
      <div
        className="absolute left-0 top-7 bottom-7 w-[3px] rounded-r-full pointer-events-none z-30"
        style={{
          background: accentColor,
          boxShadow: `0 0 12px ${accentColor}55`,
        }}
      />

      {/* Ambient bloom */}
      <div
        className="absolute -right-14 -bottom-14 w-52 h-52 rounded-full pointer-events-none z-0 blur-[90px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"
        style={{ background: glowColor }}
      />

      {WatermarkIcon && (
        <div
          className={`absolute -right-8 -bottom-8 pointer-events-none z-0 rotate-[12deg] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:rotate-[18deg] ${watermarkColor} ${watermarkOpacity}`}
        >
          <WatermarkIcon
            size={watermarkSize}
            className={spinWatermark ? "animate-spin-slow" : ""}
          />
        </div>
      )}

      {isFocused && (
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background: `radial-gradient(260px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 72%)`,
          }}
        />
      )}

      {/* Soft light sweep */}
      <div className="pointer-events-none absolute inset-0 z-[11] overflow-hidden">
        <div className="absolute inset-y-0 w-[40%] -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -translate-x-[180%] group-hover:translate-x-[280%] transition-transform duration-[1100ms] ease-out" />
      </div>

      <div className={`relative z-20 h-full w-full flex flex-col ${className}`}>
        {children}
      </div>
    </div>
  );
};

const BENTO_CARDS = [
  {
    id: "languages",
    title: "Programming Languages",
    metadata: "Core",
    description: "Foundational languages for systems, apps, and data-driven work.",
    glowColor: "rgba(248, 152, 32, 0.2)",
    accentColor: "#F89820",
    CategoryIcon: Code2,
    span: "lg:col-span-2",
    watermark: FaJava,
    watermarkColor: "text-[#F89820]",
    watermarkSize: 160,
    watermarkOpacity: "opacity-[0.04] group-hover:opacity-[0.09]",
    skills: [
      { name: "Java", icon: FaJava, color: "text-[#F89820]" },
      { name: "Python", icon: SiPython, color: "text-[#3776AB]" },
      { name: "C", icon: SiC, color: "text-[#A8B9CC]" },
      { name: "C++", icon: SiCplusplus, color: "text-[#00599C]" },
      { name: "C#", icon: TbBrandCSharp, color: "text-[#239120]" },
      { name: "SQL", icon: FaDatabase, color: "text-[#00D4FF]" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    metadata: "UI",
    description: "Responsive interfaces with modern component-driven patterns.",
    glowColor: "rgba(0, 212, 255, 0.2)",
    accentColor: "#00D4FF",
    CategoryIcon: Layout,
    span: "lg:col-span-2",
    watermark: SiReact,
    watermarkColor: "text-[#00D4FF]",
    watermarkSize: 160,
    watermarkOpacity: "opacity-[0.04] group-hover:opacity-[0.09]",
    spinWatermark: true,
    skills: [
      { name: "React.js", icon: SiReact, color: "text-[#61DAFB]", spin: true },
      { name: "HTML5", icon: SiHtml5, color: "text-[#E34F26]" },
      { name: "CSS3", icon: SiCss, color: "text-[#1572B6]" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4]" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    metadata: "APIs",
    description: "Services, APIs, and server logic that power real products.",
    glowColor: "rgba(51, 153, 51, 0.18)",
    accentColor: "#34d399",
    CategoryIcon: Server,
    span: "lg:col-span-2",
    watermark: SiNodedotjs,
    watermarkColor: "text-[#339933]",
    watermarkSize: 160,
    watermarkOpacity: "opacity-[0.04] group-hover:opacity-[0.09]",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
      { name: "Express.js", icon: SiExpress, color: "text-white" },
      { name: "Flask", icon: SiFlask, color: "text-white" },
      { name: "REST APIs", icon: TbApi, color: "text-[#00D4FF]" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    metadata: "Data",
    description: "Structured and real-time storage for scalable applications.",
    glowColor: "rgba(71, 162, 72, 0.18)",
    accentColor: "#47A248",
    CategoryIcon: Database,
    span: "lg:col-span-2",
    watermark: SiMongodb,
    watermarkColor: "text-[#47A248]",
    watermarkSize: 150,
    watermarkOpacity: "opacity-[0.04] group-hover:opacity-[0.09]",
    skills: [
      { name: "MySQL", icon: SiMysql, color: "text-[#4479A1]" },
      { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
      { name: "Firebase", icon: SiFirebase, color: "text-[#FFCA28]" },
      { name: "SQLite", icon: SiSqlite, color: "text-[#003B57]" },
    ],
  },
  {
    id: "ai_ml",
    title: "AI & Machine Learning",
    metadata: "Intelligence",
    description: "Analytics and ML workflows that turn data into decisions.",
    glowColor: "rgba(123, 97, 255, 0.22)",
    accentColor: "#7B61FF",
    CategoryIcon: Brain,
    span: "lg:col-span-2",
    watermark: Brain,
    watermarkColor: "text-[#7B61FF]",
    watermarkSize: 150,
    watermarkOpacity: "opacity-[0.04] group-hover:opacity-[0.09]",
    skills: [
      { name: "Pandas", icon: SiPandas, color: "text-[#9B8AFB]" },
      { name: "NumPy", icon: SiNumpy, color: "text-[#4DABF7]" },
      { name: "Scikit-Learn", icon: SiScikitlearn, color: "text-[#F7931E]" },
      { name: "NLP", icon: Brain, color: "text-[#7B61FF]" },
      { name: "Power BI", icon: FaChartBar, color: "text-[#F2C811]" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    metadata: "Workflow",
    description: "Version control, APIs, containers, and everyday build tools.",
    glowColor: "rgba(59, 130, 246, 0.18)",
    accentColor: "#3B82F6",
    CategoryIcon: Wrench,
    span: "lg:col-span-2",
    watermark: SiGit,
    watermarkColor: "text-[#F05032]",
    watermarkSize: 150,
    watermarkOpacity: "opacity-[0.04] group-hover:opacity-[0.09]",
    skills: [
      { name: "Git", icon: SiGit, color: "text-[#F05032]" },
      { name: "GitHub", icon: SiGithub, color: "text-white" },
      { name: "Docker", icon: SiDocker, color: "text-[#2496ED]" },
      { name: "Postman", icon: SiPostman, color: "text-[#FF6C37]" },
      { name: "VS Code", icon: TbBrandVscode, color: "text-[#007ACC]" },
      { name: "IntelliJ", icon: SiIntellijidea, color: "text-[#FE315D]" },
    ],
  },
];

const FEATURED_STRIP = [
  { name: "Java", icon: FaJava, color: "text-[#F89820]" },
  { name: "React", icon: SiReact, color: "text-[#61DAFB]" },
  { name: "Python", icon: SiPython, color: "text-[#3776AB]" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
  { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
  { name: "ML / NLP", icon: Brain, color: "text-[#7B61FF]" },
];

const SkillsMatrix = () => {
  const handleChipMouseMove = (e) => {
    const chip = e.currentTarget;
    const rect = chip.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    chip.style.setProperty("--x", String(x));
    chip.style.setProperty("--y", String(y));
  };

  const handleChipMouseLeave = (e) => {
    e.currentTarget.style.setProperty("--x", "0");
    e.currentTarget.style.setProperty("--y", "0");
  };

  return (
    <section
      id="skills"
      className="scroll-mt-28 py-24 sm:py-28 px-6 max-w-7xl mx-auto relative overflow-x-hidden"
    >
      <BackgroundParticles />
      <div className="absolute top-[20%] -right-10 w-80 h-80 bg-[#00D4FF]/[0.05] blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-[10%] -left-10 w-72 h-72 bg-[#7B61FF]/[0.06] blur-[110px] rounded-full -z-10 pointer-events-none" />

      <div className="mb-12 sm:mb-14 text-left">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          02 // Skills
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="section-title"
        >
          Technical Arsenal
        </motion.h2>
        <div className="section-divider" />
        <p className="section-subtitle">
          A structured stack across languages, product engineering, data, and the tools I ship with every day.
        </p>
      </div>

      {/* Core competencies strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 sm:mb-12 relative z-10 rounded-2xl border border-white/[0.08] bg-[#111827]/35 backdrop-blur-xl px-4 sm:px-5 py-4"
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.14em] shrink-0">
            Core stack
          </span>
          <span className="hidden sm:block h-4 w-px bg-white/10" aria-hidden />
          {FEATURED_STRIP.map((tech) => {
            const TechIcon = tech.icon;
            return (
              <div
                key={tech.name}
                className="flex items-center gap-2 group cursor-default"
              >
                <TechIcon
                  size={15}
                  className={`${tech.color} transition-transform duration-300 group-hover:scale-110`}
                  aria-hidden
                />
                <span className="text-[12px] font-medium text-slate-400 group-hover:text-white transition-colors">
                  {tech.name}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6 items-stretch">
        {BENTO_CARDS.map((card, index) => {
          const CategoryIcon = card.CategoryIcon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={card.span}
            >
              <BentoSpotlightCard
                glowColor={card.glowColor}
                accentColor={card.accentColor}
                watermark={card.watermark}
                watermarkColor={card.watermarkColor}
                watermarkSize={card.watermarkSize}
                watermarkOpacity={card.watermarkOpacity}
                spinWatermark={card.spinWatermark}
                className="p-5 sm:p-6 pl-6 sm:pl-7"
              >
                <div className="mb-4">
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          borderColor: `${card.accentColor}35`,
                          background: `${card.accentColor}14`,
                          color: card.accentColor,
                        }}
                      >
                        <CategoryIcon size={16} strokeWidth={2.2} />
                      </div>
                      <h3 className="text-white text-[0.95rem] sm:text-base font-semibold font-display tracking-tight leading-snug">
                        {card.title}
                      </h3>
                    </div>
                    <span
                      className="text-[9px] font-mono uppercase tracking-[0.12em] rounded-full px-2 py-1 border shrink-0"
                      style={{
                        color: card.accentColor,
                        borderColor: `${card.accentColor}30`,
                        background: `${card.accentColor}10`,
                      }}
                    >
                      {card.metadata}
                    </span>
                  </div>
                  <p className="text-slate-400 text-[12.5px] sm:text-[13px] leading-relaxed pl-[2.85rem]">
                    {card.description}
                  </p>
                </div>

                <div className="border-t border-white/[0.06] pt-4 mt-auto">
                  <div className="grid grid-cols-2 gap-2">
                    {card.skills.map((skill) => {
                      const SkillIcon = skill.icon;
                      return (
                        <div
                          key={skill.name}
                          onMouseMove={handleChipMouseMove}
                          className="group/chip flex items-center gap-2.5 p-2.5 sm:p-3 rounded-xl border border-white/[0.06] bg-white/[0.02] cursor-default select-none will-change-transform"
                          style={{
                            transform:
                              "translate3d(calc(var(--x, 0) * 4px), calc(var(--y, 0) * 4px), 0)",
                            transition:
                              "transform 0.12s ease-out, background-color 0.3s, border-color 0.3s, box-shadow 0.3s",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = `${card.accentColor}40`;
                            e.currentTarget.style.background = `${card.accentColor}10`;
                            e.currentTarget.style.boxShadow = `0 8px 20px -12px ${card.glowColor}`;
                          }}
                          onMouseLeave={(e) => {
                            handleChipMouseLeave(e);
                            e.currentTarget.style.borderColor = "";
                            e.currentTarget.style.background = "";
                            e.currentTarget.style.boxShadow = "";
                          }}
                        >
                          <SkillIcon
                            size={18}
                            className={`${skill.color} shrink-0 transition-transform duration-300 group-hover/chip:scale-110 ${
                              skill.spin ? "group-hover/chip:animate-spin-slow" : ""
                            }`}
                            aria-hidden
                          />
                          <span className="text-[12px] sm:text-[12.5px] font-medium text-slate-300 group-hover/chip:text-white transition-colors truncate">
                            {skill.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </BentoSpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default SkillsMatrix;
