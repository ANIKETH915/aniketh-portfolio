import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Calendar,
  Check,
  Cloud,
  Code2,
  Shield,
  X,
  Award,
  Sparkles,
  MapPin,
} from "lucide-react";
import { SiReact, SiNodedotjs, SiExpress, SiMongodb } from "react-icons/si";
import sapphireInternshipCert from "../assets/sapphire_internship_certificate.jpeg";

const EXPERIENCE = {
  company: "Sapphire Infocom Private Limited",
  role: "Software Developer Intern",
  type: "Virtual Internship",
  location: "Remote",
  duration: "Aug 2025 – Nov 2025",
  period: "3 months",
  summary:
    "Built a production-oriented MERN farm management platform—shipping responsive React interfaces, secure REST APIs, cloud media, and authenticated role-based access for digital farm operations.",
  responsibilities: [
    "Owned end-to-end feature delivery across React frontend and Node/Express APIs",
    "Designed MongoDB data models for scalable farm record management",
    "Integrated Cloudinary for optimized media storage and delivery",
    "Implemented Google OAuth and Role-Based Access Control (RBAC)",
  ],
  achievements: [
    "Delivered a full-stack MERN farm management system for digital operations",
    "Shipped responsive React interfaces ready for real user workflows",
    "Hardened API access with OAuth and RBAC security layers",
    "Improved media handling with Cloudinary-backed storage",
  ],
  skillsGained: [
    "Full-stack MERN delivery",
    "API design & security",
    "OAuth / RBAC",
    "Cloud media pipelines",
    "Production debugging",
  ],
};

