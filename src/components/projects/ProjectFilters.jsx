import { motion } from "framer-motion";
import { PROJECT_FILTERS } from "../../data/projects";

const ProjectFilters = ({ activeFilter, onFilterChange }) => (
  <div className="mb-12 md:mb-14">
    <div className="flex gap-1 flex-wrap bg-slate-950/60 p-1.5 border border-white/[0.06] rounded-2xl w-full sm:w-max overflow-x-auto max-w-full backdrop-blur-md">
      {PROJECT_FILTERS.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-[10px] sm:text-xs font-semibold uppercase tracking-wider transition-colors duration-300 cursor-pointer whitespace-nowrap ${
              isActive ? "text-cyan-300" : "text-slate-500 hover:text-slate-200"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="projectFilterIndicator"
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.08)]"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{filter.label}</span>
          </button>
        );
      })}
    </div>
  </div>
);

export default ProjectFilters;
