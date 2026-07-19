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
    <section id="journey" className="scroll-mt-28 section-y px-6 max-w-7xl mx-auto relative overflow-x-hidden">
      
      {/* Background bubbles */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-[#7B61FF]/[0.06] blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-[#00D4FF]/[0.05] blur-[120px] rounded-full -z-10 pointer-events-none" />

      {/* Section Header */}
      <div className="mb-8 sm:mb-10 text-left">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          05 // Chronology
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-title"
        >
          Developer Journey
        </motion.h2>
        <div className="section-divider" />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="section-subtitle"
        >
          A timeline showcasing the evolution of my technical skills, software engineering knowledge, and continuous learning journey.
        </motion.p>
      </div>

      {/* Timeline wrapper */}
      <div className="relative">
        
        {/* Central Vertical Connector line */}
        <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] bg-white/[0.08] -translate-x-1/2">
          <motion.div 
            className="w-full bg-gradient-to-b from-[#00D4FF] via-[#7B61FF] to-[#00D4FF]/40 origin-top"
            style={{ height: "100%", boxShadow: "0 0 12px rgba(0,212,255,0.35)" }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </div>

        {/* Timeline Items */}
        <div className="flex flex-col gap-12 sm:gap-14">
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
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-10 lg:px-12">
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="group glass-card rounded-[22px] p-5 sm:p-6 md:p-7 border border-white/[0.08] bg-[#111827]/45 backdrop-blur-xl relative overflow-hidden text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#00D4FF]/30"
                  >
                    <div className="absolute top-0 inset-x-0 h-px opacity-50 group-hover:opacity-100 transition-opacity"
                      style={{ background: "linear-gradient(90deg, transparent, #00D4FF, #7B61FF, transparent)" }}
                    />
                    <div className="absolute top-0 right-0 w-28 h-28 bg-[#00D4FF]/[0.06] blur-[48px] rounded-full pointer-events-none" />

                    {/* Metadata Header */}
                    <div className="flex justify-between items-center mb-3.5 flex-wrap gap-2">
                      <span className="text-[10px] font-mono text-[#00D4FF] uppercase tracking-widest bg-[#00D4FF]/10 px-2.5 py-0.5 rounded-full border border-[#00D4FF]/25">
                        Phase {item.phase}
                      </span>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                        <Calendar size={12} className="text-[#7B61FF]/80" />
                        <span>{item.date}</span>
                      </div>
                    </div>

                    {/* Titles */}
                    <h3 className="text-white text-lg sm:text-xl font-bold font-display mb-1 tracking-tight">{item.title}</h3>
                    <h4 className="text-slate-500 text-[11px] font-semibold uppercase tracking-wider font-mono mb-3.5">{item.subtitle}</h4>
                    
                    {/* Desc */}
                    <p className="text-slate-400 text-[13.5px] sm:text-sm leading-[1.75] mb-5">{item.desc}</p>

                    {/* Core Skills tags */}
                    <div className="flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                      {item.skills.map((skill) => (
                        <span key={skill} className="text-[10px] font-mono text-slate-400 bg-white/[0.02] border border-white/[0.07] rounded-lg px-2 py-1 flex items-center gap-1 transition-colors duration-300 hover:border-[#7B61FF]/30 hover:text-slate-300">
                          <ChevronRight size={8} className="text-[#7B61FF]" />
                          <span>{skill}</span>
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Central Timeline Point Node */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
                  <span className="relative flex h-11 w-11 items-center justify-center">
                    <span className="absolute inset-0 rounded-full border border-white/[0.12] bg-[#0B1220] shadow-[0_0_20px_rgba(0,0,0,0.7)]" />
                    <span className="absolute inset-1 rounded-full border border-[#00D4FF]/25 bg-[#0B1220]" />
                    <motion.div 
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2, type: "spring" }}
                      className="relative w-8 h-8 rounded-full bg-gradient-to-br from-[#00D4FF] to-[#7B61FF] flex items-center justify-center text-[#0B1220]"
                      style={{ boxShadow: "0 0 16px rgba(0,212,255,0.4), 0 0 28px rgba(123,97,255,0.2)" }}
                    >
                      <Icon size={14} className="stroke-[2.5]" />
                    </motion.div>
                  </span>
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
        className="mt-10 sm:mt-12 max-w-2xl mx-auto text-center"
      >
        <div
          className="group glass-card rounded-[22px] p-6 md:p-8 border border-white/[0.08] bg-[#111827]/45 backdrop-blur-xl relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#00D4FF]/30"
        >
          <div className="absolute top-0 inset-x-0 h-px opacity-60"
            style={{ background: "linear-gradient(90deg, transparent, #00D4FF, #7B61FF, transparent)" }}
          />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-[#00D4FF]/[0.08] blur-[50px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-[#7B61FF]/[0.08] blur-[40px] rounded-full pointer-events-none" />

          <div className="relative flex flex-col items-center">
            <div
              className="w-11 h-11 rounded-full bg-gradient-to-br from-[#00D4FF] to-[#7B61FF] flex items-center justify-center text-[#0B1220] mb-4"
              style={{ boxShadow: "0 0 16px rgba(0,212,255,0.35)" }}
            >
              <Rocket size={16} className="stroke-[2.5]" />
            </div>

            <h3 className="text-white text-xl font-bold font-display mb-1 tracking-tight">Next Goal</h3>
            <h4 className="text-slate-500 text-[11px] font-semibold uppercase tracking-wider font-mono mb-4">
              Always Learning • Always Building
            </h4>

            <p className="text-slate-400 text-[13.5px] sm:text-sm leading-[1.75] mb-5 text-left md:text-center">
              Continuously strengthening my expertise in Software Engineering, Artificial Intelligence, Data Science, and Full Stack Development by building impactful real-world applications, solving challenging problems, contributing to open-source projects, and preparing for professional software engineering opportunities.
            </p>

            <div className="flex flex-wrap gap-1.5 justify-center border-t border-white/[0.06] pt-4 w-full">
              {FUTURE_FOCUS.map((skill) => (
                <span
                  key={skill}
                  className="text-[10px] font-mono text-slate-400 bg-white/[0.02] border border-white/[0.07] rounded-lg px-2 py-1 flex items-center gap-1 transition-colors duration-300 hover:border-[#7B61FF]/30 hover:text-slate-300"
                >
                  <ChevronRight size={8} className="text-[#7B61FF]" />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default JourneyTimeline;