const TECH_STACK = [
  { name: "React.js", icon: SiReact, color: "text-[#61DAFB]" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
  { name: "Express.js", icon: SiExpress, color: "text-white" },
  { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
  { name: "Cloudinary", icon: Cloud, color: "text-[#3448C5]" },
  { name: "Google OAuth", icon: Shield, color: "text-[#4285F4]" },
  { name: "REST APIs", icon: Code2, color: "text-[#00D4FF]" },
];

const BG_PARTICLES = [
  { color: "bg-[#00D4FF]/20", size: 3, left: "12%", top: "18%", duration: 24 },
  { color: "bg-[#7B61FF]/20", size: 4, left: "88%", top: "28%", duration: 28 },
  { color: "bg-[#00D4FF]/12", size: 2, left: "75%", top: "72%", duration: 22 },
  { color: "bg-[#7B61FF]/15", size: 3, left: "18%", top: "78%", duration: 26 },
];

const CertificatePreview = ({ onOpen }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.2, duration: 0.5 }}
    className="relative w-full max-w-[280px] mx-auto lg:mx-0 lg:max-w-none"
  >
    <div className="absolute inset-4 bg-[#00D4FF]/20 blur-[28px] rounded-2xl pointer-events-none opacity-60 group-hover/cert:opacity-100 transition-opacity duration-500" />
    <div className="absolute inset-2 bg-[#7B61FF]/15 blur-[20px] rounded-2xl pointer-events-none" />

    <button
      type="button"
      onClick={onOpen}
      aria-label="View internship certificate"
      className="group/cert relative w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 rounded-2xl text-left"
    >
      <div className="relative p-[1px] rounded-2xl bg-gradient-to-br from-[#00D4FF]/40 via-white/10 to-[#7B61FF]/40 shadow-[0_12px_40px_-12px_rgba(0,212,255,0.3)] transition-all duration-500 group-hover/cert:shadow-[0_20px_48px_-10px_rgba(0,212,255,0.4)] group-hover/cert:-translate-y-1">
        <div className="relative rounded-[15px] bg-[#0B1220]/90 backdrop-blur-xl border border-white/[0.08] overflow-hidden">
          <div className="absolute top-2.5 left-2.5 z-20 inline-flex items-center gap-1 rounded-full border border-[#00D4FF]/30 bg-[#0B1220]/80 backdrop-blur-md px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider text-[#00D4FF]">
            <Award size={10} />
            Certificate
          </div>
          <img
            src={sapphireInternshipCert}
            alt="Sapphire Infocom Software Developer Internship Certificate"
            loading="lazy"
            className="w-full h-auto object-cover pointer-events-none transition-transform duration-700 group-hover/cert:scale-[1.03]"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/80 via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.06] rounded-[15px] pointer-events-none" />
        </div>
      </div>
      <span className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-500 group-hover/cert:text-[#00D4FF] transition-colors duration-300">
        View certificate
        <Sparkles size={11} className="opacity-70" />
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
            className="absolute top-5 right-5 sm:top-6 sm:right-6 p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#00D4FF]/40 text-white/70 hover:text-white transition duration-300 z-50 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </motion.button>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative w-full max-w-4xl max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-0 bg-[#00D4FF]/10 blur-[60px] rounded-full pointer-events-none" />
            <div className="absolute inset-0 bg-[#7B61FF]/10 blur-[50px] rounded-full pointer-events-none translate-x-8" />

            <div className="relative p-[1px] rounded-2xl bg-gradient-to-br from-[#00D4FF]/35 via-white/10 to-[#7B61FF]/35 shadow-[0_0_80px_rgba(0,212,255,0.18)]">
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
      className="scroll-mt-28 py-24 sm:py-28 px-6 max-w-7xl mx-auto relative overflow-x-hidden"
    >
      <div className="absolute top-[18%] right-[10%] w-80 h-80 bg-[#00D4FF]/[0.05] blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-[15%] left-[5%] w-72 h-72 bg-[#7B61FF]/[0.06] blur-[110px] rounded-full -z-10 pointer-events-none" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {BG_PARTICLES.map((p, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${p.color} blur-[1px]`}
            style={{ width: p.size, height: p.size, left: p.left, top: p.top }}
            animate={{
              y: [-14, 14, -14],
              x: [-8, 8, -8],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="mb-12 sm:mb-16 text-left">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          04 // Experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="section-title"
        >
          Professional Journey
        </motion.h2>
        <div className="section-divider" />
        <p className="section-subtitle">
          Real product delivery in a professional setting—shipping full-stack features under production constraints.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative max-w-5xl mx-auto">
        {/* Vertical rail */}
        <div
          className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-px hidden sm:block"
          aria-hidden
        >
          <div className="h-full w-full bg-gradient-to-b from-[#00D4FF]/50 via-[#7B61FF]/35 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative sm:pl-12"
        >
          {/* Timeline node */}
          <div className="absolute left-0 top-8 hidden sm:flex items-center justify-center z-20">
            <span className="relative flex h-8 w-8 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00D4FF] opacity-20" />
              <span
                className="relative flex h-4 w-4 rounded-full border-2 border-[#00D4FF] bg-[#0B1220]"
                style={{ boxShadow: "0 0 16px rgba(0,212,255,0.45)" }}
              />
            </span>
          </div>

          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setFocused(true)}
            onMouseLeave={() => setFocused(false)}
            className="group relative rounded-[24px] border border-white/[0.1] bg-[#111827]/55 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:-translate-y-1"
            style={{
              borderColor: focused ? "rgba(0,212,255,0.35)" : undefined,
              boxShadow: focused
                ? "0 32px 72px -24px rgba(0,212,255,0.22), 0 0 0 1px rgba(255,255,255,0.06) inset"
                : "0 20px 48px -24px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04) inset",
            }}
          >
            {/* Accent rail */}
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
                  background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(0,212,255,0.12), transparent 70%)`,
                }}
              />
            )}

            <div className="absolute -top-20 -right-16 w-56 h-56 rounded-full bg-[#00D4FF]/[0.07] blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-24 -left-16 w-48 h-48 rounded-full bg-[#7B61FF]/[0.07] blur-[70px] pointer-events-none" />

            {/* Soft light sweep */}
            <div className="pointer-events-none absolute inset-0 z-[6] overflow-hidden">
              <div className="absolute inset-y-0 w-[35%] -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -translate-x-[180%] group-hover:translate-x-[300%] transition-transform duration-[1100ms] ease-out" />
            </div>

            <div className="relative z-10 p-6 sm:p-8 lg:p-9">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                {/* Main story */}
                <div className="lg:col-span-8 flex flex-col min-w-0">
                  <div className="flex items-start gap-4 mb-5">
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#00D4FF]/30 bg-[#00D4FF]/10"
                      style={{ boxShadow: "0 0 24px rgba(0,212,255,0.15)" }}
                    >
                      <Building2
                        size={26}
                        className="text-[#00D4FF]"
                        strokeWidth={1.75}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="inline-flex items-center rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.12em] text-[#00D4FF]">
                          {EXPERIENCE.type}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-slate-400">
                          <MapPin size={10} className="text-[#7B61FF]" />
                          {EXPERIENCE.location}
                        </span>
                      </div>
                      <h3 className="text-white text-xl sm:text-2xl font-semibold font-display tracking-tight leading-tight mb-1 group-hover:text-[#00D4FF] transition-colors duration-300">
                        {EXPERIENCE.role}
                      </h3>
                      <p className="text-slate-300 text-sm sm:text-[15px] font-medium mb-3">
                        {EXPERIENCE.company}
                      </p>
                      <span className="inline-flex items-center gap-2 text-[11px] font-mono text-[#00D4FF]/90 border border-[#00D4FF]/25 bg-[#00D4FF]/[0.06] px-3 py-1.5 rounded-full">
                        <Calendar size={12} />
                        {EXPERIENCE.duration}
                        <span className="text-slate-600">·</span>
                        <span className="text-slate-400">{EXPERIENCE.period}</span>
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-400 text-[14px] sm:text-[15px] leading-[1.8] mb-6">
                    {EXPERIENCE.summary}
                  </p>

                  {/* Tech stack */}
                  <div className="mb-7">
                    <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 mb-3">
                      Technologies Used
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {TECH_STACK.map((tech) => {
                        const Icon = tech.icon;
                        return (
                          <span
                            key={tech.name}
                            className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] text-slate-300 transition-all duration-300 hover:border-[#00D4FF]/35 hover:text-white hover:bg-[#00D4FF]/[0.08]"
                          >
                            <Icon className={`${tech.color} shrink-0`} size={13} />
                            {tech.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div className="mb-7">
                    <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 mb-3">
                      Responsibilities
                    </p>
                    <ul className="space-y-2.5">
                      {EXPERIENCE.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-slate-400 text-[13.5px] leading-relaxed"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF] shadow-[0_0_6px_rgba(0,212,255,0.6)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievements */}
                  <div className="mb-7">
                    <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 mb-3">
                      Key Achievements
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {EXPERIENCE.achievements.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-slate-400 text-[13px] leading-relaxed transition-colors duration-300 hover:border-emerald-500/25 hover:bg-emerald-500/[0.04]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10">
                            <Check
                              size={11}
                              className="text-emerald-400"
                              strokeWidth={2.5}
                            />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills gained */}
                  <div className="pt-5 border-t border-white/[0.07] mt-auto">
                    <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 mb-3">
                      Skills Gained
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {EXPERIENCE.skillsGained.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-[#7B61FF]/25 bg-[#7B61FF]/10 px-2.5 py-1 text-[11px] font-medium text-[#c4b5fd]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Certificate column */}
                <div className="lg:col-span-4 flex flex-col justify-start lg:pt-2">
                  <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 mb-3 text-center lg:text-left">
                    Credential
                  </p>
                  <CertificatePreview onOpen={openLightbox} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Timeline end cap */}
        <div className="hidden sm:flex items-center gap-3 mt-6 pl-0 sm:pl-1">
          <span className="h-2.5 w-2.5 rounded-full border border-white/20 bg-[#0B1220]" />
          <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-600">
            Growing · Open to opportunities
          </span>
        </div>
      </div>

      <CertificateLightbox isOpen={lightboxOpen} onClose={closeLightbox} />
    </section>
  );
};

export default ExperienceSection;
