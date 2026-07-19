import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";
import CountUpImport from "react-countup";
import {
  Award,
  ArrowRight,
  X,
  Search,
  ArrowLeft,
  Building2,
  Calendar,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const CountUp =
  typeof CountUpImport === "object" && CountUpImport.default
    ? CountUpImport.default
    : CountUpImport;

import javaCert from "../assets/java_programming_certificate.jpeg";
import mernCert from "../assets/mern_stack_certificate.jpeg";
import mlNlpCert from "../assets/machine_learning_nlp_certificate.jpeg";
import flutterflowCert from "../assets/flutterflow_workshop_certificate.jpeg";
import googlePitchCert from "../assets/google_pitch_night_certificate.jpeg";
import kgceHackathonCert from "../assets/kgce_hackathon_certificate.jpeg";
import sapphireInternshipCert from "../assets/sapphire_internship_certificate.jpeg";
import aiModelCompletionCert from "../assets/ai_model_completion_certificate.jpeg";
import dataAnalyticsSqlCert from "../assets/ata_analytics_sql_certificate.jpeg";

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

const TABS = [
  "All",
  "Technical Certifications",
  "Internship",
  "Workshops",
  "Hackathons",
  "Achievements",
];

const BackgroundParticles = () => {
  const particles = [
    { color: "bg-[#00D4FF]/20", size: 6, left: "8%", top: "12%", duration: 24 },
    { color: "bg-[#7B61FF]/25", size: 8, left: "85%", top: "20%", duration: 28 },
    { color: "bg-[#00D4FF]/15", size: 5, left: "15%", top: "68%", duration: 26 },
    { color: "bg-[#7B61FF]/20", size: 7, left: "80%", top: "72%", duration: 30 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 select-none">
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
};

const SpotlightCard = ({ cert, onClick, compact = false }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - left, y: e.clientY - top });
  };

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
      className="h-full select-none"
    >
      <Tilt
        glareEnable
        glareMaxOpacity={0.07}
        glareColor="#ffffff"
        glarePosition="all"
        glareBorderRadius="22px"
        tiltMaxAngleX={5}
        tiltMaxAngleY={5}
        scale={1.015}
        transitionSpeed={1400}
        className="h-full"
      >
        <article
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsFocused(true)}
          onMouseLeave={() => setIsFocused(false)}
          onClick={() => onClick(cert)}
          className="group relative h-full min-h-[460px] flex flex-col rounded-[22px] border border-white/[0.1] bg-[#111827]/60 backdrop-blur-xl overflow-hidden cursor-pointer transition-all duration-500 ease-out will-change-transform hover:-translate-y-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
          style={{
            borderColor: isFocused ? `${cert.accentColor}40` : undefined,
            boxShadow: isFocused
              ? `0 32px 72px -24px ${cert.glowColor}, 0 12px 32px -16px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08) inset`
              : "0 20px 52px -26px rgba(0,0,0,0.58), 0 0 0 1px rgba(255,255,255,0.045) inset",
          }}
        >
          {/* Prestige top rail */}
          <div
            className="absolute top-0 inset-x-0 h-[2px] z-20 opacity-75 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `linear-gradient(90deg, transparent, ${cert.accentColor}, #7B61FF, transparent)`,
            }}
          />

          {/* Corner seal */}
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
              className="pointer-events-none absolute inset-0 z-[5]"
              style={{
                background: `radial-gradient(300px circle at ${coords.x}px ${coords.y}px, ${cert.glowColor}, transparent 70%)`,
              }}
            />
          )}

          {/* Soft light sweep */}
          <div className="pointer-events-none absolute inset-0 z-[6] overflow-hidden">
            <div className="absolute inset-y-0 w-[45%] -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent -translate-x-[180%] group-hover:translate-x-[280%] transition-transform duration-[1100ms] ease-out will-change-transform" />
          </div>

          {/* Certificate preview */}
          <div
            className={`relative shrink-0 overflow-hidden ${compact ? "h-[180px]" : "h-[200px] sm:h-[210px]"}`}
          >
            <img
              src={cert.image}
              alt={`${cert.title} certificate`}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.05]"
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

          {/* Content */}
          <div className="relative z-10 flex flex-col flex-1 p-5 sm:p-6">
            <h3 className="text-white text-[1.05rem] font-semibold font-display tracking-tight leading-snug mb-3 group-hover:text-[#00D4FF] transition-colors duration-300 pr-8">
              {cert.title}
            </h3>

            <div className="space-y-2 mb-4">
              <p className="flex items-start gap-2 text-[12.5px] text-slate-400 leading-snug">
                <Building2
                  size={13}
                  className="mt-0.5 shrink-0 text-[#00D4FF]/80"
                />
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

            <p className="text-slate-400 text-[13px] leading-[1.65] mb-4 line-clamp-2">
              {cert.description}
            </p>

            {cert.skills?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-5">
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

            <div className="mt-auto pt-4 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClick(cert);
                }}
                aria-label={`View certificate: ${cert.title}`}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-[14px] text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 will-change-transform hover:brightness-110 hover:scale-[1.015] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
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
      </Tilt>
    </motion.div>
  );
};

