import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Calendar, Check, Cloud, Code2, Shield, X } from "lucide-react";
import { SiReact, SiNodedotjs, SiExpress, SiMongodb } from "react-icons/si";
import sapphireInternshipCert from "../assets/sapphire_internship_certificate.jpeg";

const EXPERIENCE = {
  company: "Sapphire Infocom Private Limited",
  role: "Software Developer Intern (Virtual)",
  duration: "Aug 2025 – Nov 2025",
  summary: [
    "Virtual internship focused on building a production-grade MERN farm management platform for scalable digital farm operations.",
    "Delivered responsive React interfaces, secure REST APIs, Cloudinary media integration, Google OAuth, and role-based access control.",
  ],
  highlights: [
    "Developed a full-stack MERN-based farm management system that improved digital record management.",
    "Built responsive user interfaces using React.js.",
    "Developed secure REST APIs using Node.js and Express.js.",
    "Integrated MongoDB for scalable database management.",
    "Optimized media storage using Cloudinary.",
    "Implemented Google OAuth authentication.",
    "Added Role-Based Access Control (RBAC) for secure user access.",
  ],
};

const TECH_STACK = [
  { name: "React.js", icon: SiReact, color: "text-[#61DAFB]" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
  { name: "Express.js", icon: SiExpress, color: "text-white" },
  { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
  { name: "Cloudinary", icon: Cloud, color: "text-[#3448C5]" },
  { name: "Google OAuth", icon: Shield, color: "text-[#4285F4]" },
  { name: "REST APIs", icon: Code2, color: "text-cyan-400" },
];

const BG_PARTICLES = [
  { color: "bg-cyan-400/15", size: 3, left: "12%", top: "20%", duration: 24 },
  { color: "bg-purple-400/20", size: 4, left: "88%", top: "30%", duration: 28 },
  { color: "bg-cyan-500/10", size: 2, left: "75%", top: "70%", duration: 22 },
  { color: "bg-purple-500/15", size: 3, left: "20%", top: "75%", duration: 26 },
];

const CertificatePreview = ({ onOpen }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.3, duration: 0.5 }}
    className="order-2 sm:order-none relative max-sm:mx-auto max-sm:mb-5 max-sm:w-full max-sm:max-w-[260px] sm:absolute sm:top-0 sm:right-0 sm:w-[240px] md:w-[250px] z-10"
  >
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      className="relative"
    >
      <div className="absolute inset-3 bg-cyan-500/20 blur-[24px] rounded-xl pointer-events-none opacity-70 group-hover/cert:opacity-100 transition-opacity duration-500" />
      <div className="absolute inset-1 bg-purple-500/15 blur-[18px] rounded-xl pointer-events-none" />

      <button
        type="button"
        onClick={onOpen}
        aria-label="View internship certificate"
        className="group/cert relative w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 rounded-xl"
      >
        <div className="relative p-[1px] rounded-xl bg-gradient-to-br from-cyan-500/30 via-white/10 to-purple-500/30 shadow-[0_10px_32px_-10px_rgba(6,182,212,0.25)] transition-all duration-500 group-hover/cert:shadow-[0_16px_44px_-8px_rgba(6,182,212,0.4),0_12px_36px_-8px_rgba(168,85,247,0.2)] group-hover/cert:-translate-y-1 group-hover/cert:from-cyan-500/45 group-hover/cert:to-purple-500/35">
          <div className="relative rounded-[11px] bg-[#03030b]/90 backdrop-blur-xl border border-white/[0.08] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.04] via-transparent to-purple-500/[0.06] pointer-events-none z-10" />
            <img
              src={sapphireInternshipCert}
              alt="Sapphire Infocom Software Developer Internship Certificate"
              loading="lazy"
              className="w-full h-auto object-cover pointer-events-none"
              draggable={false}
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.06] rounded-[11px] pointer-events-none z-10" />
          </div>
        </div>
        <span className="block mt-2 text-center text-[9px] font-mono uppercase tracking-widest text-slate-500 group-hover/cert:text-cyan-400 transition-colors duration-300">
          Click to view
        </span>
      </button>
    </motion.div>
  </motion.div>
);

