import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Coffee, Globe, Database, BarChart2, Calendar, ChevronRight, Rocket } from "lucide-react";

const MILESTONES = [
  {
    phase: "01",
    title: "Programming Foundations",
    subtitle: "Core Programming Fundamentals",
    icon: Coffee,
    date: "2023",
    status: "completed",
    desc: "Started my software engineering journey by learning C and Java while building a strong understanding of programming logic, object-oriented principles, debugging techniques, and structured problem solving. This phase established the foundation for all future development.",
    skills: ["Java", "C Programming", "Object-Oriented Programming", "Programming Logic", "Problem Solving"],
  },
  {
    phase: "02",
    title: "Modern Frontend Development",
    subtitle: "Interactive User Interfaces",
    icon: Globe,
    date: "2024",
    status: "completed",
    desc: "Expanded into modern web development by mastering HTML, CSS, JavaScript, and React. Learned responsive layouts, reusable components, clean UI architecture, and user-focused interface design following modern frontend practices.",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive Design"],
  },
  {
    phase: "03",
    title: "Backend & Full Stack Engineering",
    subtitle: "Scalable Web Applications",
    icon: Database,
    date: "2025",
    status: "completed",
    desc: "Moved beyond frontend development by learning backend technologies, REST API development, authentication, database design, and complete full-stack application architecture using modern development tools.",
    skills: ["Node.js", "Express.js", "MongoDB", "Firebase", "REST APIs", "Authentication"],
  },
  {
    phase: "04",
    title: "AI & Data Science",
    subtitle: "Data Intelligence & Machine Learning",
    icon: BarChart2,
    date: "2025 – Present",
    status: "current",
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

const MilestoneCard = ({ item, index, activeIndex, onActivate }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.45, margin: "-10% 0px -35% 0px" });
  const Icon = item.icon;
  const isEven = index % 2 === 0;
  const isActive = activeIndex === index;
  const isPast = index < activeIndex;
  const isFuture = index > activeIndex;

  useEffect(() => {
    if (inView) onActivate(index);
  }, [inView, index, onActivate]);

  return (
    <div
      ref={ref}
      className={`flex flex-col md:flex-row relative items-start md:items-center ${
        isEven ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          animate={{
            opacity: isFuture ? 0.55 : 1,
            scale: isActive ? 1.01 : 1,
          }}
          className={`group glass-card rounded-[22px] p-5 sm:p-6 md:p-7 border bg-[#111827]/45 backdrop-blur-xl relative overflow-hidden text-left transition-all duration-500 ${
            isActive
              ? "border-[#00D4FF]/45 shadow-[0_0_36px_-12px_rgba(0,212,255,0.35)]"
              : isPast
                ? "border-white/[0.1] hover:border-[#00D4FF]/30"
                : "border-white/[0.06]"
          }`}
        >
          <div
            className={`absolute top-0 inset-x-0 h-px transition-opacity duration-500 ${
              isActive ? "opacity-100" : "opacity-40 group-hover:opacity-80"
            }`}
            style={{ background: "linear-gradient(90deg, transparent, #00D4FF, #7B61FF, transparent)" }}
          />
          <div className="absolute top-0 right-0 w-28 h-28 bg-[#00D4FF]/[0.06] blur-[48px] rounded-full pointer-events-none" />

          <div className="flex justify-between items-center mb-3.5 flex-wrap gap-2">
            <span
              className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
                isActive
                  ? "text-[#00D4FF] bg-[#00D4FF]/15 border-[#00D4FF]/40"
                  : "text-[#00D4FF]/80 bg-[#00D4FF]/10 border-[#00D4FF]/25"
              }`}
            >
              Phase {item.phase}
              {item.status === "current" ? " · Now" : isPast ? " · Done" : ""}
            </span>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
              <Calendar size={12} className="text-[#7B61FF]/80" />
              <span>{item.date}</span>
            </div>
          </div>

          <h3 className="text-white text-lg sm:text-xl font-bold font-display mb-1 tracking-tight">{item.title}</h3>
          <h4 className="text-slate-500 text-[11px] font-semibold uppercase tracking-wider font-mono mb-3.5">
            {item.subtitle}
          </h4>
          <p className="text-slate-400 text-[13.5px] sm:text-sm leading-[1.75] mb-5">{item.desc}</p>

          <div className="flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
            {item.skills.map((skill) => (
              <span
                key={skill}
                className="text-[10px] font-mono text-slate-400 bg-white/[0.02] border border-white/[0.07] rounded-lg px-2 py-1 flex items-center gap-1 transition-colors duration-300 hover:border-[#7B61FF]/30 hover:text-slate-300"
              >
                <ChevronRight size={8} className="text-[#7B61FF]" />
                <span>{skill}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
        <span className="relative flex h-11 w-11 items-center justify-center">
          {isActive && (
            <span className="absolute inset-[-6px] rounded-full border border-[#00D4FF]/35 animate-ping opacity-40" />
          )}
          <span
            className={`absolute inset-0 rounded-full border bg-[#0B1220] shadow-[0_0_20px_rgba(0,0,0,0.7)] transition-colors duration-500 ${
              isActive ? "border-[#00D4FF]/50" : "border-white/[0.12]"
            }`}
          />
          <span className="absolute inset-1 rounded-full border border-[#00D4FF]/25 bg-[#0B1220]" />
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring" }}
            animate={{
              boxShadow: isActive
                ? "0 0 22px rgba(0,212,255,0.55), 0 0 36px rgba(123,97,255,0.3)"
                : "0 0 16px rgba(0,212,255,0.4), 0 0 28px rgba(123,97,255,0.2)",
              scale: isActive ? 1.08 : 1,
            }}
            className={`relative w-8 h-8 rounded-full flex items-center justify-center text-[#0B1220] ${
              isFuture
                ? "bg-gradient-to-br from-slate-600 to-slate-700 opacity-70"
                : "bg-gradient-to-br from-[#00D4FF] to-[#7B61FF]"
            }`}
          >
            <Icon size={14} className="stroke-[2.5]" />
          </motion.div>
        </span>
      </div>

      <div className="hidden md:block w-1/2" />
    </div>
  );
};

const JourneyTimeline = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    let active = false;
    let raf = 0;
    let elementTop = 0;
    let elementHeight = 0;

    const el = sectionRef.current;

    const measureLayout = () => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      elementTop = rect.top + window.scrollY;
      elementHeight = rect.height;
    };

    const onScroll = () => {
      if (!active) return;
      raf = 0;
      const rectTop = elementTop - window.scrollY;
      const viewH = window.innerHeight;
      const start = viewH * 0.35;
      const end = viewH * 0.2;
      const total = elementHeight - (start - end);
      const traveled = start - rectTop;
      const p = Math.min(1, Math.max(0, traveled / Math.max(total, 1)));
      setLineProgress(p);
    };

    const schedule = () => {
      if (raf) return;
      raf = requestAnimationFrame(onScroll);
    };

    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) {
        measureLayout();
        schedule();
      }
    }, { rootMargin: "100px 0px" });

    if (el) {
      observer.observe(el);
      measureLayout();
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measureLayout, { passive: true });

    const onLenisScroll = () => schedule();
    const attachLenis = () => {
      if (window.lenis?.on) {
        window.lenis.on("scroll", onLenisScroll);
        return true;
      }
      return false;
    };

    let tries = 0;
    const interval = setInterval(() => {
      if (attachLenis() || ++tries > 40) clearInterval(interval);
    }, 100);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measureLayout);
      clearInterval(interval);
      window.lenis?.off?.("scroll", onLenisScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="scroll-mt-28 section-y px-6 max-w-7xl mx-auto relative overflow-x-hidden"
    >
      <div className="mb-8 sm:mb-10 text-left">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          06 // Chronology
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

      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] bg-white/[0.08] -translate-x-1/2 overflow-hidden">
          <div
            className="w-full origin-top bg-gradient-to-b from-[#00D4FF] via-[#7B61FF] to-[#00D4FF]/40"
            style={{
              height: `${Math.max(8, lineProgress * 100)}%`,
              boxShadow: "0 0 12px rgba(0,212,255,0.35)",
              transition: "height 120ms linear",
            }}
          />
        </div>

        <div className="flex flex-col gap-12 sm:gap-14">
          {MILESTONES.map((item, index) => (
            <MilestoneCard
              key={item.phase}
              item={item}
              index={index}
              activeIndex={activeIndex}
              onActivate={setActiveIndex}
            />
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mt-10 sm:mt-12 max-w-2xl mx-auto text-center"
      >
        <div className="group glass-card rounded-[22px] p-6 md:p-8 border border-white/[0.06] bg-[#111827]/35 backdrop-blur-xl relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#00D4FF]/25 opacity-90">
          <div
            className="absolute top-0 inset-x-0 h-px opacity-50"
            style={{ background: "linear-gradient(90deg, transparent, #00D4FF, #7B61FF, transparent)" }}
          />
          <div className="relative flex flex-col items-center">
            <div
              className="w-11 h-11 rounded-full bg-gradient-to-br from-slate-500 to-[#7B61FF]/80 flex items-center justify-center text-[#0B1220] mb-4"
              style={{ boxShadow: "0 0 16px rgba(0,212,255,0.2)" }}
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
                  className="text-[10px] font-mono text-slate-500 bg-white/[0.02] border border-white/[0.06] rounded-lg px-2 py-1 flex items-center gap-1"
                >
                  <ChevronRight size={8} className="text-[#7B61FF]/70" />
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
