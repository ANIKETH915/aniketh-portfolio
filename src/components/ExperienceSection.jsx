import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Calendar,
  Check,
  Cloud,
  Shield,
  X,
  Award,
  MapPin,
} from "lucide-react";
import { SiReact, SiNodedotjs, SiExpress, SiMongodb } from "react-icons/si";
import sapphireInternshipCert from "../assets/sapphire_internship_certificate.jpeg";

const EXPERIENCE = {
  company: "Sapphire Infocom Private Limited",
  role: "Software Developer Intern",
  type: "Virtual Internship",
  location: "Remote",
  duration: "Aug – Nov 2025",
  period: "3 mo",
  summary:
    "Built and shipped a production-oriented MERN farm management platform—React UIs, secure APIs, cloud media, and role-based access for digital farm operations.",
  impact: [
    "Delivered a full-stack MERN farm platform end to end",
    "Hardened access with Google OAuth and RBAC",
    "Integrated Cloudinary for optimized media delivery",
  ],
};

const TECH_STACK = [
  { name: "React", icon: SiReact, color: "text-[#61DAFB]" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
  { name: "Express", icon: SiExpress, color: "text-white" },
  { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
  { name: "Cloudinary", icon: Cloud, color: "text-[#3448C5]" },
  { name: "OAuth", icon: Shield, color: "text-[#4285F4]" },
];

const CertificatePreview = ({ onOpen }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.15, duration: 0.45 }}
    className="relative w-full max-w-[220px] mx-auto lg:mx-0 lg:max-w-none"
  >
    <div className="absolute inset-3 bg-[#00D4FF]/20 blur-[24px] rounded-2xl pointer-events-none opacity-50 group-hover/cert:opacity-90 transition-opacity duration-400" />

    <button
      type="button"
      onClick={onOpen}
      aria-label="View internship certificate"
      className="group/cert relative w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 rounded-2xl text-left"
    >
      <div className="relative p-px rounded-2xl bg-gradient-to-br from-[#00D4FF]/40 via-white/10 to-[#7B61FF]/40 shadow-[0_10px_32px_-12px_rgba(0,212,255,0.3)] transition-all duration-400 will-change-transform group-hover/cert:shadow-[0_16px_40px_-10px_rgba(0,212,255,0.4)] group-hover/cert:-translate-y-1">
        <div className="relative rounded-[15px] bg-[#0B1220]/92 backdrop-blur-xl border border-white/[0.08] overflow-hidden">
          <div className="absolute top-2 left-2 z-20 inline-flex items-center gap-1 rounded-full border border-[#00D4FF]/30 bg-[#0B1220]/80 backdrop-blur-md px-2 py-0.5 text-[8px] font-mono uppercase tracking-wider text-[#00D4FF]">
            <Award size={9} />
            Cert
          </div>
          <img
            src={sapphireInternshipCert}
            alt="Sapphire Infocom Software Developer Internship Certificate"
            loading="lazy"
            className="w-full h-auto max-h-[160px] sm:max-h-[180px] object-cover object-top pointer-events-none transition-transform duration-600 will-change-transform group-hover/cert:scale-[1.03]"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/80 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>
      <span className="mt-2 block text-center text-[10px] font-medium text-slate-500 group-hover/cert:text-[#00D4FF] transition-colors">
        View certificate
      </span>
    </button>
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
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-8 bg-black/92 backdrop-blur-2xl"
          onClick={onClose}
        >
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            onClick={onClose}
            aria-label="Close certificate preview"
            className="absolute top-5 right-5 p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#00D4FF]/40 text-white/70 hover:text-white transition z-50 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </motion.button>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="relative w-full max-w-4xl max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-0 bg-[#00D4FF]/10 blur-[60px] rounded-full pointer-events-none" />
            <div className="relative p-px rounded-2xl bg-gradient-to-br from-[#00D4FF]/40 via-white/10 to-[#7B61FF]/40">
              <img
                src={sapphireInternshipCert}
                alt="Sapphire Infocom Software Developer Internship Certificate"
                className="max-h-[78vh] max-w-full w-auto object-contain rounded-[15px] border border-white/[0.08]"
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
  const [focused, setFocused] = useState(false);
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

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

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - left, y: e.clientY - top });
  };

  return (
    <section
      id="experience"
      className="scroll-mt-28 section-y px-6 max-w-7xl mx-auto relative overflow-x-hidden"
    >
      <div className="absolute top-[20%] right-[8%] w-64 h-64 bg-[#00D4FF]/[0.05] blur-[100px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-[15%] left-[5%] w-56 h-56 bg-[#7B61FF]/[0.05] blur-[90px] rounded-full -z-10 pointer-events-none" />

      <div className="mb-8 sm:mb-10 text-left">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          04 // Experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.06 }}
          className="section-title mt-1"
        >
          Professional Experience
        </motion.h2>
        <div className="section-divider" />
        <p className="section-subtitle mt-1 max-w-xl">
          Product delivery in a professional setting—full-stack features under real constraints.
        </p>
      </div>

      <div className="relative max-w-5xl mx-auto">
        <div
          className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-px hidden sm:block"
          aria-hidden
        >
          <div className="h-full w-full bg-gradient-to-b from-[#00D4FF]/50 via-[#7B61FF]/30 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative sm:pl-12"
        >
          <div className="absolute left-0 top-7 hidden sm:flex items-center justify-center z-20">
            <span className="relative flex h-7 w-7 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00D4FF] opacity-15" />
              <span
                className="relative flex h-3.5 w-3.5 rounded-full border-2 border-[#00D4FF] bg-[#0B1220]"
                style={{ boxShadow: "0 0 14px rgba(0,212,255,0.45)" }}
              />
            </span>
          </div>

          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setFocused(true)}
            onMouseLeave={() => setFocused(false)}
            className="group relative rounded-[22px] border border-white/[0.1] bg-[#111827]/60 backdrop-blur-xl overflow-hidden transition-all duration-400 will-change-transform hover:-translate-y-1"
            style={{
              borderColor: focused ? "rgba(0,212,255,0.35)" : undefined,
              boxShadow: focused
                ? "0 28px 64px -24px rgba(0,212,255,0.2), 0 0 0 1px rgba(255,255,255,0.06) inset"
                : "0 16px 40px -20px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04) inset",
            }}
          >
            <div
              className="absolute top-0 inset-x-0 h-px z-20 opacity-70 group-hover:opacity-100 transition-opacity"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #00D4FF, #7B61FF, transparent)",
              }}
            />

            {focused && (
              <div
                className="pointer-events-none absolute inset-0 z-[5]"
                style={{
                  background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(0,212,255,0.1), transparent 70%)`,
                }}
              />
            )}

            <div className="relative z-10 p-4 sm:p-5 lg:p-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
                {/* Content */}
                <div className="lg:col-span-8 min-w-0 flex flex-col gap-3.5">
                  {/* Header */}
                  <div className="flex items-start gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/30 bg-[#00D4FF]/10"
                      style={{ boxShadow: "0 0 20px rgba(0,212,255,0.12)" }}
                    >
                      <Building2
                        size={20}
                        className="text-[#00D4FF]"
                        strokeWidth={1.75}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                        <span className="inline-flex items-center rounded-full border border-[#00D4FF]/28 bg-[#00D4FF]/10 px-2 py-0.5 text-[9px] font-mono uppercase tracking-[0.1em] text-[#00D4FF]">
                          {EXPERIENCE.type}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[9px] text-slate-400">
                          <MapPin size={9} className="text-[#7B61FF]" />
                          {EXPERIENCE.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#00D4FF]/90 border border-[#00D4FF]/20 bg-[#00D4FF]/[0.06] px-2 py-0.5 rounded-full">
                          <Calendar size={10} />
                          {EXPERIENCE.duration}
                          <span className="text-slate-600">·</span>
                          <span className="text-slate-400">{EXPERIENCE.period}</span>
                        </span>
                      </div>
                      <h3 className="text-white text-lg sm:text-xl font-semibold font-display tracking-tight leading-snug mb-0.5 group-hover:text-[#00D4FF] transition-colors duration-300">
                        {EXPERIENCE.role}
                      </h3>
                      <p className="text-slate-300 text-[13px] font-medium">
                        {EXPERIENCE.company}
                      </p>
                    </div>
                  </div>

                  <p className="text-slate-400 text-[13px] sm:text-[13.5px] leading-[1.65]">
                    {EXPERIENCE.summary}
                  </p>

                  {/* Tech */}
                  <div className="flex flex-wrap gap-1.5">
                    {TECH_STACK.map((tech) => {
                      const Icon = tech.icon;
                      return (
                        <span
                          key={tech.name}
                          className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-1 rounded-full border border-white/[0.08] bg-white/[0.03] text-slate-300 transition-colors duration-300 hover:border-[#00D4FF]/35 hover:text-white"
                        >
                          <Icon className={`${tech.color} shrink-0`} size={11} />
                          {tech.name}
                        </span>
                      );
                    })}
                  </div>

                  {/* Impact — 3 lines only */}
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {EXPERIENCE.impact.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] px-2.5 py-2 text-slate-400 text-[12px] leading-snug"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10">
                          <Check
                            size={9}
                            className="text-emerald-400"
                            strokeWidth={2.5}
                          />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Certificate */}
                <div className="lg:col-span-4 flex flex-col justify-center lg:border-l lg:border-white/[0.06] lg:pl-5">
                  <CertificatePreview onOpen={openLightbox} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="hidden sm:flex items-center gap-2.5 mt-5 pl-1">
          <span className="h-2 w-2 rounded-full border border-white/20 bg-[#0B1220]" />
          <span className="text-[9px] font-mono uppercase tracking-[0.14em] text-slate-600">
            Open to opportunities
          </span>
        </div>
      </div>

      <CertificateLightbox isOpen={lightboxOpen} onClose={closeLightbox} />
    </section>
  );
};

export default ExperienceSection;
