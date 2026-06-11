import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Server, Wrench, Layers, Cpu, Play } from "lucide-react";

const SKILL_CATEGORIES = [
  { id: "core", name: "Core & Languages", icon: Code },
  { id: "frameworks", name: "Frameworks & UI", icon: Layers },
  { id: "data", name: "Backend & Systems", icon: Server },
  { id: "tools", name: "Tools & Git", icon: Wrench }
];

const SKILL_DATA = {
  core: [
    { name: "Java", level: 92, desc: "Strong command of OOP, collection frameworks, file I/O operations, multi-threading, and graphical user interfaces.", bullet: ["OOP Architecture", "Concurrency & Threads", "Collection Structures", "File & Stream I/O"] },
    { name: "Python", level: 82, desc: "Automation scripts, interface compilation via Tkinter, games build via Pygame, and procedural code.", bullet: ["Scripting Automation", "GUI Layouts (Tkinter)", "Pygame loops", "Data Operations"] },
    { name: "JavaScript", level: 88, desc: "Asynchronous behaviors, DOM manipulations, ES6 syntax rules, functional structures.", bullet: ["ES6 Standards", "Promises & Async/Await", "DOM Controllers", "JSON Data structures"] },
    { name: "HTML & CSS", level: 90, desc: "Semantic site wireframes, advanced Flexbox and Grid layouts, CSS transitions, media targets.", bullet: ["Semantic HTML5", "Flexbox & Grid layouts", "TailwindCSS custom variables", "Responsive design styling"] }
  ],
  frameworks: [
    { name: "React", level: 86, desc: "State management structures, component lifecycle hooks, React routing, custom state models.", bullet: ["React Hooks", "Context API", "Vite build setups", "Framer Motion setups"] },
    { name: "Java Swing", level: 90, desc: "Desktop window layouts, custom UI element painting, event listeners, frame bindings.", bullet: ["JFrame & JPanel setups", "Custom Graphics Paint", "Action Listeners", "GUI component sizing"] },
    { name: "MERN Stack", level: 84, desc: "Connecting Node.js servers, Express routing paths, React clients, and MongoDB schemas.", bullet: ["MongoDB pipelines", "Express routing paths", "NodeJS runtime environments", "React client pages"] }
  ],
  data: [
    { name: "MySQL", level: 85, desc: "Table schemas, database queries, JOIN relationships, CRUD operations, local database hosting.", bullet: ["Relational schemas", "JOIN statements", "CRUD database actions", "Local database binding"] },
    { name: "REST APIs", level: 86, desc: "Structuring request pathways (GET, POST, PUT, DELETE) and routing parsed JSON data arrays.", bullet: ["HTTP methods", "JSON parsing protocols", "Auth Middleware integration", "Query operations"] },
    { name: "Full Stack Development", level: 85, desc: "Building client interfaces and syncing them to backend routing pathways with verification checks.", bullet: ["User login routing", "CRUD operation pathways", "API integrations", "Protected route tags"] }
  ],
  tools: [
    { name: "Git & GitHub", level: 88, desc: "Repository creation, source commits, file branching paths, resolving merges, pipeline automation.", bullet: ["Version code commits", "Branch merging", "Repository cloning", "Actions workflows"] }
  ]
};

