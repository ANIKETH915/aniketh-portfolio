import { motion } from "framer-motion";
import { Award, CheckCircle2, ShieldCheck } from "lucide-react";

const CERTIFICATES = [
  {
    id: "java_cert",
    title: "Java Application Development",
    issuer: "Oracle Academy / Core Course",
    date: "Dec 2023",
    skills: ["OOP Paradigms", "Swing layout configurations", "MySQL connections", "Data Streams"],
    idNumber: "ORC-9923841A"
  },
  {
    id: "web_cert",
    title: "Responsive Web Engineering",
    issuer: "FreeCodeCamp Credentials",
    date: "Jun 2024",
    skills: ["HTML5 semantic structuring", "CSS grid systems", "JavaScript ES6+", "DOM tracking"],
    idNumber: "FCC-551092B"
  },
  {
    id: "mern_cert",
    title: "MERN Stack Professional",
    issuer: "Udemy / Technical Academy",
    date: "Nov 2024",
    skills: ["MongoDB databases", "Express routing setups", "React client pages", "NodeJS runtime environments"],
    idNumber: "UDM-110298X"
  },
  {
    id: "ai_cert",
    title: "Next-Gen AI & Neural Architectures",
    issuer: "Future Labs Research / Core",
    date: "Q3 2026 (Pipeline)",
    skills: ["Prompt pipelines", "Agentic task execution", "Vector database indices", "API models"],
    idNumber: "AI-PENDING"
  }
];

const CertificateDeck = () => {
  return (
    <section id="certificates" className="py-24 px-6 max-w-7xl mx-auto relative select-none">
      
      {/* Background glowing bubbles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/5 blur-[120px] rounded-full -z-10 animate-pulse-slow" />

      {/* Section Header */}
      <div className="mb-16 text-left">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-2"
        >
          05 // Credentials
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white text-4xl md:text-5xl font-black font-display tracking-tight uppercase"
        >
          Certificates
        </motion.h2>
        <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-purple-500 mt-4 rounded-full" />
      </div>

      {/* Grid viewport */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {CERTIFICATES.map((cert, index) => {
          return (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="glass-card rounded-3xl p-6 border border-white/5 flex flex-col justify-between h-full relative overflow-hidden group hover:scale-[1.02] transition-all duration-300"
            >
              {/* Holographic light overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-out pointer-events-none" />

              <div>
                <div className="flex justify-between items-center mb-6">
                  <Award className={`w-8 h-8 ${cert.idNumber.includes("PENDING") ? "text-purple-400" : "text-cyan-400"}`} />
                  <ShieldCheck className="text-slate-500 w-5 h-5" />
                </div>

                <h3 className="text-white text-lg font-bold font-display leading-tight mb-2 group-hover:text-cyan-300 transition duration-300">
                  {cert.title}
                </h3>
                <p className="text-slate-400 text-[11px] font-semibold font-mono uppercase tracking-wider mb-4">
                  {cert.issuer}
                </p>

                <div className="flex flex-col gap-2.5 mt-4 border-t border-white/5 pt-4">
                  {cert.skills.map((skill, i) => (
                    <div key={i} className="flex gap-2 items-center text-xs text-slate-400 font-mono">
                      <CheckCircle2 size={12} className="text-cyan-500 flex-shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metadata verify tags */}
              <div className="flex flex-col gap-1 border-t border-white/5 pt-4 mt-6 text-[9px] font-mono text-slate-500">
                <div className="flex justify-between">
                  <span>ISSUED:</span>
                  <span className="text-slate-400">{cert.date}</span>
                </div>
                <div className="flex justify-between">
                  <span>ID:</span>
                  <span className="text-slate-400">{cert.idNumber}</span>
                </div>
              </div>

            </motion.div>
          );
        })}
      </div>

    </section>
  );
};

export default CertificateDeck;
