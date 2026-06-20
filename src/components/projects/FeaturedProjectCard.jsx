import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, FileText, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ProjectPreview from "./ProjectPreview";
import TechBadge from "./TechBadge";

const FeaturedProjectCard = ({ project, onCaseStudy }) => {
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
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mb-16 md:mb-20"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsFocused(true)}
        onMouseLeave={() => setIsFocused(false)}
        className="group relative p-[1px] rounded-[28px] overflow-hidden transition-all duration-700 hover:shadow-[0_30px_80px_-20px_rgba(6,182,212,0.25)]"
      >
        {/* Animated gradient border */}
        <div className="absolute inset-0 rounded-[28px] bg-gradient-to-r from-cyan-500/30 via-purple-500/20 to-cyan-500/30 opacity-60 group-hover:opacity-100 transition-opacity duration-700 project-gradient-border" />

        <div className="relative rounded-[27px] bg-[#03030b]/80 border border-white/[0.06] backdrop-blur-2xl overflow-hidden">
          {isFocused && (
            <div
              className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
              style={{
                background: `radial-gradient(600px circle at ${coords.x}px ${coords.y}px, ${project.glowColor}, transparent 70%)`,
              }}
            />
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Left: Preview */}
            <div className="relative p-4 sm:p-6 lg:p-8 overflow-hidden">
              <div className="absolute -top-20 -left-20 w-60 h-60 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/10 blur-[80px] rounded-full pointer-events-none" />

              <div className="relative group/preview">
                <ProjectPreview
                  variant={project.preview}
                  featured
                  className="shadow-2xl shadow-cyan-500/5 transition-transform duration-700 group-hover/preview:scale-[1.02]"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06] pointer-events-none" />
              </div>
            </div>

            {/* Right: Content */}
            <div className="relative p-6 sm:p-8 lg:p-10 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/[0.05]">
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-cyan-400 border border-cyan-500/25 bg-cyan-500/[0.06] px-3 py-1 rounded-full">
                  <Star size={10} className="fill-cyan-400" />
                  Featured Project
                </span>
              </div>

              <h3 className="text-white text-3xl sm:text-4xl font-black font-display tracking-tight mb-4 group-hover:text-cyan-100 transition-colors duration-300">
                {project.title}
              </h3>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6">
                {project.longDesc}
              </p>

              {/* Key achievements */}
              <div className="mb-6 space-y-2">
                {project.achievements.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="text-cyan-400 mt-0.5 shrink-0">▸</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Impact metrics */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.metrics.map((m, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 text-[10px] font-mono text-slate-300 bg-white/[0.03] border border-white/[0.06] rounded-lg px-2.5 py-1.5"
                  >
                    <span>{m.icon}</span>
                    <span>{m.label}</span>
                  </span>
                ))}
              </div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => (
                  <TechBadge key={t} name={t} size="lg" />
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="pointer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-cyan-600 text-slate-950 hover:from-cyan-400 hover:to-cyan-500 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:-translate-y-0.5"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="pointer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-white/10 bg-white/[0.03] text-slate-200 hover:border-cyan-500/30 hover:bg-cyan-500/[0.06] hover:text-white transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <FaGithub size={14} />
                    GitHub
                  </a>
                )}
                <button
                  onClick={() => onCaseStudy(project)}
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-purple-500/20 bg-purple-500/[0.06] text-purple-300 hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-200 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                >
                  <FileText size={14} />
                  Case Study
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FeaturedProjectCard;
