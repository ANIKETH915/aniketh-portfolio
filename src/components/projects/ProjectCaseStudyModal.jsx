import { motion, AnimatePresence } from "framer-motion";
import { X, Cpu, CheckCircle, Target, Zap, Layers, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import TechBadge from "./TechBadge";
import ProjectMedia from "./ProjectMedia";

const ProjectCaseStudyModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.92, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.92, y: 20 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          data-lenis-prevent
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl glass-panel bg-slate-950/95 border border-white/10 rounded-3xl relative max-h-[90vh] overflow-y-auto shadow-2xl shadow-cyan-500/5"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 p-2 text-slate-400 hover:text-white glass-panel border border-white/5 rounded-full transition cursor-pointer"
            aria-label="Close case study"
          >
            <X size={16} />
          </button>

          {/* Preview header */}
          <div className="relative h-48 sm:h-56 overflow-hidden rounded-t-3xl">
            <ProjectMedia project={project} className="h-full [&>div:last-child]:rounded-none [&>div:last-child]:border-0 [&_img]:min-h-full [&_.relative]:min-h-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            <div className="absolute bottom-4 left-6 sm:left-8">
              <span
                className="text-[9px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-md mb-2 inline-block"
                style={{
                  color: project.accentColor,
                  borderColor: `${project.accentColor}30`,
                  background: `${project.accentColor}10`,
                }}
              >
                {project.categoryLabel}
              </span>
              <h3 className="text-white text-2xl sm:text-3xl font-black font-display">
                {project.fullTitle || project.title}
              </h3>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 border-b border-white/5 pb-6">
              {project.longDesc || project.desc}
            </p>

            {/* Recruiter focus blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { icon: Target, label: "Problem Solved", text: project.problem, color: "text-red-400" },
                { icon: Zap, label: "Impact Created", text: project.impact, color: "text-emerald-400" },
                { icon: Layers, label: "Engineering Complexity", text: project.complexity, color: "text-purple-400" },
              ].map(({ icon: Icon, label, text, color }) => (
                <div
                  key={label}
                  className="glass-cyber-card rounded-2xl p-4 border border-white/[0.05]"
                >
                  <div className={`flex items-center gap-2 mb-2 ${color}`}>
                    <Icon size={14} />
                    <span className="text-[10px] font-mono uppercase tracking-wider">{label}</span>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed">{text}</p>
                </div>
              ))}
            </div>

            {/* Features */}
            <h4 className="text-white text-xs font-bold font-mono uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Cpu size={14} className="text-cyan-400" />
              Key Engineering Highlights
            </h4>
            <div className="flex flex-col gap-2.5 mb-8">
              {project.features.map((feat, i) => (
                <div key={i} className="flex gap-2 text-slate-400 text-sm leading-relaxed items-start">
                  <CheckCircle size={14} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Tech + actions */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-t border-white/5 pt-6">
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <TechBadge key={t} name={t} size="lg" />
                ))}
              </div>

              <div className="flex gap-3 shrink-0">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-cyan-500/20 bg-cyan-500/[0.06] text-cyan-300 hover:text-white hover:bg-cyan-500/15 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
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
                    className="px-4 py-2 border border-white/10 bg-white/[0.02] text-slate-300 hover:text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
                  >
                    <FaGithub size={14} />
                    Repository
                  </a>
                )}
                {project.caseStudy && (
                  <a
                    href={project.caseStudy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-purple-500/20 bg-purple-500/[0.06] text-purple-300 hover:text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
                  >
                    <ExternalLink size={14} />
                    Publication
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectCaseStudyModal;
