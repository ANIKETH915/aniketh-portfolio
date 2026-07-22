import { useState, useEffect, useRef, memo } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  ArrowDown,
  ArrowRight,
  Target,
  AlertTriangle,
  Lightbulb,
  Users,
  Flag,
  QrCode,
  LayoutDashboard,
  Shield,
  CreditCard,
  Gift,
  BarChart3,
  Sprout,
  CloudSun,
  Package,
  LineChart,
  Smartphone,
  Database,
  Brain,
  Gauge,
  Search,
  PieChart,
  Cpu,
  BookOpen,
  PenTool,
  Code2,
  TestTube2,
  Rocket,
  GraduationCap,
  Map,
  Play,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import CaseStudyAtmosphere, { SectionDivider, SectionPanel } from "./CaseStudyAtmosphere";
import { loadProjectGallery } from "@/data/projectGalleries";
import { GalleryCarousel } from "@/components/ui/GalleryCarousel";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

const ICON_MAP = {
  QrCode,
  LayoutDashboard,
  Shield,
  CreditCard,
  Gift,
  BarChart3,
  Sprout,
  CloudSun,
  Package,
  Users,
  LineChart,
  Smartphone,
  Database,
  Brain,
  Gauge,
  Search,
  PieChart,
  Cpu,
};

const PROCESS_ICONS = [BookOpen, PenTool, Code2, TestTube2, Rocket];

const fadeUp = {
  hidden: { opacity: 0, transform: "translate3d(0, 10px, 0)" },
  show: {
    opacity: 1,
    transform: "translate3d(0, 0, 0)",
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.02 } },
};

const SectionLabel = memo(function SectionLabel({ children, accent }) {
  return (
    <p
      className="text-[10px] font-mono uppercase tracking-[0.22em] mb-2.5"
      style={{ color: accent || "#00D4FF" }}
    >
      {children}
    </p>
  );
});

const SectionTitle = memo(function SectionTitle({ children, className = "" }) {
  return (
    <h3
      className={`text-[1.35rem] sm:text-[1.65rem] font-black font-display text-white tracking-tight leading-tight mb-4 sm:mb-5 ${className}`}
    >
      {children}
    </h3>
  );
});

const GlassCard = memo(function GlassCard({ children, className = "", accent, hover = true }) {
  return (
    <div
      className={`rounded-[16px] border border-white/[0.1] bg-[#111827]/5 p-4 sm:p-5 ${
        hover ? "cs-card-lift" : ""
      } ${className}`}
      style={{
        boxShadow: accent ? `0 12px 28px -22px ${accent}` : undefined,
        transform: "translateZ(0)",
      }}
    >
      {children}
    </div>
  );
});

const getYouTubeEmbed = (src, { autoplay = false } = {}) => {
  if (!src || typeof src !== "string") return "";
  let id = "";
  if (src.includes("/embed/")) id = src.split("/embed/")[1].split("?")[0];
  else if (src.includes("youtu.be/")) id = src.split("youtu.be/")[1].split("?")[0];
  else if (src.includes("watch?v=")) {
    try {
      id = new URL(src).searchParams.get("v") || "";
    } catch {
      id = "";
    }
  }
  if (!id) return src;
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });
  if (autoplay) {
    params.set("autoplay", "1");
    params.set("mute", "1");
    params.set("loop", "1");
    params.set("playlist", id);
  }
  return `https://www.youtube.com/embed/${id}?${params.toString()}`;
};

