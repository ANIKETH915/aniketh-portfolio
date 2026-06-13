import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Database, Brain, Wrench, Network } from "lucide-react";
import { FaJava, FaChartBar, FaDatabase } from "react-icons/fa";
import { 
  SiPython, 
  SiJavascript, 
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
  SiMongodb
} from "react-icons/si";
import { TbApi, TbBrandCSharp, TbBrandVscode } from "react-icons/tb";

// Background Space Particles Component
const BackgroundParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      <div className="absolute top-10 left-[10%] w-1.5 h-1.5 rounded-full bg-cyan-400/20 blur-[1px] animate-particle-drift-1" />
      <div className="absolute top-1/3 right-[15%] w-2 h-2 rounded-full bg-purple-400/25 blur-[1px] animate-particle-drift-2" />
      <div className="absolute bottom-1/4 left-[20%] w-1 h-1 rounded-full bg-orange-400/20 blur-[0.5px] animate-particle-drift-3" />
      <div className="absolute bottom-10 right-[30%] w-2.5 h-2.5 rounded-full bg-green-400/15 blur-[1.5px] animate-particle-drift-4" />
    </div>
  );
};

// Spotlight Card component for premium hover light effects
const BentoSpotlightCard = ({ children, className, glowColor, borderGradient, watermark: WatermarkIcon, watermarkColor, watermarkSize, spinWatermark, accentColor, watermarkOpacity }) => {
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
      className={`p-[1px] rounded-3xl relative overflow-hidden transition-all duration-500 bg-gradient-to-tr from-white/5 to-white/5 ${borderGradient} bento-border-glow shadow-2xl h-full group`}
    >
      <div className={`${className} h-full w-full bg-[#03030b]/55 border border-white/[0.03] backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.02),0_12px_40px_rgba(0,0,0,0.8)] hover:shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.1),0_20px_50px_rgba(0,0,0,0.95)] hover:-translate-y-1 transition-all duration-500 rounded-[23px] overflow-hidden`}>
        {/* Left Category Accent Glowing Line */}
        <div 
          className="absolute left-0 top-8 bottom-8 w-[3px] rounded-r-md pointer-events-none z-30 transition-all duration-500"
          style={{
            background: accentColor,
            boxShadow: `0 0 10px ${accentColor}, 0 0 20px ${accentColor}40`
          }}
        />

        {/* Category Ambient Glow Ring */}
        <div 
          className="absolute -right-12 -bottom-12 w-56 h-56 rounded-full pointer-events-none z-0 transition-opacity duration-500 blur-[90px] opacity-15 group-hover:opacity-35"
          style={{
            background: glowColor
          }}
        />

        {/* Massive rotated category background watermark (very subtle opacity) */}
        {WatermarkIcon && (
          <div 
            className={`absolute -right-10 -bottom-10 pointer-events-none z-0 transition-all duration-700 ease-out select-none transform rotate-[15deg] ${watermarkColor} ${watermarkOpacity} group-hover:scale-105 group-hover:rotate-[20deg] filter blur-[0.5px]`}
          >
            <WatermarkIcon size={watermarkSize} className={spinWatermark ? "animate-spin-slow" : ""} />
          </div>
        )}

        {/* Spotlight radial glow */}
        {isFocused && (
          <div
            className="pointer-events-none absolute -inset-px transition-opacity duration-300 rounded-[23px] z-10"
            style={{
              background: `radial-gradient(240px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 80%)`,
            }}
          />
        )}
        
        {/* Card Content Container */}
        <div className="relative z-20 h-full w-full flex flex-col justify-between">
          {children}
        </div>
      </div>
    </div>
  );
};