const CertificationsModal = ({ isOpen, onClose, onCertClick }) => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const filteredCerts = CERTIFICATES.filter((cert) => {
    const matchesCategory = activeTab === "All" || cert.category === activeTab;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      cert.title.toLowerCase().includes(q) ||
      cert.issuer.toLowerCase().includes(q) ||
      cert.skills?.some((s) => s.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const getCount = (tab) =>
    tab === "All"
      ? CERTIFICATES.length
      : CERTIFICATES.filter((c) => c.category === tab).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      data-lenis-prevent
      className="fixed inset-0 bg-[#0B1220]/96 backdrop-blur-2xl z-[9999] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Certificate vault"
    >
      <BackgroundParticles />

      <div className="min-h-screen px-5 sm:px-6 pt-32 sm:pt-36 pb-14 max-w-7xl mx-auto relative">
        <div className="flex justify-between items-start gap-4 mb-10 border-b border-white/[0.08] pb-8 relative z-10">
          <div>
            <p className="section-eyebrow">06 // Credential Vault</p>
            <h2 className="section-title mt-1">All Certificates</h2>
            <div className="section-divider" />
            <p className="section-subtitle mt-1">
              A curated archive of verified learning, professional experience, and competitive achievements.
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

        {/* Compact credibility strip */}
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
                <CountUp end={stat.value} duration={1.2} />
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-5 justify-between items-stretch lg:items-center mb-10 relative z-10">
          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-[20px] border border-white/[0.09] bg-[#0B1220]/55 shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset]">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative px-3.5 py-2 text-[11px] font-semibold tracking-wide rounded-[14px] transition duration-300 cursor-pointer flex items-center gap-1.5 ${
                  activeTab === tab
                    ? "text-[#00D4FF]"
                    : "text-slate-400 hover:text-white"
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
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 relative z-10 mb-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert) => (
              <SpotlightCard
                key={cert.id}
                cert={cert}
                compact
                onClick={(c) => onCertClick(c, filteredCerts)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredCerts.length === 0 && (
          <div className="py-20 text-center relative z-10">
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
    </motion.div>
  );
};

const Lightbox = ({ certList, initialIndex, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [zoomScale, setZoomScale] = useState(1);
  const cert = certList[activeIndex];

  const [touchStartDist, setTouchStartDist] = useState(null);
  const [initialScale, setInitialScale] = useState(1);

  const handlePrev = useCallback(
    (e) => {
      e?.stopPropagation();
      setZoomScale(1);
      setActiveIndex((prev) => (prev === 0 ? certList.length - 1 : prev - 1));
    },
    [certList.length]
  );

  const handleNext = useCallback(
    (e) => {
      e?.stopPropagation();
      setZoomScale(1);
      setActiveIndex((prev) => (prev === certList.length - 1 ? 0 : prev + 1));
    },
    [certList.length]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, handlePrev, handleNext]);

  const handleWheel = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setZoomScale((prev) => {
      const next = prev - e.deltaY * 0.0015;
      return Math.min(Math.max(next, 1), 3);
    });
  };

  const handleTouchStart = (e) => {
    if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      setTouchStartDist(dist);
      setInitialScale(zoomScale);
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 2 && touchStartDist) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      setZoomScale(Math.min(Math.max(initialScale * (dist / touchStartDist), 1), 3));
    }
  };

  const handleTouchEnd = () => setTouchStartDist(null);

  const dragConstraints =
    zoomScale > 1
      ? {
          left: -350 * (zoomScale - 1),
          right: 350 * (zoomScale - 1),
          top: -200 * (zoomScale - 1),
          bottom: 200 * (zoomScale - 1),
        }
      : { left: 0, right: 0, top: 0, bottom: 0 };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      data-lenis-prevent
      className="fixed inset-0 bg-black/95 backdrop-blur-2xl z-[10000] flex items-center justify-center p-4 select-none"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <BackgroundParticles />

      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        onClick={onClose}
        className="absolute top-5 right-5 p-2.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-white/25 text-white/70 hover:text-white transition z-50 cursor-pointer"
        aria-label="Close certificate"
      >
        <X className="w-5 h-5" />
      </motion.button>

      {certList.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/[0.05] border border-white/10 hover:border-[#00D4FF]/40 text-white/70 hover:text-white transition z-50 cursor-pointer hidden sm:flex"
            aria-label="Previous certificate"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/[0.05] border border-white/10 hover:border-[#00D4FF]/40 text-white/70 hover:text-white transition z-50 cursor-pointer hidden sm:flex"
            aria-label="Next certificate"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div
        onWheel={handleWheel}
        className="relative w-full max-w-4xl max-h-[80vh] flex items-center justify-center overflow-hidden z-10"
      >
        <motion.div
          key={cert.id}
          drag={zoomScale > 1}
          dragConstraints={dragConstraints}
          dragElastic={0.1}
          animate={{ scale: zoomScale }}
          transition={{ type: "spring", stiffness: 220, damping: 26 }}
          onClick={(e) => {
            e.stopPropagation();
            setZoomScale((prev) => (prev === 1 ? 1.6 : 1));
          }}
          className={`max-h-[70vh] max-w-full flex items-center justify-center ${
            zoomScale > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
          }`}
        >
          <img
            src={cert.image}
            alt={cert.title}
            className="max-h-[70vh] max-w-full object-contain rounded-[20px] shadow-[0_0_60px_rgba(0,0,0,0.85)] border border-white/12 pointer-events-none"
          />
        </motion.div>
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2.5 bg-[#0B1220]/85 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 z-50">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setZoomScale((prev) => Math.max(prev - 0.25, 1));
          }}
          className="px-2 py-1 text-slate-400 hover:text-white transition cursor-pointer text-xs font-mono font-bold"
        >
          −
        </button>
        <span className="text-slate-300 text-[10px] font-mono w-12 text-center tabular-nums">
          {Math.round(zoomScale * 100)}%
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setZoomScale((prev) => Math.min(prev + 0.25, 3));
          }}
          className="px-2 py-1 text-slate-400 hover:text-white transition cursor-pointer text-xs font-mono font-bold"
        >
          +
        </button>
        {zoomScale > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoomScale(1);
            }}
            className="ml-1 px-2 py-1 text-[#00D4FF] hover:text-cyan-200 transition cursor-pointer text-[10px] font-mono font-bold"
          >
            RESET
          </button>
        )}
      </div>

      <div className="absolute bottom-5 left-5 max-w-xs bg-[#111827]/90 backdrop-blur-2xl p-4 rounded-[20px] border border-white/12 z-40 hidden md:block shadow-[0_12px_40px_-16px_rgba(0,0,0,0.55)]">
        <span
          className="inline-block px-2 py-0.5 text-[9px] font-mono font-medium rounded-full border uppercase tracking-wider mb-2"
          style={{
            color: cert.accentColor,
            borderColor: `${cert.accentColor}45`,
            background: `${cert.accentColor}16`,
          }}
        >
          {cert.category}
        </span>
        <h4 className="text-white text-sm font-semibold font-display leading-snug mb-1">
          {cert.title}
        </h4>
        <p className="text-slate-400 text-xs mb-2">{cert.issuer}</p>
        <p className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
          <ShieldCheck size={11} />
          Credential on file
        </p>
      </div>
    </motion.div>
  );
};

