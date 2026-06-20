import { motion } from "framer-motion";
import CountUpImport from "react-countup";
import { PROJECT_STATS } from "../../data/projects";

const CountUp =
  typeof CountUpImport === "object" && CountUpImport.default
    ? CountUpImport.default
    : CountUpImport;

const ProjectStatsBar = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.1 }}
    className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-16 md:mb-20"
  >
    {PROJECT_STATS.map((stat, index) => (
      <motion.div
        key={stat.label}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 + index * 0.08 }}
        className="glass-cyber-card rounded-2xl p-4 sm:p-5 border border-white/[0.05] relative overflow-hidden group hover:border-cyan-500/20 transition-all duration-500"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.03] to-purple-500/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative z-10">
          <div className={`text-2xl sm:text-3xl font-black font-mono ${stat.color} flex items-baseline gap-0.5`}>
            <CountUp end={stat.end} duration={2} enableScrollSpy scrollSpyOnce />
            <span>{stat.suffix}</span>
          </div>
          <p className="text-[10px] sm:text-xs text-slate-500 font-mono uppercase tracking-wider mt-1.5">
            {stat.label}
          </p>
        </div>
      </motion.div>
    ))}
  </motion.div>
);

export default ProjectStatsBar;