const BENTO_CARDS = [
  {
    id: "software",
    title: "Software Engineering",
    metadata: "Core Stack",
    description: "Building scalable software systems using OOP, data structures, and clean architecture.",
    glowColor: "rgba(248, 152, 32, 0.12)",
    accentColor: "#F89820",
    borderGradient: "hover:bg-gradient-to-r hover:from-orange-500/20 hover:via-amber-500/5 hover:to-orange-500/20",
    chipHoverStyle: "hover:shadow-[inset_0_1px_1.5px_rgba(248,152,32,0.1),0_0_8px_rgba(248,152,32,0.06)] hover:border-[#F89820]/30",
    span: "lg:col-span-3", // Primary Card (Row 1)
    watermark: FaJava,
    watermarkColor: "text-[#F89820]",
    watermarkSize: 220,
    watermarkOpacity: "opacity-[0.025] group-hover:opacity-[0.07]",
    gridClass: "grid grid-cols-2 sm:grid-cols-3 gap-3",
    skills: [
      { name: "Java", icon: FaJava, color: "text-[#F89820]" },
      { name: "Python", icon: SiPython, color: "text-[#3776AB]" },
      { name: "C", icon: SiC, color: "text-[#A8B9CC]" },
      { name: "C++", icon: SiCplusplus, color: "text-[#00599C]" },
      { name: "C#", icon: TbBrandCSharp, color: "text-[#239120]" },
      { name: "SQL", icon: FaDatabase, color: "text-[#00f2fe]" }
    ]
  },
  {
    id: "web",
    title: "Full Stack Development",
    metadata: "Production Ready",
    description: "Creating responsive web applications from frontend interfaces to backend infrastructure.",
    glowColor: "rgba(97, 218, 251, 0.12)",
    accentColor: "#61DAFB",
    borderGradient: "hover:bg-gradient-to-r hover:from-[#61DAFB]/20 hover:via-[#00f2fe]/5 hover:to-[#61DAFB]/20",
    chipHoverStyle: "hover:shadow-[inset_0_1px_1.5px_rgba(97,218,251,0.1),0_0_8px_rgba(97,218,251,0.06)] hover:border-[#61DAFB]/30",
    span: "lg:col-span-3", // Primary Card (Row 1)
    watermark: SiReact,
    watermarkColor: "text-[#61DAFB]",
    watermarkSize: 220,
    watermarkOpacity: "opacity-[0.025] group-hover:opacity-[0.07]",
    spinWatermark: true,
    gridClass: "grid grid-cols-2 sm:grid-cols-4 gap-3",
    skills: [
      { name: "React.js", icon: SiReact, color: "text-[#61DAFB]", spin: true },
      { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
      { name: "Express.js", icon: SiExpress, color: "text-[#ffffff]" },
      { name: "Flask", icon: SiFlask, color: "text-[#ffffff]" },
      { name: "REST APIs", icon: TbApi, color: "text-[#00f2fe]" },
      { name: "HTML5", icon: SiHtml5, color: "text-[#E34F26]" },
      { name: "CSS3", icon: SiCss, color: "text-[#1572B6]" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4]" }
    ]
  },
  {
    id: "databases",
    title: "Databases",
    metadata: "Data Platforms",
    description: "Managing structured and unstructured data with scalable storage solutions.",
    glowColor: "rgba(71, 162, 72, 0.12)",
    accentColor: "#47A248",
    borderGradient: "hover:bg-gradient-to-r hover:from-emerald-500/20 hover:via-teal-500/5 hover:to-emerald-500/20",
    chipHoverStyle: "hover:shadow-[inset_0_1.5px_2px_rgba(71,162,72,0.15),0_0_12px_rgba(71,162,72,0.08)] hover:border-[#47A248]/30",
    span: "lg:col-span-2", // Secondary Card (Row 2)
    watermark: FaDatabase,
    watermarkColor: "text-[#47A248]",
    watermarkSize: 170,
    watermarkOpacity: "opacity-[0.02] group-hover:opacity-[0.06]",
    gridClass: "grid grid-cols-2 gap-3",
    skills: [
      { name: "MySQL", icon: SiMysql, color: "text-[#4479A1]" },
      { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
      { name: "Firebase", icon: SiFirebase, color: "text-[#FFCA28]" },
      { name: "SQLite", icon: SiSqlite, color: "text-[#003B57]" }
    ]
  },
  {
    id: "data_science",
    title: "Data Science & AI",
    metadata: "AI Toolkit",
    description: "Transforming data into actionable insights through analytics and machine learning.",
    glowColor: "rgba(168, 85, 247, 0.12)",
    accentColor: "#A855F7",
    borderGradient: "hover:bg-gradient-to-r hover:from-purple-500/20 hover:via-fuchsia-500/5 hover:to-purple-500/20",
    chipHoverStyle: "hover:shadow-[inset_0_1px_1.5px_rgba(168,85,247,0.1),0_0_8px_rgba(168,85,247,0.06)] hover:border-[#A855F7]/30",
    span: "lg:col-span-2", // Secondary Card (Row 2)
    watermark: Network,
    watermarkColor: "text-[#A855F7]",
    watermarkSize: 170,
    watermarkOpacity: "opacity-[0.02] group-hover:opacity-[0.06]",
    gridClass: "grid grid-cols-2 gap-3",
    skills: [
      { name: "Pandas", icon: SiPandas, color: "text-[#150458]" },
      { name: "NumPy", icon: SiNumpy, color: "text-[#013243]" },
      { name: "Scikit-Learn", icon: SiScikitlearn, color: "text-[#F7931E]" },
      { name: "NLP", icon: Brain, color: "text-[#A855F7]" },
      { name: "Power BI", icon: FaChartBar, color: "text-[#F2C811]" }
    ]
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    metadata: "Developer Ecosystem",
    description: "Developer ecosystem used for version control, deployment, debugging, and collaboration.",
    glowColor: "rgba(59, 130, 246, 0.12)",
    accentColor: "#3B82F6",
    borderGradient: "hover:bg-gradient-to-r hover:from-blue-500/20 hover:via-indigo-500/5 hover:to-blue-500/20",
    chipHoverStyle: "hover:shadow-[inset_0_1px_1.5px_rgba(59,130,246,0.1),0_0_8px_rgba(59,130,246,0.06)] hover:border-[#3B82F6]/30",
    span: "lg:col-span-2", // Secondary Card (Row 2)
    watermark: SiGit,
    watermarkColor: "text-[#F05032]",
    watermarkSize: 170,
    watermarkOpacity: "opacity-[0.02] group-hover:opacity-[0.06]",
    gridClass: "grid grid-cols-2 gap-3",
    skills: [
      { name: "Git", icon: SiGit, color: "text-[#F05032]" },
      { name: "Docker", icon: SiDocker, color: "text-[#2496ED]" },
      { name: "GitHub", icon: SiGithub, color: "text-[#ffffff]" },
      { name: "Postman", icon: SiPostman, color: "text-[#FF6C37]" },
      { name: "VS Code", icon: TbBrandVscode, color: "text-[#007ACC]" },
      { name: "IntelliJ IDEA", icon: SiIntellijidea, color: "text-[#FE315D]" }
    ]
  }
];

// Featured technology strip details
const FEATURED_STRIP = [
  { name: "Java", icon: FaJava, color: "text-[#F89820]" },
  { name: "React.js", icon: SiReact, color: "text-[#61DAFB]" },
  { name: "Python", icon: SiPython, color: "text-[#3776AB]" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
  { name: "MySQL", icon: SiMysql, color: "text-[#4479A1]" },
  { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" }
];

const SkillsMatrix = () => {
  // Magnetic hover calculations using CSS variables for high-performance transformations
  const handleChipMouseMove = (e) => {
    const chip = e.currentTarget;
    const rect = chip.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // ranges from -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // ranges from -0.5 to 0.5
    chip.style.setProperty("--x", x);
    chip.style.setProperty("--y", y);
  };

  const handleChipMouseLeave = (e) => {
    const chip = e.currentTarget;
    chip.style.setProperty("--x", 0);
    chip.style.setProperty("--y", 0);
  };

  return (
    <section id="skills" className="scroll-mt-28 py-24 px-6 max-w-7xl mx-auto relative select-none">
      {/* Background space elements */}
      <BackgroundParticles />
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-cyan-500/5 blur-[120px] rounded-full -z-10 animate-pulse-slow" />

      {/* CSS rules for rotating border gradient flow and space drift */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes border-glow-flow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .bento-border-glow {
          background-size: 200% 200%;
          transition: background-position 0.5s ease;
        }
        .bento-border-glow:hover {
          animation: border-glow-flow 3.5s ease infinite;
        }
        @keyframes drift-1 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-25px) translateX(12px); }
        }
        @keyframes drift-2 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(30px) translateX(-15px); }
        }
        @keyframes drift-3 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-15px) translateX(-10px); }
        }
        @keyframes drift-4 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(20px) translateX(18px); }
        }
        .animate-particle-drift-1 { animation: drift-1 12s ease-in-out infinite; }
        .animate-particle-drift-2 { animation: drift-2 15s ease-in-out infinite; }
        .animate-particle-drift-3 { animation: drift-3 10s ease-in-out infinite; }
        .animate-particle-drift-4 { animation: drift-4 18s ease-in-out infinite; }
      `}} />

      {/* Section Header */}
      <div className="mb-4 text-left">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-2"
        >
          04 // Technical Skills
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white text-4xl md:text-5xl font-black font-display tracking-tight uppercase"
        >
          Technical Skills
        </motion.h2>
        <p className="text-slate-400 text-sm max-w-2xl mt-3 leading-relaxed font-sans">
          Technologies, frameworks, databases, tools, and engineering disciplines used to build modern software products.
        </p>
      </div>

      {/* Elegant featured technology strip below heading */}
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mb-10 border-t border-b border-white/5 py-4 relative z-10">
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mr-2 select-none">
          Core Competencies //
        </span>
        {FEATURED_STRIP.map((tech, i) => {
          const TechIcon = tech.icon;
          return (
            <div key={i} className="flex items-center gap-2 group cursor-pointer select-none">
              <TechIcon size={16} className={`${tech.color} group-hover:scale-110 transition-transform duration-300`} />
              <span className="text-xs font-mono text-slate-400 group-hover:text-white transition-colors">
                {tech.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bento Grid Layout containing Tech Arsenal */}
      <div className="grid grid-cols-1 lg:grid-cols-6 gap-6 items-stretch">
        {BENTO_CARDS.map((card, index) => {
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`${card.span}`}
            >
              <BentoSpotlightCard
                glowColor={card.glowColor}
                accentColor={card.accentColor}
                borderGradient={card.borderGradient}
                watermark={card.watermark}
                watermarkColor={card.watermarkColor}
                watermarkSize={card.watermarkSize}
                watermarkOpacity={card.watermarkOpacity}
                spinWatermark={card.spinWatermark}
                className="p-6 pl-8 md:p-8 md:pl-10 flex flex-col justify-between h-full bg-slate-950/10 rounded-3xl"
              >
                <div>
                  {/* Card Category Header + Metadata Badges */}
                  <div className="flex items-center justify-between gap-4 mb-3 relative z-10">
                    <h3 className="text-white text-lg md:text-xl font-bold font-display tracking-wide">
                      {card.title}
                    </h3>
                    <span className="text-[10px] font-mono text-slate-400 bg-white/[0.02] border border-white/5 rounded-full px-2.5 py-1 flex-shrink-0 select-none">
                      {card.metadata}
                    </span>
                  </div>
                  
                  {/* Short Description */}
                  <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-4 relative z-10">
                    {card.description}
                  </p>

                  {/* Horizontal Divider Line */}
                  <div className="border-t border-white/5 my-4 relative z-10" />
                </div>

                {/* Technology Grid Showcase */}
                {card.id === "databases" || card.id === "data_science" ? (
                  <div className="flex-grow flex items-center justify-center w-full relative z-20 mt-2">
                    <div className={`${card.gridClass} w-full`}>
                      {card.skills.map((skill, idx) => {
                        const SkillIcon = skill.icon;
                        const isFeatured = card.id === "data_science" && idx === card.skills.length - 1;
                        
                        return (
                          <div
                            key={idx}
                            onMouseMove={handleChipMouseMove}
                            onMouseLeave={handleChipMouseLeave}
                            className={`flex items-center gap-3 p-3 rounded-xl bg-white/[0.012] border border-transparent hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer select-none group/chip shadow-[inset_0_1px_1px_rgba(255,255,255,0.01)] ${card.chipHoverStyle} ${isFeatured ? "col-span-2" : ""}`}
                            style={{
                              transform: "translate(calc(var(--x, 0) * 3px), calc(var(--y, 0) * 3px))",
                              transition: "transform 0.12s ease-out, background-color 0.3s, border-color 0.3s, shadow 0.3s"
                            }}
                          >
                            <SkillIcon 
                              size={22} 
                              className={`${skill.color} ${skill.spin ? "group-hover/chip:animate-spin-slow" : "group-hover/chip:scale-108"} transition-all duration-300 filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]`} 
                            />
                            <span className="text-xs md:text-[13px] font-sans font-medium text-slate-300 group-hover/chip:text-white transition-colors">
                              {skill.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className={`${card.gridClass} mt-auto relative z-20`}>
                    {card.skills.map((skill, idx) => {
                      const SkillIcon = skill.icon;
                      return (
                        <div
                          key={idx}
                          onMouseMove={handleChipMouseMove}
                          onMouseLeave={handleChipMouseLeave}
                          className={`flex items-center gap-3 p-3 rounded-xl bg-white/[0.012] border border-transparent hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer select-none group/chip shadow-[inset_0_1px_1px_rgba(255,255,255,0.01)] ${card.chipHoverStyle}`}
                          style={{
                            transform: "translate(calc(var(--x, 0) * 3px), calc(var(--y, 0) * 3px))",
                            transition: "transform 0.12s ease-out, background-color 0.3s, border-color 0.3s, shadow 0.3s"
                          }}
                        >
                          <SkillIcon 
                            size={22} 
                            className={`${skill.color} ${skill.spin ? "group-hover/chip:animate-spin-slow" : "group-hover/chip:scale-108"} transition-all duration-300 filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]`} 
                          />
                          <span className="text-xs md:text-[13px] font-sans font-medium text-slate-300 group-hover/chip:text-white transition-colors">
                            {skill.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </BentoSpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default SkillsMatrix;