const CertificateDeck = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCertIndex, setSelectedCertIndex] = useState(null);
  const [lightboxList, setLightboxList] = useState([]);

  const featuredCerts = CERTIFICATES.filter((c) => c.featured);

  const handleOpenLightbox = (cert, currentList) => {
    const list = currentList || featuredCerts;
    const index = list.findIndex((c) => c.id === cert.id);
    setLightboxList(list);
    setSelectedCertIndex(index !== -1 ? index : 0);
  };

  const handleModalCertClick = (cert, filteredList) => {
    handleOpenLightbox(cert, filteredList);
  };

  useEffect(() => {
    if (modalOpen || selectedCertIndex !== null) {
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
  }, [modalOpen, selectedCertIndex]);

  return (
    <section
      id="certificates"
      className="scroll-mt-28 section-y px-6 max-w-7xl mx-auto relative overflow-x-hidden"
    >
      <div className="absolute top-[15%] -left-16 w-80 h-80 bg-[#7B61FF]/[0.06] blur-[130px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-[10%] right-0 w-72 h-72 bg-[#00D4FF]/[0.05] blur-[110px] rounded-full -z-10 pointer-events-none" />

      <div className="mb-8 sm:mb-10 text-left relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-eyebrow"
        >
          06 // Credentials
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
          Verified credentials that reflect deliberate growth across software engineering, AI, and real-world delivery.
        </p>
      </div>

      {/* Learning credibility strip */}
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
            value: CERTIFICATES.filter((c) => c.category === "Technical Certifications")
              .length,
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
                  <CountUp end={item.value} duration={1.4} enableScrollSpy scrollSpyOnce />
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
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch mb-12 relative z-10"
      >
        {featuredCerts.map((cert) => (
          <SpotlightCard
            key={cert.id}
            cert={cert}
            onClick={(c) => handleOpenLightbox(c, featuredCerts)}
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
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            onCertClick={handleModalCertClick}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedCertIndex !== null && (
          <Lightbox
            certList={lightboxList}
            initialIndex={selectedCertIndex}
            onClose={() => setSelectedCertIndex(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default CertificateDeck;
