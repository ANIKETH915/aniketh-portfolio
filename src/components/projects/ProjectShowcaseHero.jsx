import { motion } from "framer-motion";

const ProjectShowcaseHero = () => (
  <div className="mb-14 md:mb-16 text-left max-w-4xl">
    <motion.p
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-3"
    >
      03 // Selected Work
    </motion.p>

    <motion.h2
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.08 }}
      className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black font-display tracking-tight leading-[1.1] mb-5"
    >
      Product-Grade{" "}
      <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-purple-500 bg-clip-text text-transparent">
        Engineering Showcase
      </span>
    </motion.h2>

    <motion.p
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.16 }}
      className="text-slate-400 text-base md:text-lg leading-relaxed max-w-3xl"
    >
      Three flagship projects spanning full-stack SaaS, AgriTech platforms, and AI-powered
      data systems — each built to solve real problems with production-ready engineering.
    </motion.p>

    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.28, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="mt-8 h-[2px] w-full max-w-md origin-left rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-transparent shadow-[0_0_20px_rgba(6,182,212,0.4)]"
    />
  </div>
);

export default ProjectShowcaseHero;
