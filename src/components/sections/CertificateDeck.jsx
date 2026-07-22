import { useState, useEffect, useRef, memo, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useSpotlight } from "@/hooks/useSpotlight";
import { useScrollLock } from "@/hooks/useScrollLock";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import {
  Award,
  ArrowRight,
  X,
  Search,
  Building2,
  Calendar,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import javaCert from "@/assets/images/certificates/java_programming_certificate.webp";
import mernCert from "@/assets/images/certificates/mern_stack_certificate.webp";
import mlNlpCert from "@/assets/images/certificates/machine_learning_nlp_certificate.webp";
import flutterflowCert from "@/assets/images/certificates/flutterflow_workshop_certificate.webp";
import googlePitchCert from "@/assets/images/certificates/google_pitch_night_certificate.webp";
import kgceHackathonCert from "@/assets/images/certificates/kgce_hackathon_certificate.webp";
import sapphireInternshipCert from "@/assets/images/certificates/sapphire_internship_certificate.webp";
import aiModelCompletionCert from "@/assets/images/certificates/ai_model_completion_certificate.webp";
import dataAnalyticsSqlCert from "@/assets/images/certificates/ata_analytics_sql_certificate.webp";

const loadTilt = () => import("react-parallax-tilt").then((m) => m.default || m);
const loadCountUp = () =>
  import("react-countup").then((m) => {
    const mod = m.default || m;
    return typeof mod === "object" && mod.default ? mod.default : mod;
  });

const CERTIFICATES = [
  {
    id: "mern_cert",
    title: "MERN Stack Development",
    issuer: "Success Classes of Engineering",
    image: mernCert,
    date: "2024 – 2025",
    description:
      "Full-stack web development across MongoDB, Express, React, and Node.js with integrated product delivery.",
    skills: ["React", "Node.js", "MongoDB", "Express"],
    category: "Technical Certifications",
    featured: true,
    glowColor: "rgba(123, 97, 255, 0.2)",
    accentColor: "#7B61FF",
  },
  {
    id: "ml_nlp_cert",
    title: "Machine Learning & NLP",
    issuer: "Success Classes of Engineering",
    image: mlNlpCert,
    date: "2025 – 2026",
    description:
      "Applied machine learning and natural language processing—models, tokenization, and text intelligence workflows.",
    skills: ["Python", "ML", "NLP", "Models"],
    category: "Technical Certifications",
    featured: true,
    glowColor: "rgba(0, 212, 255, 0.2)",
    accentColor: "#00D4FF",
  },
  {
    id: "sapphire_internship",
    title: "Software Developer Internship",
    issuer: "Sapphire Infocom",
    image: sapphireInternshipCert,
    date: "Aug – Nov 2025",
    description:
      "Full-stack internship covering MERN development, API integration, and database optimization in a production setting.",
    skills: ["MERN", "APIs", "SQL", "Team Dev"],
    category: "Internship",
    featured: true,
    glowColor: "rgba(0, 212, 255, 0.18)",
    accentColor: "#00D4FF",
  },
  {
    id: "java_cert",
    title: "Java Programming",
    issuer: "Success Classes of Engineering",
    image: javaCert,
    date: "2024 – 2025",
    description:
      "Core Java fundamentals including OOP, JDBC, Swing, Collections, and database connectivity.",
    skills: ["Java", "OOP", "JDBC", "Swing"],
    category: "Technical Certifications",
    featured: false,
    glowColor: "rgba(251, 146, 60, 0.16)",
    accentColor: "#fb923c",
  },
  {
    id: "data_analytics_sql",
    title: "Data Analytics with SQL",
    issuer: "Professional Training",
    image: dataAnalyticsSqlCert,
    date: "2025",
    description:
      "SQL-driven analytics for querying, transforming, and extracting insights from structured datasets.",
    skills: ["SQL", "Analytics", "Data"],
    category: "Technical Certifications",
    featured: false,
    glowColor: "rgba(52, 211, 153, 0.16)",
    accentColor: "#34d399",
  },
  {
    id: "ai_model_completion",
    title: "Build Your Own Generative AI Model",
    issuer: "NxtWave",
    image: aiModelCompletionCert,
    date: "Jan 2025",
    description:
      "Hands-on generative AI workshop covering model building fundamentals and practical project delivery.",
    skills: ["GenAI", "Python", "LLMs"],
    category: "Workshops",
    featured: false,
    glowColor: "rgba(123, 97, 255, 0.16)",
    accentColor: "#7B61FF",
  },
  {
    id: "flutterflow_workshop",
    title: "App Development with FlutterFlow",
    issuer: "SIGCE",
    image: flutterflowCert,
    date: "1 Jun 2026",
    description:
      "Hands-on application development workshop using FlutterFlow and modern rapid-build tooling.",
    skills: ["FlutterFlow", "UI", "No-code"],
    category: "Workshops",
    featured: false,
    glowColor: "rgba(236, 72, 153, 0.14)",
    accentColor: "#ec4899",
  },
  {
    id: "google_pitch",
    title: "Pitch Night — Google Student Ambassador",
    issuer: "Google Student Ambassador Program",
    image: googlePitchCert,
    date: "29 May 2026",
    description:
      "Participated in Pitch Night under the Google Student Ambassador Program, presenting product ideas to peers and mentors.",
    skills: ["Pitching", "Product", "Communication"],
    category: "Achievements",
    featured: false,
    glowColor: "rgba(251, 191, 36, 0.14)",
    accentColor: "#fbbf24",
  },
  {
    id: "kgce_hackathon",
    title: "KGCE Hackathon 2K25",
    issuer: "Konkan Gyanpeeth College of Engineering",
    image: kgceHackathonCert,
    date: "16 Sep 2025",
    description:
      "Competitive hackathon participation focused on rapid problem-solving and collaborative product building.",
    skills: ["Hackathon", "Teamwork", "Build"],
    category: "Hackathons",
    featured: false,
    glowColor: "rgba(248, 113, 113, 0.14)",
    accentColor: "#f87171",
  },
];

const FEATURED_CERTIFICATES = CERTIFICATES.filter((c) => c.featured);

const TABS = [
  "All",
  "Technical Certifications",
  "Internship",
  "Workshops",
  "Hackathons",
  "Achievements",
];

const BackgroundParticles = memo(function BackgroundParticles() {
  const particles = [
    { color: "bg-[#00D4FF]/20", size: 6, left: "8%", top: "12%", duration: 24 },
    { color: "bg-[#7B61FF]/25", size: 8, left: "85%", top: "20%", duration: 28 },
    { color: "bg-[#00D4FF]/15", size: 5, left: "15%", top: "68%", duration: 26 },
    { color: "bg-[#7B61FF]/20", size: 7, left: "80%", top: "72%", duration: 30 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 select-none runtime-anim">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${p.color} blur-[1.5px]`}
          style={{ width: p.size, height: p.size, left: p.left, top: p.top }}
          animate={{ y: [-20, 20, -20], x: [-12, 12, -12] }}
          transition={{ duration: p.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
});

const SpotlightCard = memo(function SpotlightCard({ cert, onClick, TiltComponent = null }) {
  const {
    ref: cardRef,
    isFocused,
    handleMouseMove,
    handleMouseEnter,
    handleMouseLeave,
  } = useSpotlight();

  const CardShell = TiltComponent || "div";
  const tiltProps = TiltComponent
    ? {
        glareEnable: true,
        glareMaxOpacity: 0.07,
        glareColor: "#ffffff",
        glarePosition: "all",
        glareBorderRadius: "22px",
        tiltMaxAngleX: 5,
        tiltMaxAngleY: 5,
        scale: 1.015,
        transitionSpeed: 1400,
        className: "w-full h-full",
      }
    : { className: "w-full h-full" };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className="select-none h-full"
    >
      <CardShell {...tiltProps}>
        <article
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={() => onClick(cert)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onClick(cert);
            }
          }}
          role="button"
          tabIndex={0}
          className="group relative flex flex-col h-full rounded-[22px] border border-white/[0.1] bg-[#111827]/60 backdrop-blur-xl overflow-hidden cursor-pointer transition-all duration-500 ease-out will-change-transform hover:-translate-y-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
          style={{
            borderColor: isFocused ? `${cert.accentColor}40` : undefined,
            boxShadow: isFocused
              ? `0 32px 72px -24px ${cert.glowColor}, 0 12px 32px -16px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08) inset`
              : "0 20px 52px -26px rgba(0,0,0,0.58), 0 0 0 1px rgba(255,255,255,0.045) inset",
          }}
        >
          <div
            className="absolute top-0 inset-x-0 h-[2px] z-20 opacity-75 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `linear-gradient(90deg, transparent, ${cert.accentColor}, #7B61FF, transparent)`,
            }}
          />

          <div
            className="absolute top-3.5 right-3.5 z-30 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-transform duration-300 will-change-transform group-hover:scale-110"
            style={{
              borderColor: `${cert.accentColor}50`,
              background: "rgba(11,18,32,0.8)",
              boxShadow: `0 0 22px ${cert.glowColor}`,
              color: cert.accentColor,
            }}
            aria-hidden
          >
            <Award size={15} strokeWidth={2.2} />
          </div>

          {isFocused && (
            <div
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background: `radial-gradient(300px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), ${cert.glowColor}, transparent 70%)`,
              }}
            />
          )}

          <div className="pointer-events-none absolute inset-0 z-[6] overflow-hidden">
            <div className="absolute inset-y-0 w-[45%] -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent -translate-x-[180%] group-hover:translate-x-[280%] transition-transform duration-[1100ms] ease-out will-change-transform" />
          </div>

          <div className="relative shrink-0 overflow-hidden aspect-[16/9.5] bg-[#0B1220]">
            <img
              src={cert.image}
              alt={`${cert.title} certificate`}
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.05]"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/45 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent" />
            <div
              className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
              style={{
                background: `linear-gradient(to top, ${cert.accentColor}14, transparent)`,
              }}
            />

            <span
              className="absolute bottom-3 left-3.5 z-10 text-[10px] font-mono uppercase tracking-[0.12em] px-2.5 py-1 rounded-full border backdrop-blur-md font-medium"
              style={{
                color: cert.accentColor,
                borderColor: `${cert.accentColor}45`,
                background: "rgba(11,18,32,0.78)",
                boxShadow: `0 0 16px ${cert.glowColor}`,
              }}
            >
              {cert.category.replace(" Certifications", "")}
            </span>

            <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/18 bg-[#0B1220]/85 backdrop-blur-md shadow-xl will-change-transform scale-90 group-hover:scale-100 transition-transform duration-300"
                style={{ boxShadow: `0 0 28px ${cert.glowColor}` }}
              >
                <Search className="w-4 h-4 text-[#00D4FF]" />
              </span>
            </span>
          </div>

          <div className="relative z-10 flex flex-1 flex-col min-h-0 p-4 sm:p-4.5">
            <h3 className="text-white text-[0.98rem] sm:text-[1.02rem] font-semibold font-display tracking-tight leading-snug mb-1.5 group-hover:text-[#00D4FF] transition-colors duration-300 pr-8">
              {cert.title}
            </h3>

            <div className="space-y-1.5 mb-3">
              <p className="flex items-start gap-2 text-[12.5px] text-slate-400 leading-snug">
                <Building2 size={13} className="mt-0.5 shrink-0 text-[#00D4FF]/80" />
                <span>{cert.issuer}</span>
              </p>
              <p className="flex items-center gap-2 text-[12px] text-slate-500 font-mono">
                <Calendar size={12} className="shrink-0 text-[#7B61FF]/80" />
                <span>{cert.date}</span>
              </p>
              {cert.credentialId && (
                <p className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
                  <ShieldCheck size={12} className="shrink-0 text-emerald-400/80" />
                  <span>ID: {cert.credentialId}</span>
                </p>
              )}
            </div>

            <p className="text-slate-400 text-[12.5px] leading-[1.5] mb-3 line-clamp-2">
              {cert.description}
            </p>

            {cert.skills?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-3.5">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[10px] font-mono text-slate-300/90 px-2 py-1 rounded-full border border-white/[0.09] bg-white/[0.035] transition-colors duration-300 group-hover:border-[#00D4FF]/25"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-auto pt-3 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClick(cert);
                }}
                aria-label={`View certificate: ${cert.title}`}
                className="w-full inline-flex items-center justify-center gap-2 py-2.2 rounded-[14px] text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 will-change-transform hover:brightness-110 hover:scale-[1.015] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                style={{
                  background: `linear-gradient(135deg, ${cert.accentColor}, #7B61FF)`,
                  boxShadow: `0 10px 28px -10px ${cert.glowColor}, 0 1px 0 rgba(255,255,255,0.12) inset`,
                }}
              >
                View Certificate
                <ArrowRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </div>
        </article>
      </CardShell>
    </motion.div>
  );
});

