import { ExternalLink, FileText } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const ProjectActionButtons = ({ project, onCaseStudy, compact = false }) => {
  const btnBase = compact
    ? "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5"
    : "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5";

  return (
    <div className="flex flex-wrap gap-3">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="pointer"
          className={`${btnBase} bg-gradient-to-r from-cyan-500 to-cyan-600 text-slate-950 hover:from-cyan-400 hover:to-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]`}
        >
          <ExternalLink size={compact ? 12 : 14} />
          Live Demo
        </a>
      )}
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="pointer"
          className={`${btnBase} border border-white/10 bg-white/[0.03] text-slate-200 hover:border-cyan-500/30 hover:bg-cyan-500/[0.06] hover:text-white`}
        >
          <FaGithub size={compact ? 12 : 14} />
          GitHub
        </a>
      )}
      <button
        type="button"
        onClick={() => onCaseStudy(project)}
        data-cursor="pointer"
        className={`${btnBase} border border-purple-500/20 bg-purple-500/[0.06] text-purple-300 hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-200 cursor-pointer`}
      >
        <FileText size={compact ? 12 : 14} />
        Case Study
      </button>
    </div>
  );
};

export default ProjectActionButtons;
