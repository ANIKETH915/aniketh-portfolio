import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import ProjectMedia from "./ProjectMedia";
import TechBadge from "./TechBadge";
import ProjectActionButtons from "./ProjectActionButtons";

const ProjectShowcaseBlock = ({ project, variant = "secondary", reverse = false, onCaseStudy }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);
  const isHero = variant === "hero";

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - left, y: e.clientY - top });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: isHero ? 50 : 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className={isHero ? "mb-16 md:mb-20" : ""}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsFocused(true)}
        onMouseLeave={() => setIsFocused(false)}
        className={`group relative p-[1px] overflow-hidden transition-all duration-700 hover:shadow-[0_30px_80px_-20px_rgba(6,182,212,0.22)] ${
          isHero ? "rounded-[32px]" : "rounded-[28px]"
        }`}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-r from-cyan-500/30 via-purple-500/20 to-cyan-500/30 opacity-50 group-hover:opacity-100 transition-opacity duration-700 project-gradient-border ${
            isHero ? "rounded-[32px]" : "rounded-[28px]"
          }`}
        />

        <div
          className={`relative bg-[#03030b]/80 border border-white/[0.06] backdrop-blur-2xl overflow-hidden ${
            isHero ? "rounded-[31px]" : "rounded-[27px]"
          }`}
        >
          {isFocused && (
            <div
              className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
              style={{
                background: `radial-gradient(${isHero ? 700 : 500}px circle at ${coords.x}px ${coords.y}px, ${project.glowColor}, transparent 70%)`,
              }}
            />
          )}

          <div
            className={`absolute top-0 ${reverse ? "left-0" : "right-0"} w-64 h-64 blur-[120px] rounded-full pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity duration-700`}
            style={{ background: `${project.accentColor}14` }}
          />

          <div
            className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${
              reverse ? "lg:[direction:rtl]" : ""
            }`}
          >
            {/* Media */}
            <div className={`relative p-5 sm:p-6 ${isHero ? "lg:p-10" : "lg:p-8"} overflow-hidden lg:[direction:ltr]`}>
              <div className="absolute -top-16 -left-16 w-48 h-48 bg-cyan-500/10 blur-[90px] rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-700" />
              <ProjectMedia project={project} featured={isHero} />
            </div>

            {/* Content */}
            <div
              className={`relative flex flex-col justify-center border-t lg:border-t-0 lg:border-white/[0.05] p-6 sm:p-8 ${
                isHero ? "lg:p-10 lg:pl-8" : "lg:p-8"
              } ${reverse ? "lg:border-r lg:[direction:ltr]" : "lg:border-l lg:[direction:ltr]"}`}
            >
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {isHero && (
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-cyan-400 border border-cyan-500/25 bg-cyan-500/[0.06] px-3 py-1 rounded-full">
                    <Star size={10} className="fill-cyan-400" />
                    Flagship Project
                  </span>
                )}
                <span
                  className="text-[9px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-md"
                  style={{
                    color: project.accentColor,
                    borderColor: `${project.accentColor}30`,
                    background: `${project.accentColor}10`,
                  }}
                >
                  {project.categoryLabel}
                </span>
              </div>

              <h3
                className={`text-white font-black font-display tracking-tight mb-4 group-hover:text-cyan-50 transition-colors duration-300 ${
                  isHero ? "text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1]" : "text-2xl sm:text-3xl"
                }`}
              >
                {project.fullTitle || project.title}
              </h3>

              <p
                className={`text-slate-400 leading-relaxed mb-6 ${
                  isHero ? "text-sm sm:text-base lg:text-lg" : "text-sm sm:text-base"
                }`}
              >
                {isHero ? project.longDesc : project.desc}
              </p>

              {/* Feature highlights */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.highlights.map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                    className="text-[9px] font-mono text-slate-300 bg-white/[0.02] border border-white/[0.06] rounded-full px-2.5 py-1 transition-all duration-300 hover:border-cyan-500/25 hover:bg-cyan-500/[0.05] hover:text-white"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => (
                  <TechBadge key={t} name={t} size={isHero ? "lg" : "sm"} />
                ))}
              </div>

              <ProjectActionButtons
                project={project}
                onCaseStudy={onCaseStudy}
                compact={!isHero}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectShowcaseBlock;