const CertificationsModal = ({
  isOpen,
  onClose,
  onCertClick,
  lightboxOpen = false,
  CountUpComponent = null,
  TiltComponent = null,
}) => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key !== "Escape") return;
      if (lightboxOpen) return;
      onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, isOpen, lightboxOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    document.documentElement.classList.add("cert-vault-open");
    scrollRef.current?.scrollTo?.({ top: 0 });

    let lenisInstance;
    let rafId;

    const initLenis = async () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      const { default: Lenis } = await import("lenis");
      const { triggerScrollActivity } = await import("@/hooks/scrollActivity");
      if (!scrollRef.current) return;

      lenisInstance = new Lenis({
        wrapper: scrollRef.current,
        duration: 0.85,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
      });

      lenisInstance.on("scroll", () => {
        triggerScrollActivity();
      });

      const raf = (time) => {
        lenisInstance.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    initLenis();

    return () => {
      document.documentElement.classList.remove("cert-vault-open");
      if (rafId) cancelAnimationFrame(rafId);
      if (lenisInstance) {
        lenisInstance.destroy();
      }
    };
  }, [isOpen]);

  const filteredCerts = CERTIFICATES.filter((cert) => {
    const matchesCategory = activeTab === "All" || cert.category === activeTab;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      cert.title.toLowerCase().includes(q) ||
      cert.issuer.toLowerCase().includes(q) ||
      cert.skills?.some((s) => s.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const handleCertClick = useCallback((cert) => {
    onCertClick(cert, filteredCerts);
  }, [onCertClick, filteredCerts]);

  const getCount = (tab) =>
    tab === "All"
      ? CERTIFICATES.length
      : CERTIFICATES.filter((c) => c.category === tab).length;

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <motion.div
      ref={scrollRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      data-lenis-prevent
      className="fixed inset-0 bg-[#020208]/82 backdrop-blur-[10px] z-[9999] overflow-y-auto overscroll-contain modal-scroll"
      role="dialog"
      aria-modal="true"
      aria-label="Certificate vault"
      style={{ WebkitOverflowScrolling: "touch" }}
    >
      <BackgroundParticles />

      <div className="px-4 sm:px-6 pt-10 sm:pt-12 pb-14 max-w-7xl mx-auto relative">
        <div className="flex justify-between items-start gap-4 mb-8 sm:mb-10 border-b border-white/[0.08] pb-6 sm:pb-8 relative z-10">
          <div className="min-w-0">
            <p className="section-eyebrow">07 // Credential Vault</p>
            <h2 className="section-title mt-1">All Certificates</h2>
            <div className="section-divider" />
            <p className="section-subtitle mt-1 max-w-2xl">
              A curated archive of verified learning, professional experience, and competitive
              achievements.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            onClick={onClose}
            className="p-2.5 rounded-[14px] bg-white/[0.04] border border-white/10 hover:border-[#00D4FF]/35 text-white/70 hover:text-white transition duration-300 cursor-pointer shrink-0"
            aria-label="Close vault"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 relative z-10">
          {[
            { label: "Total", value: CERTIFICATES.length },
            { label: "Technical", value: getCount("Technical Certifications") },
            { label: "Workshops", value: getCount("Workshops") },
            { label: "Internship", value: getCount("Internship") },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-[20px] border border-white/[0.09] bg-[#111827]/50 backdrop-blur-xl px-4 py-3.5 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.4),0_0_0_1px_rgba(255,255,255,0.03)_inset]"
            >
              <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 mb-1">
                {stat.label}
              </p>
              <p className="text-white text-xl font-semibold font-display tabular-nums">
                {CountUpComponent ? (
                  <CountUpComponent end={stat.value} duration={1.2} />
                ) : (
                  stat.value
                )}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 justify-between items-stretch lg:items-center mb-8 sm:mb-10 relative z-10">
          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-[20px] border border-white/[0.09] bg-[#0B1220]/55 shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset]">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative px-3 sm:px-3.5 py-2 text-[11px] font-semibold tracking-wide rounded-[14px] transition duration-300 cursor-pointer flex items-center gap-1.5 ${
                  activeTab === tab ? "text-[#00D4FF]" : "text-slate-400 hover:text-white"
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeArchiveTabIndicator"
                    className="absolute inset-0 bg-[#00D4FF]/12 border border-[#00D4FF]/30 rounded-[14px] -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span>
                  {tab === "All"
                    ? "All"
                    : tab.replace(" Certifications", "").replace("Technical ", "Tech ")}
                </span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[9px] font-mono ${
                    activeTab === tab
                      ? "bg-[#00D4FF]/15 text-[#00D4FF]"
                      : "bg-white/5 text-slate-500"
                  }`}
                >
                  {getCount(tab)}
                </span>
              </button>
            ))}
          </div>

          <div className="relative max-w-md w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by title, issuer, or skill…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-3 pl-11 pr-16 bg-[#111827]/55 border border-white/[0.09] rounded-[20px] focus:border-[#00D4FF]/45 focus:outline-none text-slate-300 placeholder-slate-500 text-sm transition duration-300 shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <motion.div
          key={`${activeTab}-${searchQuery}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-stretch relative z-10 mb-10 sm:mb-12"
        >
          {filteredCerts.map((cert) => (
            <SpotlightCard
              key={cert.id}
              cert={cert}
              TiltComponent={TiltComponent}
              onClick={handleCertClick}
            />
          ))}
        </motion.div>

        {filteredCerts.length === 0 && (
          <div className="py-16 sm:py-20 text-center relative z-10">
            <Award className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">No certificates match your search.</p>
          </div>
        )}

        <div className="border-t border-white/[0.07] pt-6 flex flex-col sm:flex-row justify-between items-center text-[11px] font-mono text-slate-500 gap-3 relative z-10">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck size={13} className="text-emerald-400" />
            Credential archive
          </span>
          <span>
            Showing {filteredCerts.length} of {CERTIFICATES.length}
          </span>
        </div>
      </div>
    </motion.div>,
    document.body
  );
};

const CertificateDeck = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCertIndex, setSelectedCertIndex] = useState(null);
  const [lightboxList, setLightboxList] = useState([]);
  const [TiltComponent, setTiltComponent] = useState(null);
  const [CountUpComponent, setCountUpComponent] = useState(null);

  useEffect(() => {
    // Warm all certificate WebP assets to prevent scroll decode stutters
    CERTIFICATES.forEach((cert) => {
      const img = new Image();
      img.decoding = "async";
      img.src = cert.image;
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    Promise.all([loadTilt(), loadCountUp()]).then(([Tilt, CountUp]) => {
      if (cancelled) return;
      setTiltComponent(() => Tilt);
      setCountUpComponent(() => CountUp);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleOpenLightbox = useCallback((cert, currentList) => {
    const list = currentList || FEATURED_CERTIFICATES;
    const index = list.findIndex((c) => c.id === cert.id);
    setLightboxList(list);
    setSelectedCertIndex(index !== -1 ? index : 0);
  }, []);

  const handleModalCertClick = useCallback((cert, filteredList) => {
    handleOpenLightbox(cert, filteredList);
  }, [handleOpenLightbox]);

  const lightboxOpen = selectedCertIndex !== null;
  useScrollLock(modalOpen || lightboxOpen);

  return (
    <section className="scroll-mt-28 section-y px-6 max-w-7xl mx-auto relative overflow-x-hidden">
      <div className="mb-8 sm:mb-10 text-left relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          07 // Credentials
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="section-title mt-1"
        >
          Continuous Learning
        </motion.h2>
        <div className="section-divider" />
        <p className="section-subtitle mt-1">
          Verified credentials that reflect deliberate growth across software engineering, AI, and
          real-world delivery.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10 sm:mb-12 relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        {[
          { label: "Credentials", value: CERTIFICATES.length, icon: Award },
          {
            label: "Technical",
            value: CERTIFICATES.filter((c) => c.category === "Technical Certifications").length,
            icon: Sparkles,
          },
          {
            label: "Internship",
            value: CERTIFICATES.filter((c) => c.category === "Internship").length,
            icon: Building2,
          },
          {
            label: "Events",
            value: CERTIFICATES.filter((c) =>
              ["Workshops", "Hackathons", "Achievements"].includes(c.category)
            ).length,
            icon: ShieldCheck,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-[20px] border border-white/[0.09] bg-[#111827]/45 backdrop-blur-xl px-4 py-3.5 flex items-center gap-3 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.4),0_0_0_1px_rgba(255,255,255,0.03)_inset] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00D4FF]/25 will-change-transform"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border border-[#00D4FF]/25 bg-[#00D4FF]/12 text-[#00D4FF]">
                <Icon size={15} />
              </div>
              <div>
                <p className="text-white text-lg font-semibold font-display tabular-nums leading-none mb-1">
                  {CountUpComponent ? (
                    <CountUpComponent
                      end={item.value}
                      duration={1.4}
                      enableScrollSpy
                      scrollSpyOnce
                    />
                  ) : (
                    item.value
                  )}
                </p>
                <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-slate-500">
                  {item.label}
                </p>
              </div>
            </div>
          );
        })}
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12 },
          },
        }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-stretch mb-12 relative z-10"
      >
        {FEATURED_CERTIFICATES.map((cert) => (
          <SpotlightCard
            key={cert.id}
            cert={cert}
            TiltComponent={TiltComponent}
            onClick={handleOpenLightbox}
          />
        ))}
      </motion.div>

      <div className="flex justify-center relative z-10">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="group relative inline-flex items-center gap-3 py-3.5 px-7 rounded-full border border-white/12 bg-[#111827]/60 backdrop-blur-xl text-white text-[11px] font-semibold uppercase tracking-[0.14em] cursor-pointer overflow-hidden transition-all duration-300 will-change-transform hover:border-[#00D4FF]/40 hover:shadow-[0_0_36px_rgba(0,212,255,0.14)] hover:-translate-y-0.5"
        >
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out will-change-transform" />
          <Award size={14} className="text-[#00D4FF]" />
          <span>View All Certificates</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#00D4FF] transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <CertificationsModal
            key="cert-vault"
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            onCertClick={handleModalCertClick}
            lightboxOpen={lightboxOpen}
            CountUpComponent={CountUpComponent}
            TiltComponent={TiltComponent}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightboxOpen && (
          <ImageLightbox
            images={lightboxList.map((c) => c.image)}
            initialIndex={selectedCertIndex}
            isOpen={lightboxOpen}
            onClose={() => setSelectedCertIndex(null)}
            title={lightboxList[selectedCertIndex]?.title}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default CertificateDeck;
