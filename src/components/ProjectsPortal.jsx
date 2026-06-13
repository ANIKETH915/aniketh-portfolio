import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FolderGit2, X, Terminal, Cpu, CheckCircle } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const PROJECTS = [
  {
    id: "gameforge",
    title: "Game Forge",
    category: "java",
    desc: "Desktop arcade launcher consolidating Snake, Car Racing, and Flappy Bird in a custom Java Swing interface linked with score logs.",
    tech: ["Java", "Java Swing", "MySQL", "Sound MIDI", "Multithreading"],
    features: [
      "Snake, Car Racing, and Flappy Bird built natively using custom paint loops",
      "Full database client registering user profiles and score history logs",
      "Admin Dashboard panel to monitor players, scores, and active logs",
      "Embedded MIDI sound manager playing sound effects on score events"
    ],
    repo: "https://github.com/ANIKETH915/Game-Forge",
    structure: [
      "src/main/MainApplication.java // Entry point",
      "src/auth/UserAuthenticator.java // Hash validation",
      "src/games/SnakeGameEngine.java // Game loops",
      "src/games/CarRacerEngine.java // Graphic frames",
      "src/games/FlappyBirdEngine.java // Physics checks",
      "src/database/MySQLConnector.java // DB synchronization",
      "src/dashboard/AdminController.java // Metrics HUD"
    ]
  },
  {
    id: "portfolio",
    title: "Portfolio Website",
    category: "web",
    desc: "A highly immersive, dark-themed responsive developer profile built using React, Three.js backgrounds, and Framer Motion spring engines.",
    tech: ["React", "Tailwind CSS", "Three.js", "Framer Motion", "Lenis"],
    features: [
      "Interactive 3D particle background responding to scrolling and mouse position",
      "Custom cursor displaying elastic trails and context-aware styling states",
      "Interactive diagnostic boot screen locking scroll state during compile initialization",
      "Bento grid domain lists, SVG active radar scans, and magnetic CTA buttons"
    ],
    repo: "https://github.com/ANIKETH915/Portfolio",
    structure: [
      "src/components/ThreeBackground.jsx // WebGL setup",
      "src/components/AboutBento.jsx // Bento grid",
      "src/components/Preloader.jsx // Boot terminal logs",
      "src/hooks/useMousePosition.js // Coordinates tracker",
      "src/index.css // Custom glassmorphism utilities"
    ]
  },
  {
    id: "sms",
    title: "Student Management System",
    category: "java",
    desc: "Java Swing database client implementing strict CRUD operations, user login profiles, and clean layout panels.",
    tech: ["Java", "Java Swing", "MySQL", "JDBC"],
    features: [
      "Create, Read, Update, and Delete student profiles securely from Swing GUI",
      "Local MySQL server database sync supporting query statements",
      "Dynamic tables updating database values instantly on client grids",
      "Role gating separating teacher access from student view files"
    ],
    repo: "https://github.com/ANIKETH915/Student-Management-System",
    structure: [
      "src/sms/AppController.java // Launch sequence",
      "src/sms/db/MySQLDriver.java // SQL connection queries",
      "src/sms/gui/MainFrame.java // Swing layout window",
      "src/sms/gui/StudentTable.java // Dynamic data grid"
    ]
  },
  {
    id: "hangman",
    title: "Hangman Arcade",
    category: "python",
    desc: "Python desktop game combining Tkinter GUI interfaces, Pygame sound arrays, word categories, and persistent high score trackers.",
    tech: ["Python", "Tkinter", "Pygame", "JSON DB"],
    features: [
      "Word databases split into multiple technical and general categories",
      "Integrated countdown clock tracking and limiting player turns",
      "Persistent high-score dashboard saving scores to local storage file",
      "Embedded music and FX pipelines running through Pygame nodes"
    ],
    repo: "https://github.com/ANIKETH915/Hangman-Game",
    structure: [
      "main.py # Core executable file",
      "ui_manager.py # Tkinter layout panels",
      "game_logic.py # Word randomizers",
      "sound_controller.py # Pygame audio mixer",
      "scores_database.json # High scores registry"
    ]
  },
  {
    id: "data_analytics",
    title: "Exploratory Data Analyzer",
    category: "python",
    desc: "A data analytics pipeline performing ETL transformations on datasets to extract trends and render visual insight graphs.",
    tech: ["Python", "Pandas", "Matplotlib", "NumPy"],
    features: [
      "ETL data cleaning workflows handling null entries and structural anomalies",
      "Matplotlib charts displaying statistical variable distribution logs",
      "Analytical scripts generating persistent markdown diagnostics summaries"
    ],
    repo: "https://github.com/ANIKETH915/Exploratory-Data-Analysis",
    structure: [
      "main.py # Data pipeline execution script",
      "data_cleaner.py # ETL data cleanup routines",
      "visualizer.py # Matplotlib plotting scripts",
      "requirements.txt # Python dependency libraries",
      "dataset.csv # Raw data values spreadsheet"
    ]
  },
  {
    id: "sql_sync",
    title: "SQL Schema Sync Engine",
    category: "databases",
    desc: "A modular Java database synchronization library managing schema migrations, normalization queries, and integrity checks.",
    tech: ["Java", "JDBC", "MySQL", "SQL"],
    features: [
      "Automated SQL migration parser executing query schemas systematically",
      "Optimal index checking utilities reducing lookup search speeds",
      "Transaction synchronization ensuring ACID constraints compliance"
    ],
    repo: "https://github.com/ANIKETH915/SQL-Sync-Engine",
    structure: [
      "src/database/MigrationRunner.java // Execution engine",
      "src/database/SQLParser.java // Query script tokenizer",
      "src/database/ConnectionManager.java // MySQL pool handlers",
      "src/database/diagnostics/IndexChecker.java // Performance diagnostics"
    ]
  }
];

