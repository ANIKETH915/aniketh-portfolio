import { motion } from "framer-motion";
import { Coffee, Globe, Database, BarChart2, Calendar, ChevronRight, Rocket } from "lucide-react";

const MILESTONES = [
  {
    phase: "01",
    title: "Programming Foundations",
    subtitle: "Core Programming Fundamentals",
    icon: Coffee,
    date: "2023",
    desc: "Started my software engineering journey by learning C and Java while building a strong understanding of programming logic, object-oriented principles, debugging techniques, and structured problem solving. This phase established the foundation for all future development.",
    skills: ["Java", "C Programming", "Object-Oriented Programming", "Programming Logic", "Problem Solving"],
  },
  {
    phase: "02",
    title: "Modern Frontend Development",
    subtitle: "Interactive User Interfaces",
    icon: Globe,
    date: "2024",
    desc: "Expanded into modern web development by mastering HTML, CSS, JavaScript, and React. Learned responsive layouts, reusable components, clean UI architecture, and user-focused interface design following modern frontend practices.",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive Design"],
  },
  {
    phase: "03",
    title: "Backend & Full Stack Engineering",
    subtitle: "Scalable Web Applications",
    icon: Database,
    date: "2025",
    desc: "Moved beyond frontend development by learning backend technologies, REST API development, authentication, database design, and complete full-stack application architecture using modern development tools.",
    skills: ["Node.js", "Express.js", "MongoDB", "Firebase", "REST APIs", "Authentication"],
  },
  {
    phase: "04",
    title: "AI & Data Science",
    subtitle: "Data Intelligence & Machine Learning",
    icon: BarChart2,
    date: "2025 – Present",
    desc: "Currently expanding my expertise in Artificial Intelligence and Data Science through Python, SQL, data preprocessing, machine learning, business intelligence, and visualization while continuously exploring real-world AI applications.",
    skills: ["Python", "SQL", "Pandas", "NumPy", "Machine Learning", "Power BI"],
  },
];

const FUTURE_FOCUS = [
  "Advanced Java",
  "Spring Boot",
  "System Design",
  "Cloud Computing",
  "Docker",
  "Kubernetes",
  "DSA",
  "Generative AI",
  "LLMs",
  "Open Source",
];


const JourneyTimeline = () => {
  return (
    <section id="journey" className="scroll-mt-28 py-24 px-6 max-w-5xl mx-auto relative select-none">
      
      {/* Background bubbles */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-purple-500/5 blur-[120px] rounded-full -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-cyan-500/5 blur-[120px] rounded-full -z-10 animate-pulse-slow" />

      {/* Section Header */}
      <div className="mb-20 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-2"
        >
          04 // Chronology
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white text-4xl md:text-5xl font-black font-display tracking-tight uppercase"
        >
          Developer Journey
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-slate-400 text-sm md:text-base leading-relaxed max-w-2xl mx-auto mt-4 px-2"
        >
          A timeline showcasing the evolution of my technical skills, software engineering knowledge, and continuous learning journey.
        </motion.p>
        <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-purple-500 mt-4 mx-auto rounded-full" />
      </div>

      {/* Timeline wrapper */}
      <div className="relative">
        
        {/* Central Vertical Connector line */}
        <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] bg-white/10 -translate-x-1/2">
          {/* Progress Glowing line fill */}
          <motion.div 
            className="w-full bg-gradient-to-b from-cyan-400 via-purple-500 to-emerald-400 origin-top shadow-[0_0_10px_#00f2fe]"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{ height: "100%" }}
          />
        </div>

        {/* Timeline Items */}
        <div className="flex flex-col gap-16">
          {MILESTONES.map((item, index) => {
            const Icon = item.icon;
            const isEven = index % 2 === 0;

            return (
              <div 
                key={index} 
                className={`flex flex-col md:flex-row relative items-start md:items-center ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                
                {/* Left/Right Card spacing (50% width on Desktop) */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12">
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="glass-card rounded-3xl p-6 md:p-8 border border-white/5 relative overflow-hidden text-left hover:scale-[1.02] transition-all duration-300"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 blur-[40px] rounded-full pointer-events-none" />

                    {/* Metadata Header */}
                    <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
                      <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/20">
                        Phase {item.phase}
                      </span>
                      <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500">
                        <Calendar size={12} />
                        <span>{item.date}</span>
                      </div>
                    </div>

                    {/* Titles */}
                    <h3 className="text-white text-xl font-bold font-display mb-1">{item.title}</h3>
                    <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-wider font-mono mb-4">{item.subtitle}</h4>
                    
                    {/* Desc */}
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">{item.desc}</p>

                    {/* Core Skills tags */}
                    <div className="flex flex-wrap gap-1.5 mt-4 border-t border-white/5 pt-4">
                      {item.skills.map((skill) => (
                        <span key={skill} className="text-[9px] font-mono text-slate-400 bg-white/[0.01] border border-white/5 rounded-md px-2 py-1 flex items-center gap-1">
                          <ChevronRight size={8} className="text-purple-400" />
                          <span>{skill}</span>
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Central Timeline Point Node */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-slate-950 border-2 border-white/10 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(0,0,0,0.8)]">
                  <motion.div 
                    initial={{ scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center text-[#020208] shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                  >
                    <Icon size={14} className="stroke-[2.5]" />
                  </motion.div>
                </div>

                {/* Blank space offset for desktop alignment */}
                <div className="hidden md:block w-1/2" />

              </div>
            );
          })}
        </div>

      </div>

      {/* Next Goal — final chapter, outside the timeline */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mt-20 max-w-2xl mx-auto text-center"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="glass-card rounded-3xl p-6 md:p-8 border border-white/5 relative overflow-hidden hover:scale-[1.02] transition-all duration-300 shadow-[0_0_30px_rgba(6,182,212,0.08)] hover:shadow-[0_0_40px_rgba(6,182,212,0.14),0_0_30px_rgba(168,85,247,0.08)]"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-cyan-500/10 blur-[50px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-purple-500/10 blur-[40px] rounded-full pointer-events-none" />

          <div className="relative flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center text-[#020208] shadow-[0_0_12px_rgba(6,182,212,0.4)] mb-4">
              <Rocket size={16} className="stroke-[2.5]" />
            </div>

            <h3 className="text-white text-xl font-bold font-display mb-1">🚀 Next Goal</h3>
            <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-wider font-mono mb-4">
              Always Learning • Always Building
            </h4>

            <p className="text-slate-400 text-sm leading-relaxed mb-6 text-left md:text-center">
              Continuously strengthening my expertise in Software Engineering, Artificial Intelligence, Data Science, and Full Stack Development by building impactful real-world applications, solving challenging problems, contributing to open-source projects, and preparing for professional software engineering opportunities.
            </p>

            <div className="flex flex-wrap gap-1.5 justify-center border-t border-white/5 pt-4 w-full">
              {FUTURE_FOCUS.map((skill) => (
                <span
                  key={skill}
                  className="text-[9px] font-mono text-slate-400 bg-white/[0.01] border border-white/5 rounded-md px-2 py-1 flex items-center gap-1"
                >
                  <ChevronRight size={8} className="text-purple-400" />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default JourneyTimeline;
