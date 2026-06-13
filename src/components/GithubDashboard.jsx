import { motion } from "framer-motion";
import { Star, GitFork, BookOpen, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

// Generate mock contribution coordinates: 7 rows (days) x 24 columns (weeks)
const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const ACTIVITY_GRID = Array.from({ length: 7 }, () => 
  Array.from({ length: 24 }, () => Math.floor(Math.random() * 5))
);

const FEATURED_REPOS = [
  {
    name: "Game-Forge",
    desc: "Java Swing multi-arcade suite linked with local MySQL schema databases, auth screens, and audio mixers.",
    lang: "Java",
    stars: 12,
    forks: 2,
    link: "https://github.com/ANIKETH915/Game-Forge"
  },
  {
    name: "Student-Management-System",
    desc: "Java Swing desktop client running full CRUD database operations with Teacher/Admin clearance boundaries.",
    lang: "Java",
    stars: 5,
    forks: 1,
    link: "https://github.com/ANIKETH915/Student-Management-System"
  },
  {
    name: "Portfolio-Website",
    desc: "Immersive profile showroom built using React, Three.js backgrounds, custom cursors, and Framer Motion layout grids.",
    lang: "JavaScript",
    stars: 8,
    forks: 3,
    link: "https://github.com/ANIKETH915/Portfolio"
  }
];

const GithubDashboard = () => {
  return (
    <section id="github" className="scroll-mt-28 py-24 px-6 max-w-7xl mx-auto relative select-none">
      {/* Background glow bubbles */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-cyan-500/5 blur-[120px] rounded-full -z-10 animate-pulse-slow" />

      {/* Section Header */}
      <div className="mb-16 text-left">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-2"
        >
          06 // Telemetry
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white text-4xl md:text-5xl font-black font-display tracking-tight uppercase"
        >
          GitHub Activity
        </motion.h2>
        <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-purple-500 mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COMPONENT: Grid activity heatmap and profile (7 Columns) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="glass-panel rounded-3xl p-6 md:p-8 border border-white/5 flex flex-col justify-between h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-[45px] rounded-full pointer-events-none" />

            <div>
              {/* Header profile details */}
              <div className="flex justify-between items-center border-b border-white/5 pb-6 flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3.5 bg-white/[0.03] border border-white/10 rounded-2xl">
                    <FaGithub className="text-cyan-400 w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-white text-xl font-bold font-display">ANIKETH M SHRINGESHWAR</h3>
                    <a 
                      href="https://github.com/ANIKETH915" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-cyan-400 flex items-center gap-1 hover:underline mt-0.5 cursor-pointer"
                    >
                      <span>@ANIKETH915</span>
                      <ExternalLink size={10} />
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-white text-lg font-bold font-mono">18</div>
                    <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Repos</div>
                  </div>
                  <div>
                    <div className="text-white text-lg font-bold font-mono">32</div>
                    <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Followers</div>
                  </div>
                  <div>
                    <div className="text-white text-lg font-bold font-mono">250+</div>
                    <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Commits</div>
                  </div>
                </div>
              </div>

              {/* Contribution Grid visualizer */}
              <div className="mt-8">
                <h4 className="text-slate-300 text-xs font-bold font-mono uppercase tracking-wider mb-4 flex items-center gap-1.5">
                  <BookOpen size={14} className="text-purple-400" />
                  <span>Contribution History Matrix</span>
                </h4>
                
                <div className="flex gap-2 overflow-x-auto pb-4 max-w-full">
                  {/* Days labels */}
                  <div className="flex flex-col justify-between text-[9px] font-mono text-slate-500 pr-1 py-1 h-24">
                    {DAYS_OF_WEEK.map((d, i) => (
                      <span key={d} className={i % 2 === 0 ? "opacity-0" : ""}>{d}</span>
                    ))}
                  </div>

                  {/* Heatmap blocks */}
                  <div className="grid grid-rows-7 grid-flow-col gap-1 h-24">
                    {ACTIVITY_GRID.map((row, rIdx) => 
                      row.map((level, cIdx) => {
                        let colorClass = "bg-white/[0.03]";
                        if (level === 1) colorClass = "bg-cyan-950/40 border border-cyan-500/10";
                        else if (level === 2) colorClass = "bg-cyan-900/60 shadow-[0_0_5px_rgba(6,182,212,0.1)]";
                        else if (level === 3) colorClass = "bg-cyan-500/50 shadow-[0_0_8px_rgba(6,182,212,0.2)]";
                        else if (level === 4) colorClass = "bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]";

                        return (
                          <div
                            key={`${rIdx}-${cIdx}`}
                            className={`w-3 h-3 rounded-[2px] transition ${colorClass}`}
                            title={`${level} commits`}
                          />
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Heatmap legend indicator */}
                <div className="flex justify-end gap-1.5 items-center text-[9px] font-mono text-slate-500 mt-2">
                  <span>Less</span>
                  <div className="w-2.5 h-2.5 bg-white/[0.03] rounded-[1px]" />
                  <div className="w-2.5 h-2.5 bg-cyan-950/40 rounded-[1px]" />
                  <div className="w-2.5 h-2.5 bg-cyan-900/60 rounded-[1px]" />
                  <div className="w-2.5 h-2.5 bg-cyan-500/50 rounded-[1px]" />
                  <div className="w-2.5 h-2.5 bg-cyan-400 rounded-[1px]" />
                  <span>More</span>
                </div>
              </div>
            </div>

            <div className="text-slate-500 text-[9px] font-mono border-t border-white/5 pt-4 text-left">
              DATA STREAMS UPDATING LIVE...
            </div>
          </div>
        </div>

        {/* RIGHT COMPONENT: Highlighted Repositories (5 Columns) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h3 className="text-white text-xs font-bold font-mono uppercase tracking-wider mb-2 pl-2">
            Highlighted Repositories
          </h3>
          {FEATURED_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.link}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-3xl p-6 border border-white/5 flex flex-col justify-between cursor-pointer group hover:scale-[1.02] transition-all duration-300"
            >
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-white font-bold font-display text-base group-hover:text-cyan-300 transition duration-300">
                    {repo.name}
                  </h4>
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/5 border border-cyan-500/10 px-2 py-0.5 rounded-full">
                    {repo.lang}
                  </span>
                </div>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                  {repo.desc}
                </p>
              </div>

              <div className="flex gap-4 text-xs font-mono text-slate-500">
                <div className="flex items-center gap-1 hover:text-yellow-400 transition">
                  <Star size={12} className="fill-current text-yellow-500" />
                  <span>{repo.stars}</span>
                </div>
                <div className="flex items-center gap-1 hover:text-cyan-300 transition">
                  <GitFork size={12} />
                  <span>{repo.forks}</span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GithubDashboard;