const ProjectsPortal = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (selectedProject) {
      window.lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      window.lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      window.lenis?.start();
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const filteredProjects = PROJECTS.filter((proj) => {
    if (activeFilter === "all") return true;
    return proj.category === activeFilter;
  });

  return (
    <section id="projects" className="scroll-mt-28 py-24 px-6 max-w-7xl mx-auto relative select-none">
      
      {/* Background radial glowing gradients */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 blur-[130px] rounded-full -z-10 animate-pulse-slow" />

      {/* Section Header */}
      <div className="mb-16 text-left">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-2"
        >
          03 // Showroom
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white text-4xl md:text-5xl font-black font-display tracking-tight uppercase"
        >
          Projects Showcase
        </motion.h2>
        <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-purple-500 mt-4 rounded-full" />
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1.5 flex-wrap mb-10 bg-slate-950/60 p-1.5 border border-white/5 rounded-3xl w-max overflow-x-auto max-w-full">
        {["all", "java", "web", "python", "databases"].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 sm:px-5 py-2 rounded-2xl text-[10px] sm:text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              activeFilter === filter
                ? "bg-white/[0.04] border border-white/10 text-cyan-300 shadow-[0_4px_20px_rgba(6,182,212,0.1)]"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {filter === "all" 
              ? "All" 
              : filter === "java" 
              ? "Java Swing" 
              : filter === "web" 
              ? "React Web" 
              : filter === "python" 
              ? "Python & Data" 
              : "Databases / SQL"}
          </button>
        ))}
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35 }}
              onClick={() => setSelectedProject(project)}
              className={`glass-card rounded-3xl p-6 flex flex-col justify-between border border-white/5 cursor-pointer relative overflow-hidden group min-h-80 hover:scale-[1.02] transition-all duration-300 ${
                project.placeholder ? "opacity-65 hover:opacity-90" : ""
              }`}
            >
              <div>
                {/* Cyber gradient bubble hover triggers */}
                <div className={`absolute top-0 right-0 w-24 h-24 blur-[40px] rounded-full pointer-events-none group-hover:scale-135 transition duration-500 ${
                  project.placeholder ? "bg-purple-500/10" : "bg-cyan-500/10"
                }`} />

                {/* Card Title Icons */}
                <div className="flex justify-between items-center mb-6">
                  <FolderGit2 className={`w-7 h-7 ${project.placeholder ? "text-purple-400" : "text-cyan-400"}`} />
                  {project.placeholder ? (
                    <span className="text-[8px] sm:text-[9px] font-mono text-purple-300 border border-purple-500/25 bg-purple-500/5 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Research Node
                    </span>
                  ) : (
                    <span className="text-[8px] sm:text-[9px] font-mono text-cyan-300 border border-cyan-500/25 bg-cyan-500/5 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Core Asset
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-white text-xl font-bold font-display group-hover:text-cyan-300 transition duration-300 mb-3">
                  {project.title}
                </h3>
                
                {/* Brief description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {project.desc}
                </p>
              </div>

              {/* Technologies */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[9px] font-mono text-slate-400 bg-white/[0.02] border border-white/5 rounded-md px-2 py-1">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="text-cyan-400 text-xs font-mono font-semibold flex items-center gap-1 group-hover:translate-x-1.5 transition-transform duration-300">
                  <span>Explore Architecture</span>
                  <span>→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* DETAILED PROJECT MODAL SCREEN OVERLAY */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          >
            {/* Modal Body container */}
            <motion.div
              initial={{ scale: 0.92, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 15 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              data-lenis-prevent
              className="w-full max-w-3xl glass-panel bg-slate-950/90 border border-white/10 rounded-3xl p-6 md:p-8 relative max-h-[85vh] overflow-y-auto shadow-2xl flex flex-col justify-between"
            >
              
              {/* Close Button element */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white glass-panel border border-white/5 rounded-full transition cursor-pointer"
              >
                <X size={16} />
              </button>

              <div>
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">System Archive</span>
                  {selectedProject.placeholder && (
                    <span className="text-[8px] sm:text-[9px] font-mono text-purple-400 border border-purple-500/20 bg-purple-500/5 px-2 py-0.5 rounded-full">
                      RESEARCH PIPELINE
                    </span>
                  )}
                </div>
                
                <h3 className="text-white text-2xl sm:text-3xl font-black font-display mb-4">
                  {selectedProject.title}
                </h3>
                
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 border-b border-white/5 pb-6">
                  {selectedProject.desc}
                </p>

                {/* Technical features list */}
                <h4 className="text-white text-xs font-bold font-mono uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Cpu size={14} className="text-cyan-400" />
                  <span>Architecture Specifications</span>
                </h4>
                <div className="flex flex-col gap-2.5 mb-8">
                  {selectedProject.features.map((feat, i) => (
                    <div key={i} className="flex gap-2 text-slate-400 text-sm leading-relaxed items-start">
                      <CheckCircle size={14} className="text-emerald-500 mt-1 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Workspace code folder structure */}
                {selectedProject.structure && (
                  <div className="mb-6">
                    <h4 className="text-white text-xs font-bold font-mono uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Terminal size={14} className="text-purple-400" />
                      <span>Workspace File Tree</span>
                    </h4>
                    <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 font-mono text-xs text-slate-400 max-h-40 overflow-y-auto leading-relaxed shadow-inner">
                      {selectedProject.structure.map((file, idx) => (
                        <div key={idx} className="mb-1 flex gap-2">
                          <span className="text-cyan-500/70 select-none">|--</span>
                          <span>{file}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Technologies and repo link */}
              <div className="flex justify-between items-center border-t border-white/5 pt-6 flex-wrap gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span key={t} className="text-[9px] font-mono text-cyan-400 bg-cyan-500/5 border border-cyan-500/10 rounded-md px-2.5 py-1">
                      {t}
                    </span>
                  ))}
                </div>

                {!selectedProject.placeholder && (
                  <div className="flex gap-3">
                    <a
                      href={selectedProject.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 border border-white/10 bg-white/[0.02] text-slate-300 hover:text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
                    >
                      <FaGithub size={14} />
                      <span>Repository</span>
                    </a>
                  </div>
                )}
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default ProjectsPortal;