const HeroMediaPanel = memo(function HeroMediaPanel({ project, accent, glow, hero }) {
  const highlights = (project.highlights || []).slice(0, 2);
  const hasVideo = Boolean(project.demoVideo);
  const [loadVideo, setLoadVideo] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!hasVideo || loadVideo) return;
    const el = panelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px", threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasVideo, loadVideo]);

  const embedSrc = hasVideo && loadVideo
    ? getYouTubeEmbed(project.demoVideo, { autoplay: true })
    : "";

  return (
    <div ref={panelRef} className="relative w-full max-w-[500px] lg:max-w-[540px] xl:max-w-[580px] mx-auto lg:mx-0 lg:ml-auto px-1 sm:px-0">
      <div
        className="absolute -inset-4 sm:-inset-6 rounded-full opacity-40 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${accent}40, transparent 68%)`,
          transform: "translateZ(0)",
        }}
      />

      {highlights[0] && (
        <div className="absolute top-2 left-1 sm:-top-2 sm:-left-5 z-20 max-w-[130px] sm:max-w-[140px] pointer-events-none">
          <div className="rounded-xl border border-white/12 bg-[#111827]/90 px-3 py-2 backdrop-blur-md">
            <p className="text-[9px] font-mono uppercase tracking-wider text-slate-500 mb-0.5">Highlight</p>
            <p className="text-[11px] text-white font-medium leading-snug">{highlights[0]}</p>
          </div>
        </div>
      )}

      {highlights[1] && (
        <div className="absolute bottom-2 right-1 sm:-bottom-1 sm:-right-4 z-20 max-w-[120px] sm:max-w-[130px] pointer-events-none">
          <div className="rounded-xl border border-white/12 bg-[#111827]/90 px-3 py-2 backdrop-blur-md">
            <p className="text-[9px] font-mono uppercase tracking-wider text-slate-500 mb-0.5">Stack</p>
            <p className="text-[11px] text-white font-medium leading-snug">{highlights[1]}</p>
          </div>
        </div>
      )}

      <div className="relative z-10 group/media origin-center transition-transform duration-500 ease-out hover:scale-[1.015] will-change-transform">
        <div
          className="overflow-hidden rounded-[16px] border border-white/15 bg-[#0B1220]/95"
          style={{ boxShadow: `0 20px 40px -22px ${glow}` }}
        >
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 border-b border-white/[0.08] bg-white/[0.03]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]/90" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]/90" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]/90" />
            <span className="ml-1.5 text-[8px] font-mono text-slate-500 truncate">
              {hasVideo ? "demo.preview" : "product.preview"}
            </span>
          </div>
          <div className="relative aspect-[16/10] cs-showcase-frame overflow-hidden">
            {hasVideo ? (
              loadVideo ? (
              <iframe
                src={embedSrc}
                title={`${project.title} demo`}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              ) : (
                <img
                  src={hero}
                  alt={`${project.title} demo poster`}
                  className="absolute inset-0 w-full h-full object-contain object-center p-1"
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                  draggable={false}
                />
              )
            ) : (
              <img
                src={hero}
                alt={`${project.title} preview`}
                className="absolute inset-0 w-full h-full object-contain object-center p-1"
                loading="eager"
                fetchpriority="high"
                decoding="async"
                draggable={false}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

const StatCard = memo(function StatCard({ value, label, accent }) {
  return (
    <div>
      <GlassCard accent={accent} className="text-center py-5">
        <p className="text-2xl sm:text-3xl font-black font-display tabular-nums" style={{ color: accent }}>
          {value}
        </p>
        <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mt-2">{label}</p>
      </GlassCard>
    </div>
  );
});

const ProjectCaseStudy = ({ project, onClose }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [gallery, setGallery] = useState(() => (project.screenshots || []).filter(Boolean));
  const overviewRef = useRef(null);
  const scrollRef = useRef(null);
  const lenisRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const hero = project.heroImage || project.cardImages?.[0];
  const accent = project.accentColor;
  const glow = project.glowColor;
  const overview = project.overviewCards || {};

  useEffect(() => {
    document.documentElement.classList.add("case-study-open");
    return () => {
      document.documentElement.classList.remove("case-study-open");
    };
  }, []);

  useEffect(() => {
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

      lenisRef.current = lenisInstance;

      const raf = (time) => {
        lenisInstance.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    initLenis();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (lenisInstance) {
        lenisInstance.destroy();
      }
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadProjectGallery(project.id).then((shots) => {
      if (cancelled || !shots.length) return;
      setGallery(shots);
      /* Warm the first few frames so the gallery opens without pop-in */
      shots.slice(0, 3).forEach((src) => {
        const img = new Image();
        img.decoding = "async";
        img.src = src;
      });
    });
    return () => {
      cancelled = true;
    };
  }, [project.id]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (lightboxIndex !== null) setLightboxIndex(null);
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, lightboxIndex]);

  const scrollToOverview = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(overviewRef.current, { offset: -32, duration: 1.2 });
    } else {
      overviewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (!project || typeof document === "undefined") return null;

  return createPortal(
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] bg-[#020617]/90"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, transform: reduceMotion ? "none" : "translate3d(0, 16px, 0)" }}
          animate={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
          exit={{ opacity: 0, transform: reduceMotion ? "none" : "translate3d(0, 12px, 0)" }}
          transition={{ duration: reduceMotion ? 0.12 : 0.28, ease: [0.16, 1, 0.3, 1] }}
          data-lenis-prevent
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          className="absolute inset-0 sm:inset-2 md:inset-3 lg:inset-4 overflow-hidden rounded-none sm:rounded-[22px] md:rounded-[26px] border-0 sm:border border-white/12"
          style={{ boxShadow: `0 40px 100px -30px ${glow}` }}
        >
          <CaseStudyAtmosphere projectId={project.id} />

          {/* Fixed back control — outside scroll so it stays visible */}
          <button
            type="button"
            onClick={onClose}
            className="cs-back-btn absolute top-3 left-3 sm:top-4 sm:left-4 z-40 inline-flex items-center gap-2 min-h-11 px-3.5 sm:px-4 py-2.5 rounded-2xl border border-white/15 bg-[#0B1220]/80 text-slate-100 hover:text-white hover:border-[#00D4FF]/40 backdrop-blur-xl shadow-[0_12px_40px_-12px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.04)_inset] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_16px_44px_-10px_rgba(0,212,255,0.25),0_0_0_1px_rgba(0,212,255,0.12)_inset] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
            aria-label="Back to Portfolio"
          >
            <ArrowLeft size={18} className="shrink-0 opacity-90" aria-hidden />
            <span className="text-[12px] sm:text-[13px] font-semibold tracking-wide whitespace-nowrap">
              Back to Portfolio
            </span>
          </button>

          <div
            ref={scrollRef}
            className="relative z-10 h-full overflow-y-auto overscroll-contain modal-scroll case-study-scroll"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
          {/* 1. Compact two-column hero */}
          <section className="relative px-4 sm:px-7 lg:px-10 pt-[4.25rem] sm:pt-20 pb-7 sm:pb-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-0">
              <motion.div
                initial="hidden"
                animate="show"
                variants={stagger}
                className="lg:col-span-6"
              >
                <motion.span
                  variants={fadeUp}
                  className="text-[10px] font-mono uppercase tracking-[0.2em] mb-1.5 block"
                  style={{ color: accent }}
                >
                  {project.categoryLabel}
                </motion.span>
                <motion.h1
                  variants={fadeUp}
                  className="text-[1.75rem] sm:text-3xl lg:text-[2.35rem] font-black font-display text-white tracking-tight leading-[1.12] mb-2"
                >
                  {project.title}
                </motion.h1>
                <motion.p variants={fadeUp} className="text-[15px] sm:text-[1.05rem] text-slate-200 font-medium mb-2.5 leading-snug">
                  {project.tagline}
                </motion.p>
                <motion.p variants={fadeUp} className="text-slate-400 text-[13.5px] sm:text-[14px] leading-[1.7] max-w-xl mb-5">
                  {project.overview || project.desc}
                </motion.p>

                <motion.div variants={fadeUp} className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.slice(0, 6).map((t) => (
                    <span
                      key={t}
                      className="text-[10.5px] font-mono px-2 py-0.5 rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = `0 0 16px -6px ${accent}`;
                        e.currentTarget.style.borderColor = `${accent}55`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = "none";
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </motion.div>

                <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-6">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-[12px] text-[11px] font-bold uppercase tracking-wider text-white hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer shadow-md"
                      style={{
                        background: `linear-gradient(135deg, ${accent}, ${project.secondaryAccent || "#7B61FF"})`,
                        boxShadow: `0 10px 24px -12px ${glow}`,
                      }}
                    >
                      <ExternalLink size={13} />
                      Live Demo
                    </a>
                  )}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-[12px] text-[11px] font-bold border transition hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                      style={{
                        borderColor: `${accent}40`,
                        background: `${accent}10`,
                        color: accent,
                      }}
                    >
                      <FaGithub size={14} />
                      GitHub
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={scrollToOverview}
                    className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-[12px] text-[11px] font-bold border border-white/10 bg-white/[0.03] text-slate-300 hover:text-white hover:border-white/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-sm"
                  >
                    <Play size={13} />
                    View Case Study
                  </button>
                </motion.div>

                {(project.stats || []).length > 0 && (
                  <motion.div variants={fadeUp} className="grid grid-cols-3 gap-3 max-w-md">
                    {(project.stats || []).slice(0, 3).map((s) => (
                      <div
                        key={s.label}
                        className="rounded-2xl border border-white/[0.08] bg-[#0B1220]/50 backdrop-blur-md px-3 py-3.5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_12px_24px_-12px_rgba(0,0,0,0.5)]"
                        style={{
                          boxShadow: `0 10px 30px -18px ${glow}, inset 0 1px 0 rgba(255,255,255,0.06)`,
                        }}
                      >
                        <p className="text-base sm:text-lg font-black font-display tabular-nums" style={{ color: accent }}>
                          {s.value}
                        </p>
                        <p className="text-[9px] font-mono uppercase tracking-wider text-slate-400 mt-1 leading-tight">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6"
              >
                <HeroMediaPanel project={project} accent={accent} glow={glow} hero={hero} />
              </motion.div>
            </div>
          </section>

          <div className="relative px-4 sm:px-7 lg:px-10 pb-14 sm:pb-16 space-y-8 sm:space-y-12">
            {gallery.length > 0 && (
              <div className="space-y-4 sm:space-y-6">
                <SectionDivider accent={accent} />
                <SectionPanel accent={glow}>
                  <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.12, margin: "0px 0px -24px 0px" }}
                    variants={stagger}
                  >
                    <motion.div variants={fadeUp} className="text-center mb-5 sm:mb-6">
                      <SectionLabel accent={accent}>Visuals</SectionLabel>
                      <SectionTitle className="!mb-1.5">Project Gallery</SectionTitle>
                      <p className="text-slate-500 text-[12.5px] sm:text-[13px] max-w-md mx-auto leading-relaxed">
                        Product screens — tap any frame to view full size.
                      </p>
                    </motion.div>
                    <motion.div variants={fadeUp}>
                      <GalleryCarousel
                        images={gallery}
                        title={project.title}
                        accent={accent}
                        onOpen={setLightboxIndex}
                        keyboard={lightboxIndex === null}
                      />
                    </motion.div>
                  </motion.div>
                </SectionPanel>
              </div>
            )}

            <div className="space-y-4 sm:space-y-6">
              <SectionDivider accent={accent} />
              <SectionPanel accent={glow}>
              <motion.section
                ref={overviewRef}
                id="case-overview"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -20px 0px" }}
                variants={stagger}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                  <div className="lg:col-span-7">
                    <motion.div variants={fadeUp}>
                      <SectionLabel accent={accent}>Context</SectionLabel>
                      <SectionTitle>Project Overview</SectionTitle>
                    </motion.div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {[
                        { icon: Target, title: "Purpose", body: overview.purpose },
                        { icon: AlertTriangle, title: "Problem", body: overview.problem },
                        { icon: Lightbulb, title: "Solution", body: overview.solution },
                        { icon: Users, title: "Target Users", body: overview.users },
                        { icon: Flag, title: "Project Goals", body: overview.goals },
                      ]
                        .filter((c) => c.body)
                        .map((card) => (
                          <motion.div key={card.title} variants={fadeUp}>
                            <GlassCard accent={glow} className="h-full !p-4">
                              <div
                                className="h-8 w-8 rounded-lg border flex items-center justify-center mb-2.5"
                                style={{ borderColor: `${accent}40`, background: `${accent}14`, color: accent }}
                              >
                                <card.icon size={14} />
                              </div>
                              <h4 className="text-white text-sm sm:text-base font-bold font-display mb-1">{card.title}</h4>
                              <p className="text-slate-400 text-[13px] sm:text-[13.5px] leading-relaxed">{card.body}</p>
                            </GlassCard>
                          </motion.div>
                        ))}
                    </div>
                  </div>
                  <motion.div variants={fadeUp} className="lg:col-span-5 hidden lg:block">
                    <div
                      className="overflow-hidden rounded-[16px] border border-white/15 bg-[#0B1220]/95 group/heroimg"
                      style={{ boxShadow: `0 24px 48px -24px ${glow}` }}
                    >
                      <div className="flex items-center gap-1.5 px-2.5 py-1.5 border-b border-white/[0.08] bg-white/[0.03]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]/90" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]/90" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]/90" />
                        <span className="ml-1.5 text-[8px] font-mono text-slate-500 truncate">
                          overview.preview
                        </span>
                      </div>
                      <div className="relative aspect-[16/10] cs-showcase-frame overflow-hidden">
                        <img
                          src={hero}
                          alt={`${project.title} overview`}
                          className="absolute inset-0 w-full h-full object-contain object-center p-1.5 transition-transform duration-700 group-hover/heroimg:scale-[1.015]"
                          decoding="async"
                          draggable={false}
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.section>
              </SectionPanel>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <SectionDivider accent={accent} />
              <SectionPanel accent={glow}>
              {/* 4. Features grid */}
              <motion.section
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -16px 0px" }}
                variants={stagger}
              >
                <motion.div variants={fadeUp}>
                  <SectionLabel accent={accent}>Capabilities</SectionLabel>
                  <SectionTitle>Key Features</SectionTitle>
                </motion.div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
                  {(project.featureCards || []).map((f) => {
                    const Icon = ICON_MAP[f.icon] || Cpu;
                    return (
                      <motion.div key={f.title} variants={fadeUp}>
                        <GlassCard accent={glow} className="h-full group !p-4">
                          <div
                            className="h-9 w-9 rounded-xl border flex items-center justify-center mb-2.5 transition-transform duration-300 group-hover:scale-110"
                            style={{ borderColor: `${accent}40`, background: `${accent}14`, color: accent }}
                          >
                            <Icon size={16} />
                          </div>
                          <h4 className="text-white text-[14.5px] sm:text-[15.5px] font-bold font-display mb-1">{f.title}</h4>
                          <p className="text-slate-400 text-[13px] sm:text-[13.5px] leading-relaxed">{f.desc}</p>
                        </GlassCard>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.section>
              </SectionPanel>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <SectionDivider accent={accent} />
              <SectionPanel accent={glow}>
              {/* 5. Architecture — image | text alternating */}
              <motion.section
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -16px 0px" }}
                variants={stagger}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
                  <motion.div variants={fadeUp} className="lg:col-span-5 order-2 lg:order-1">
                    <div className="flex flex-col items-stretch gap-1.5 max-w-sm mx-auto lg:mx-0">
                      {(project.architectureFlow || []).map((node, i, arr) => (
                        <div key={`${node.label}-${i}`} className="flex flex-col items-center">
                          <GlassCard accent={glow} className="w-full text-center !py-2.5 !px-3 hover:scale-[1.01]">
                            <p className="text-white text-sm sm:text-base font-bold font-display">{node.label}</p>
                            {node.sub && (
                              <p className="text-[9px] font-mono uppercase tracking-wider text-slate-500 mt-0.5">
                                {node.sub}
                              </p>
                            )}
                          </GlassCard>
                          {i < arr.length - 1 && (
                            <ArrowDown size={14} style={{ color: accent }} className="my-1 opacity-70" />
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                  <div className="lg:col-span-7 order-1 lg:order-2">
                    <motion.div variants={fadeUp}>
                      <SectionLabel accent={accent}>System</SectionLabel>
                      <SectionTitle>System Architecture</SectionTitle>
                      <p className="text-slate-400 text-[13.5px] sm:text-[14px] leading-relaxed max-w-md mb-4">
                        A clear pipeline from input to output — each layer owns one responsibility.
                      </p>
                    </motion.div>
                    <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
                      {(project.architectureFlow || []).map((node, i, arr) => (
                        <div key={`chip-${node.label}`} className="flex items-center gap-2">
                          <span
                            className="text-[11px] font-mono px-2.5 py-1 rounded-full border text-slate-200"
                            style={{ borderColor: `${accent}40`, background: `${accent}12` }}
                          >
                            {node.label}
                          </span>
                          {i < arr.length - 1 && <ArrowRight size={12} className="text-slate-600 hidden sm:block" />}
                        </div>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </motion.section>
              </SectionPanel>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <SectionDivider accent={accent} />
              <SectionPanel accent={glow}>
              {/* 6. Tech stack */}
              <motion.section
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -16px 0px" }}
                variants={stagger}
              >
                <motion.div variants={fadeUp}>
                  <SectionLabel accent={accent}>Stack</SectionLabel>
                  <SectionTitle>Technology Stack</SectionTitle>
                </motion.div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {Object.entries(project.techGroups || {}).map(([group, items]) => (
                    <motion.div key={group} variants={fadeUp}>
                      <GlassCard accent={glow} className="h-full !p-4">
                        <p className="text-[10px] font-mono uppercase tracking-[0.16em] mb-2.5" style={{ color: accent }}>
                          {group}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {items.map((t) => (
                            <span
                              key={t}
                              className="text-[11px] font-mono px-2 py-0.5 rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition"
                              onMouseEnter={(e) => {
                                e.currentTarget.style.boxShadow = `0 0 14px -4px ${accent}`;
                                e.currentTarget.style.borderColor = `${accent}55`;
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = "none";
                                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </GlassCard>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
              </SectionPanel>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <SectionDivider accent={accent} />
              <SectionPanel accent={glow}>
              {/* 7. Process timeline */}
              <motion.section
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -16px 0px" }}
                variants={stagger}
              >
                <motion.div variants={fadeUp}>
                  <SectionLabel accent={accent}>Process</SectionLabel>
                  <SectionTitle>Development Process</SectionTitle>
                </motion.div>
                <div className="relative max-w-2xl mx-auto">
                  <div
                    className="absolute left-[19px] sm:left-[23px] top-3 bottom-3 w-px"
                    style={{ background: `linear-gradient(to bottom, ${accent}, transparent)` }}
                  />
                  <div className="space-y-3">
                    {(project.process || []).map((step, i) => {
                      const Icon = PROCESS_ICONS[i % PROCESS_ICONS.length];
                      return (
                        <motion.div key={step.title} variants={fadeUp} className="relative flex gap-3 sm:gap-4">
                          <div
                            className="relative z-10 h-10 w-10 sm:h-11 sm:w-11 rounded-xl border flex items-center justify-center shrink-0 bg-[#0B1220]"
                            style={{ borderColor: `${accent}50`, color: accent }}
                          >
                            <Icon size={16} />
                          </div>
                          <GlassCard accent={glow} className="flex-1 !py-3 !px-4">
                            <h4 className="text-white text-[14px] sm:text-[15px] font-bold font-display mb-0.5">{step.title}</h4>
                            <p className="text-slate-400 text-[13px] sm:text-[13.5px] leading-relaxed">{step.desc}</p>
                          </GlassCard>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.section>
              </SectionPanel>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <SectionDivider accent={accent} />
              <SectionPanel accent={glow}>
              {/* 8. Challenges */}
              <motion.section
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -16px 0px" }}
                variants={stagger}
              >
                <motion.div variants={fadeUp}>
                  <SectionLabel accent={accent}>Engineering</SectionLabel>
                  <SectionTitle>Challenges</SectionTitle>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-3.5">
                  {(project.challengeCards || []).map((c, i) => (
                    <motion.div key={i} variants={fadeUp}>
                      <GlassCard accent={glow} className="h-full space-y-3 !p-4">
                        <div>
                          <p className="text-[10px] font-mono uppercase tracking-wider text-amber-400 mb-1">Problem</p>
                          <p className="text-slate-300 text-[13.5px] sm:text-[14px] leading-relaxed">{c.problem}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-mono uppercase tracking-wider mb-1" style={{ color: accent }}>
                            How I solved it
                          </p>
                          <p className="text-slate-300 text-[13.5px] sm:text-[14px] leading-relaxed">{c.solution}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 mb-1">Result</p>
                          <p className="text-slate-300 text-[13.5px] sm:text-[14px] leading-relaxed">{c.result}</p>
                        </div>
                      </GlassCard>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
              </SectionPanel>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <SectionDivider accent={accent} />
              <SectionPanel accent={glow}>
              {/* 9. Results */}
              <motion.section
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -16px 0px" }}
                variants={stagger}
              >
                <motion.div variants={fadeUp}>
                  <SectionLabel accent={accent}>Impact</SectionLabel>
                  <SectionTitle>Results</SectionTitle>
                </motion.div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {(project.stats || []).map((s) => (
                    <StatCard key={s.label} value={s.value} label={s.label} accent={accent} />
                  ))}
                </div>
              </motion.section>
              </SectionPanel>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <SectionDivider accent={accent} />
              <SectionPanel accent={glow}>
              {/* 10. Learnings */}
              <motion.section
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -16px 0px" }}
                variants={stagger}
              >
                <motion.div variants={fadeUp}>
                  <SectionLabel accent={accent}>Growth</SectionLabel>
                  <SectionTitle>What I Learned</SectionTitle>
                </motion.div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {(project.learnings || []).map((l) => (
                    <motion.div key={l.title} variants={fadeUp}>
                      <GlassCard accent={glow} className="h-full !p-4">
                        <div className="flex items-center gap-2 mb-1.5">
                          <GraduationCap size={14} style={{ color: accent }} />
                          <h4 className="text-white text-[14px] sm:text-[15px] font-bold font-display">{l.title}</h4>
                        </div>
                        <p className="text-slate-400 text-[13px] sm:text-[13.5px] leading-relaxed">{l.desc}</p>
                      </GlassCard>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
              </SectionPanel>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <SectionDivider accent={accent} />
              <SectionPanel accent={glow}>
              {/* 11. Roadmap */}
              <motion.section
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -16px 0px" }}
                variants={stagger}
              >
                <motion.div variants={fadeUp}>
                  <SectionLabel accent={accent}>Next</SectionLabel>
                  <SectionTitle>Future Improvements</SectionTitle>
                </motion.div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {(project.roadmap || []).map((r) => (
                    <motion.div key={r.title} variants={fadeUp}>
                      <GlassCard accent={glow} className="h-full !p-4">
                        <div className="flex items-center gap-2 mb-1.5">
                          <Map size={14} style={{ color: accent }} />
                          <h4 className="text-white text-[14px] sm:text-[15px] font-bold font-display">{r.title}</h4>
                        </div>
                        <p className="text-slate-400 text-[13px] sm:text-[13.5px] leading-relaxed">{r.desc}</p>
                      </GlassCard>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
              </SectionPanel>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <SectionDivider accent={accent} />
              <SectionPanel accent={glow}>
              {/* 12. CTA */}
              <motion.section
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1, margin: "0px 0px -16px 0px" }}
                variants={fadeUp}
              >
                <GlassCard
                  accent={glow}
                  hover={false}
                  className="text-center py-7 sm:py-9 px-5 sm:px-6 relative overflow-hidden"
                >
                  <div
                    className="absolute inset-0 opacity-30 pointer-events-none"
                    style={{
                      background: `radial-gradient(ellipse at 50% 0%, ${accent}44, transparent 60%)`,
                    }}
                  />
                  <p className="relative text-xl sm:text-2xl font-black font-display text-white mb-2">
                    Interested in this project?
                  </p>
                  <p className="relative text-slate-400 text-[13px] mb-4 max-w-md mx-auto">
                    Explore the live product, review the source, or return to the showcase.
                  </p>
                  <div className="relative flex flex-wrap items-center justify-center gap-2.5">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-[14px] text-[11px] font-bold uppercase tracking-wider text-white hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
                        style={{
                          background: `linear-gradient(135deg, ${accent}, ${project.secondaryAccent || "#7B61FF"})`,
                          boxShadow: `0 12px 28px -12px ${glow}`,
                        }}
                      >
                        <ExternalLink size={13} />
                        Live Demo
                      </a>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-[14px] text-[11px] font-bold border transition hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                        style={{
                          borderColor: `${accent}40`,
                          background: `${accent}10`,
                          color: accent,
                        }}
                      >
                        <FaGithub size={14} />
                        GitHub
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-[14px] text-[11px] font-bold border border-white/15 bg-white/[0.04] text-slate-200 hover:text-white transition hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                    >
                      Back to Portfolio
                    </button>
                  </div>
                </GlassCard>
              </motion.section>
              </SectionPanel>
            </div>
          </div>
          </div>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {lightboxIndex !== null && gallery.length > 0 && (
          <ImageLightbox
            images={gallery}
            initialIndex={lightboxIndex}
            isOpen={lightboxIndex !== null}
            onClose={() => setLightboxIndex(null)}
            title={project.title}
          />
        )}
      </AnimatePresence>
    </>,
    document.body
  );
};

export default memo(ProjectCaseStudy);