const SkillsMatrix = () => {
  const [activeCategory, setActiveCategory] = useState("core");
  const [selectedSkill, setSelectedSkill] = useState(SKILL_DATA.core[0]);
  const [consoleOutput, setConsoleOutput] = useState("");
  const [isCompiling, setIsCompiling] = useState(false);

  const handleCompile = (skillName) => {
    if (isCompiling) return;
    setIsCompiling(true);
    setConsoleOutput(`aniketh@core:~$ compile --source ${skillName.toLowerCase().replace(/ /g, "_")}\n`);
    
    setTimeout(() => {
      setConsoleOutput((prev) => prev + `[INFO] INITIALIZING COMPILER FOR ${skillName.toUpperCase()} PROTOCOL...\n`);
    }, 450);

    setTimeout(() => {
      setConsoleOutput((prev) => prev + `[INFO] IMPORTING DEPENDENCY LIBRARIES & SCHEMAS...\n`);
    }, 900);

    setTimeout(() => {
      setConsoleOutput((prev) => prev + `[SUCCESS] COMPILATION COMPLETED. ${skillName.toUpperCase()} IS ONLINE.\n`);
      setIsCompiling(false);
    }, 1500);
  };

  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto relative select-none">
      {/* Background radial glowing effects */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-cyan-500/5 blur-[120px] rounded-full -z-10 animate-pulse-slow" />

      {/* Section Header */}
      <div className="mb-16 text-left">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-2"
        >
          02 // Core Matrix
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white text-4xl md:text-5xl font-black font-display tracking-tight uppercase"
        >
          Skills & Capabilities
        </motion.h2>
        <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-purple-500 mt-4 rounded-full" />
      </div>

      {/* Grid Layout containing selector and processors */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT COMPONENT: Category selectors & Skills list (5 Columns) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Category selection bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-950/60 p-1.5 border border-white/5 rounded-3xl">
            {SKILL_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setSelectedSkill(SKILL_DATA[cat.id][0]);
                    setConsoleOutput("");
                  }}
                  className={`py-3 px-1 rounded-2xl flex flex-col items-center gap-1.5 transition-all duration-300 cursor-pointer border ${
                    isActive
                      ? "bg-white/[0.04] border-white/10 text-cyan-300 shadow-[0_4px_20px_rgba(6,182,212,0.1)]"
                      : "text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/[0.01]"
                  }`}
                >
                  <Icon size={16} />
                  <span className="text-[9px] uppercase font-mono tracking-wider font-semibold text-center">{cat.name.split(" ")[0]}</span>
                </button>
              );
            })}
          </div>

          {/* List of skills under selected category */}
          <div className="glass-panel rounded-3xl p-6 border border-white/5 flex-1 flex flex-col gap-3">
            <h3 className="text-white text-xs font-bold font-mono uppercase tracking-wider mb-2 border-b border-white/5 pb-2">
              Capabilities Array
            </h3>
            {SKILL_DATA[activeCategory].map((skill) => {
              const isSelected = selectedSkill.name === skill.name;
              return (
                <button
                  key={skill.name}
                  onClick={() => {
                    setSelectedSkill(skill);
                    setConsoleOutput("");
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between hover:translate-x-1.5 ${
                    isSelected
                      ? "bg-cyan-500/5 border-cyan-500/30 text-white shadow-[0_0_15px_rgba(6,182,212,0.08)]"
                      : "bg-white/[0.01] border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]"
                  }`}
                >
                  <span className="font-bold text-sm sm:text-base font-display">{skill.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-cyan-400/80">{skill.level}%</span>
                    <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-cyan-400" 
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COMPONENT: Node display details & Console compiler (7 Columns) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="glass-panel rounded-3xl p-8 border border-white/5 relative overflow-hidden flex-1 flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/5 blur-[50px] rounded-full pointer-events-none" />

            <div>
              {/* Profile node Header */}
              <div className="flex justify-between items-start flex-wrap gap-4 border-b border-white/5 pb-6">
                <div>
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Active Node</span>
                  <h3 className="text-white text-3xl font-black font-display tracking-tight mt-1">{selectedSkill.name}</h3>
                </div>

                {/* SVG circular animation gauge */}
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-white/5"
                      strokeWidth="2.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <motion.path
                      className="text-cyan-400"
                      strokeWidth="2.5"
                      strokeDasharray={`${selectedSkill.level}, 100`}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      initial={{ strokeDasharray: "0, 100" }}
                      animate={{ strokeDasharray: `${selectedSkill.level}, 100` }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute text-sm font-bold font-mono text-cyan-300">{selectedSkill.level}%</div>
                </div>
              </div>

              {/* Profile descriptions & bullets */}
              <div className="mt-6">
                <p className="text-slate-300 text-sm leading-relaxed mb-6">{selectedSkill.desc}</p>
                
                <h4 className="text-white text-xs font-bold font-mono uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Cpu size={14} className="text-purple-400 animate-spin-slow" />
                  <span>Integrated Systems</span>
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedSkill.bullet.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 font-mono bg-white/[0.01] border border-white/5 rounded-xl px-3 py-2">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Run compiler terminal section */}
            <div className="mt-8 border-t border-white/5 pt-6 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-mono text-slate-500">RUNTIME: PORTABLE COMPILER</span>
                <button
                  onClick={() => handleCompile(selectedSkill.name)}
                  disabled={isCompiling}
                  className="px-4 py-2 border border-cyan-500/30 bg-cyan-500/5 hover:bg-cyan-500/10 text-cyan-300 rounded-xl text-xs font-bold font-mono tracking-wider flex items-center gap-2 cursor-pointer transition disabled:opacity-50"
                >
                  <Play size={10} className="fill-current" />
                  <span>COMPILE PROTOCOL</span>
                </button>
              </div>

              {/* Compiler terminal logs wrapper */}
              <AnimatePresence>
                {consoleOutput && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-3 bg-slate-950/80 border border-white/5 rounded-xl font-mono text-[10px] text-slate-400 text-left overflow-y-auto leading-relaxed shadow-inner"
                  >
                    {consoleOutput.split("\n").map((line, idx) => {
                      if (!line) return null;
                      let colorClass = "text-slate-400";
                      if (line.startsWith("aniketh")) colorClass = "text-cyan-400";
                      else if (line.includes("[SUCCESS]")) colorClass = "text-emerald-400";
                      else if (line.includes("[INFO]")) colorClass = "text-purple-400";
                      return <div key={idx} className={colorClass}>{line}</div>;
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default SkillsMatrix;
