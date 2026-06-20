import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ProjectPreview from "./ProjectPreview";
import TechBadge from "./TechBadge";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

const ProjectCard = ({ project, index, onCaseStudy }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - left, y: e.clientY - top });
  };

  return (
    <motion.div
      layout
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="h-full"
    >
      <Tilt
        glareEnable
        glareMaxOpacity={0.04}
        glareColor="#00f2fe"
        glarePosition="all"
        glareBorderRadius="24px"
        tiltMaxAngleX={4}
        tiltMaxAngleY={4}
        scale={1.01}
        transitionSpeed={1200}
        className="h-full"
      >
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsFocused(true)}
          onMouseLeave={() => setIsFocused(false)}
          className="glass-card group h-full rounded-3xl border border-white/[0.06] overflow-hidden cursor-pointer relative hover:-translate-y-2 transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(6,182,212,0.2)] hover:border-cyan-500/25"
          data-cursor="pointer"
          onClick={() => onCaseStudy(project)}
        >
          {isFocused && (
            <div
              className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
              style={{
                background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, ${project.glowColor}, transparent 75%)`,
              }}
            />
          )}

          {/* Preview image area */}
          <div className="relative overflow-hidden">
            <ProjectPreview
              variant={project.preview}
              className="rounded-none border-0 border-b border-white/[0.06] transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute top-3 left-3 z-20">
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
          </div>

          {/* Content */}
          <div className="p-5 sm:p-6 flex flex-col flex-grow relative z-10">
            <h3 className="text-white text-lg sm:text-xl font-bold font-display mb-2 group-hover:text-cyan-300 transition-colors duration-300">
              {project.title}
            </h3>

            <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
              {project.desc}
            </p>

            {/* Key metric */}
            <div className="mb-4">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold text-cyan-400 bg-cyan-500/[0.06] border border-cyan-500/15 rounded-lg px-2.5 py-1">
                <span>{project.metric.icon}</span>
                <span>{project.metric.label}</span>
              </span>
            </div>

            {/* Tech chips */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.tech.slice(0, 4).map((t) => (
                <TechBadge key={t} name={t} />
              ))}
              {project.tech.length > 4 && (
                <span className="text-[9px] font-mono text-slate-500 px-2 py-1">
                  +{project.tech.length - 4}
                </span>
              )}
            </div>

            {/* Action buttons — appear on hover */}
            <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/[0.04]">
              <div className="flex gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    data-cursor="pointer"
                    className="p-2 rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300"
                    aria-label="Live demo"
                  >
                    <ExternalLink size={14} />
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    data-cursor="pointer"
                    className="p-2 rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300"
                    aria-label="GitHub repository"
                  >
                    <FaGithub size={14} />
                  </a>
                )}
              </div>

              <span className="flex items-center gap-1 text-[10px] font-mono font-semibold text-slate-500 group-hover:text-cyan-400 transition-all duration-300">
                View Details
                <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </span>
            </div>
          </div>

          {/* Shine sweep */}
          <div className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent -skew-x-12 -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-[1200ms] ease-out pointer-events-none z-30" />
        </div>
      </Tilt>
    </motion.div>
  );
};

export default ProjectCard;