const CertificateLightbox = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          data-lenis-prevent
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-2xl"
          onClick={onClose}
        >
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            aria-label="Close certificate preview"
            className="absolute top-5 right-5 sm:top-6 sm:right-6 p-3 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/40 text-white/70 hover:text-white transition duration-300 z-50 cursor-pointer"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>

          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative w-full max-w-4xl max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-0 bg-cyan-500/10 blur-[60px] rounded-full pointer-events-none" />
            <div className="absolute inset-0 bg-purple-500/10 blur-[50px] rounded-full pointer-events-none translate-x-8" />

            <div className="relative p-[1px] rounded-2xl bg-gradient-to-br from-cyan-500/30 via-white/10 to-purple-500/30 shadow-[0_0_80px_rgba(6,182,212,0.2)]">
              <img
                src={sapphireInternshipCert}
                alt="Sapphire Infocom Software Developer Internship Certificate"
                className="max-h-[78vh] max-w-full w-auto object-contain rounded-[15px] border border-white/[0.08] shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
                draggable={false}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const ExperienceSection = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (lightboxOpen) {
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
  }, [lightboxOpen]);

  const openLightbox = () => setLightboxOpen(true);
  const closeLightbox = () => setLightboxOpen(false);

  return (
    <section id="experience" className="scroll-mt-28 py-24 px-6 max-w-7xl mx-auto relative select-none overflow-hidden">
      {/* Ambient background */}
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-cyan-500/5 blur-[120px] rounded-full -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-purple-500/5 blur-[120px] rounded-full -z-10 animate-pulse-slow" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {BG_PARTICLES.map((p, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${p.color} blur-[1px]`}
            style={{ width: p.size, height: p.size, left: p.left, top: p.top }}
            animate={{ y: [-16, 16, -16], x: [-10, 10, -10], opacity: [0.25, 0.65, 0.25] }}
            transition={{ duration: p.duration, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Section Header */}
      <div className="mb-16 text-center">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-2"
        >
          04 // Experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white text-4xl md:text-5xl font-black font-display tracking-tight uppercase"
        >
          Experience
        </motion.h2>
        <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-purple-500 mt-4 mx-auto rounded-full" />
      </div>

      {/* Featured Experience Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1000px] mx-auto"
      >
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="group relative p-[1px] rounded-[28px] overflow-hidden hover:shadow-[0_30px_80px_-20px_rgba(6,182,212,0.22)] transition-shadow duration-500"
        >
          {/* Glowing gradient border */}
          <div className="absolute inset-0 rounded-[28px] bg-gradient-to-r from-cyan-500/30 via-purple-500/20 to-cyan-500/30 opacity-60 group-hover:opacity-100 transition-opacity duration-700 project-gradient-border" />

          <div className="relative rounded-[27px] bg-[#03030b]/80 border border-white/[0.06] backdrop-blur-2xl overflow-hidden p-6 sm:p-8 md:p-10">
            <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/5 blur-[80px] rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/5 blur-[70px] rounded-full pointer-events-none" />
            <div className="absolute inset-0 rounded-[27px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-cyan-500/[0.03] via-transparent to-purple-500/[0.04]" />

            {/* Magazine-style flow — single certificate, text wraps then full width below */}
            <div className="relative flex flex-col sm:block">
              <CertificatePreview onOpen={openLightbox} />

              {/* Header + description — wrap beside certificate on sm+ */}
              <div className="order-1 sm:order-none sm:pr-[270px] md:pr-[290px] sm:min-h-[300px]">
              {/* Header */}
              <div className="flex items-start gap-4 md:gap-5 mb-4">
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 18 }}
                  className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-500/25 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(6,182,212,0.15)]"
                >
                  <Building2 size={28} className="text-cyan-400 md:w-8 md:h-8" strokeWidth={1.75} />
                </motion.div>

                <div className="min-w-0 flex-1">
                  <motion.h3
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-white text-2xl sm:text-3xl font-black font-display tracking-tight leading-tight mb-2 group-hover:text-cyan-50 transition-colors duration-300"
                  >
                    {EXPERIENCE.company}
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25, duration: 0.5 }}
                    className="text-slate-400 text-sm sm:text-base font-semibold mb-3"
                  >
                    {EXPERIENCE.role}
                  </motion.p>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                    className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-cyan-400 border border-cyan-500/25 bg-cyan-500/[0.06] px-3.5 py-1.5 rounded-full"
                  >
                    <Calendar size={12} />
                    {EXPERIENCE.duration}
                  </motion.span>
                </div>
              </div>

              {/* Description — wraps beside certificate, continues full width below */}
              <div className="mb-6 space-y-3">
                {EXPERIENCE.summary.map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.32 + i * 0.06, duration: 0.5 }}
                    className="text-slate-400 text-sm sm:text-base leading-relaxed"
                  >
                    {line}
                  </motion.p>
                ))}
              </div>
              </div>

              {/* Full-width content below certificate */}
              <div className="order-3 sm:order-none">
                {/* Achievements */}
                <div className="mb-8">
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-4">
                    Key Achievements
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                    {EXPERIENCE.highlights.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                        className="flex items-start gap-2.5 text-slate-400 text-sm leading-relaxed group/item"
                      >
                        <motion.span
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.15 + i * 0.05, type: "spring", stiffness: 400, damping: 15 }}
                          className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center shrink-0 mt-0.5 group-hover/item:border-emerald-400/40 group-hover/item:shadow-[0_0_10px_rgba(16,185,129,0.2)] transition-all duration-300"
                        >
                          <Check size={11} className="text-emerald-400" strokeWidth={2.5} />
                        </motion.span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Tech stack */}
                <div className="border-t border-white/5 pt-6">
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-3">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {TECH_STACK.map((tech, i) => {
                      const Icon = tech.icon;
                      return (
                        <motion.span
                          key={tech.name}
                          initial={{ opacity: 0, scale: 0.88, y: 8 }}
                          whileInView={{ opacity: 1, scale: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.12 + i * 0.05, duration: 0.35, ease: "easeOut" }}
                          whileHover={{ scale: 1.05, y: -2 }}
                          className="inline-flex items-center gap-1.5 text-[10px] font-mono px-3 py-1.5 rounded-full border border-white/[0.06] bg-white/[0.02] text-slate-300 transition-all duration-300 hover:border-cyan-500/30 hover:bg-cyan-500/[0.06] hover:text-white hover:shadow-[0_0_12px_rgba(6,182,212,0.12)] cursor-default"
                        >
                          <Icon className={`${tech.color} shrink-0`} size={12} />
                          <span>{tech.name}</span>
                        </motion.span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <CertificateLightbox isOpen={lightboxOpen} onClose={closeLightbox} />
    </section>
  );
};

export default ExperienceSection;
