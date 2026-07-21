import { useState, useEffect, useRef, useCallback, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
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
  hidden: { opacity: 0, transform: "translate3d(0, 12px, 0)" },
  show: {
    opacity: 1,
    transform: "translate3d(0, 0, 0)",
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const SectionLabel = memo(function SectionLabel({ children, accent }) {
  return (
    <p
      className="text-[10px] font-mono uppercase tracking-[0.2em] mb-2"
      style={{ color: accent || "#00D4FF" }}
    >
      {children}
    </p>
  );
});

const SectionTitle = memo(function SectionTitle({ children, className = "" }) {
  return (
    <h3 className={`text-xl sm:text-2xl font-black font-display text-white tracking-tight mb-5 sm:mb-6 ${className}`}>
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

const ImageLightbox = ({ images, index, title, accentColor, onClose, onChange }) => {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [viewIndex, setViewIndex] = useState(index);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, ox: 0, oy: 0 });
  const touchRef = useRef({ x: 0, y: 0 });
  const stageRef = useRef(null);
  const count = images.length;
  const src = images[index];

  if (index !== viewIndex) {
    setViewIndex(index);
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }

  const resetView = useCallback(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
      if (e.key === "ArrowRight") onChange((index + 1) % count);
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(4, z + 0.35));
      if (e.key === "-") setZoom((z) => Math.max(1, z - 0.35));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onChange, index, count]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const onWheelNative = (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.15 : 0.15;
      setZoom((z) => {
        const next = Math.min(4, Math.max(1, z + delta));
        if (next <= 1) setOffset({ x: 0, y: 0 });
        return next;
      });
    };
    el.addEventListener("wheel", onWheelNative, { passive: false });
    return () => el.removeEventListener("wheel", onWheelNative);
  }, []);

  const onPointerDown = (e) => {
    if (zoom <= 1) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      ox: offset.x,
      oy: offset.y,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    setOffset({
      x: dragRef.current.ox + (e.clientX - dragRef.current.startX),
      y: dragRef.current.oy + (e.clientY - dragRef.current.startY),
    });
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10050] flex flex-col bg-[#020617]/94"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Screenshot viewer"
    >
      <div
        className="relative z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/[0.08]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="text-white text-sm font-semibold font-display truncate">
            {title}
            <span className="text-slate-500 font-normal"> · Screenshot</span>
          </p>
          <p className="text-[11px] font-mono text-slate-400">
            {index + 1} / {count}
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, z - 0.35))}
            className="p-2 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white transition"
            aria-label="Zoom out"
          >
            <ZoomOut size={16} />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(4, z + 0.35))}
            className="p-2 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white transition"
            aria-label="Zoom in"
          >
            <ZoomIn size={16} />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white transition"
            aria-label="Close viewer"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden px-3 sm:px-10"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          if (e.touches.length === 1) {
            touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }
        }}
        onTouchEnd={(e) => {
          if (zoom > 1) return;
          const dx = e.changedTouches[0].clientX - touchRef.current.x;
          if (Math.abs(dx) < 50) return;
          if (dx > 0) onChange((index - 1 + count) % count);
          else onChange((index + 1) % count);
        }}
      >
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => onChange((index - 1 + count) % count)}
              className="absolute left-2 sm:left-4 z-20 p-2.5 rounded-full border border-white/15 bg-[#0B1220]/9 text-white/90"
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => onChange((index + 1) % count)}
              className="absolute right-2 sm:right-4 z-20 p-2.5 rounded-full border border-white/15 bg-[#0B1220]/9 text-white/90"
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
        <motion.img
          key={src}
          src={src}
          alt={`${title} ${index + 1}`}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          onDoubleClick={() => (zoom > 1 ? resetView() : setZoom(2.2))}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="max-h-[min(72vh,820px)] max-w-full object-contain rounded-xl select-none will-change-transform"
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
            cursor: zoom > 1 ? "grab" : "zoom-in",
            boxShadow: `0 24px 80px -24px ${accentColor}55`,
          }}
          draggable={false}
        />
      </div>

      {count > 1 && (
        <div
          className="relative z-20 shrink-0 px-4 sm:px-6 py-3 border-t border-white/[0.08] overflow-x-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-center gap-2 min-w-min mx-auto">
            {images.map((thumb, i) => (
              <button
                key={`thumb-${i}`}
                type="button"
                onClick={() => onChange(i)}
                className="relative rounded-lg overflow-hidden border transition shrink-0"
                style={{
                  width: 72,
                  height: 48,
                  borderColor: i === index ? accentColor : "rgba(255,255,255,0.12)",
                  boxShadow: i === index ? `0 0 16px ${accentColor}44` : undefined,
                  opacity: i === index ? 1 : 0.55,
                }}
                aria-label={`Go to image ${i + 1}`}
              >
                <img src={thumb} alt="" className="w-full h-full object-cover object-top" loading="lazy" draggable={false} />
              </button>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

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
  const embedSrc = hasVideo ? getYouTubeEmbed(project.demoVideo, { autoplay: true }) : "";

  return (
    <div className="relative w-full max-w-[380px] mx-auto lg:mx-0 lg:ml-auto">
      <div
        className="absolute -inset-4 sm:-inset-6 rounded-full opacity-40 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${accent}40, transparent 68%)`,
          transform: "translateZ(0)",
        }}
      />

      {highlights[0] && (
        <div className="absolute -top-2 -left-1 sm:-left-5 z-20 max-w-[140px]">
          <div className="rounded-xl border border-white/12 bg-[#111827]/9 px-3 py-2">
            <p className="text-[9px] font-mono uppercase tracking-wider text-slate-500 mb-0.5">Highlight</p>
            <p className="text-[11px] text-white font-medium leading-snug">{highlights[0]}</p>
          </div>
        </div>
      )}

      {highlights[1] && (
        <div className="absolute -bottom-1 -right-1 sm:-right-4 z-20 max-w-[130px]">
          <div className="rounded-xl border border-white/12 bg-[#111827]/9 px-3 py-2">
            <p className="text-[9px] font-mono uppercase tracking-wider text-slate-500 mb-0.5">Stack</p>
            <p className="text-[11px] text-white font-medium leading-snug">{highlights[1]}</p>
          </div>
        </div>
      )}

      <div className="relative z-10 group/media origin-center transition-transform duration-300 ease-out hover:scale-[1.03] will-change-transform">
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
          <div className="relative aspect-[16/10] bg-[#0B1220] overflow-hidden">
            {hasVideo ? (
              <iframe
                src={embedSrc}
                title={`${project.title} demo`}
                className="absolute inset-0 w-full h-full pointer-events-none"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <img
                src={hero}
                alt={`${project.title} preview`}
                className="absolute inset-0 w-full h-full object-cover object-top"
                loading="lazy"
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

const GalleryCarousel = memo(function GalleryCarousel({ images, title, accent, onOpen, keyboard = true }) {
  const [index, setIndex] = useState(0);
  const touchRef = useRef({ x: 0 });
  const count = images.length;

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  useEffect(() => {
    if (!keyboard || !count) return undefined;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + count) % count);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, keyboard]);

  if (!count) return null;

  return (
    <div className="relative w-full max-w-[720px] mx-auto px-1">
      <div className="flex items-center justify-between mb-3 px-1">
        <p className="text-[11px] font-mono text-slate-400 tabular-nums">
          {index + 1} <span className="text-slate-600">/</span> {count}
        </p>
        {count > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prev}
              className="p-1.5 rounded-lg border border-white/12 bg-white/[0.03] text-slate-300 hover:text-white hover:border-white/25 transition"
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={next}
              className="p-1.5 rounded-lg border border-white/12 bg-white/[0.03] text-slate-300 hover:text-white hover:border-white/25 transition"
              aria-label="Next screenshot"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      <div
        className="relative overflow-hidden rounded-[16px] border border-white/[0.12] bg-[#0B1220]/7 group/gal"
        style={{ boxShadow: `0 20px 44px -24px ${accent}66` }}
        onTouchStart={(e) => {
          touchRef.current.x = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchRef.current.x;
          if (Math.abs(dx) < 40) return;
          if (dx > 0) prev();
          else next();
        }}
      >
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 border-b border-white/[0.08] bg-white/[0.03]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]/90" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]/90" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]/90" />
          <span className="ml-1.5 text-[9px] font-mono text-slate-500 truncate">{title}</span>
        </div>

        <div className="relative aspect-[16/10] max-h-[280px] sm:max-h-[300px] bg-[#0B1220]">
          <AnimatePresence mode="wait">
            <motion.button
              key={images[index]}
              type="button"
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => onOpen(index)}
              className="absolute inset-0 cursor-zoom-in overflow-hidden"
              aria-label="Open fullscreen"
            >
              <img
                src={images[index]}
                alt={`${title} screenshot ${index + 1}`}
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/gal:scale-[1.04]"
                draggable={false}
              />
              <span className="absolute bottom-2.5 right-2.5 text-[9px] font-mono px-2 py-1 rounded-md border border-white/15 bg-[#0B1220]/75 text-slate-300 opacity-0 group-hover/gal:opacity-100 transition-opacity">
                Zoom
              </span>
            </motion.button>
          </AnimatePresence>
        </div>
      </div>

      {count > 1 && (
        <div className="flex justify-center gap-2 mt-3.5 overflow-x-auto pb-1 scrollbar-none">
          {images.slice(0, 8).map((thumb, i) => (
            <button
              key={`gal-thumb-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              className="relative shrink-0 rounded-lg overflow-hidden border transition-all duration-250"
              style={{
                width: 56,
                height: 38,
                borderColor: i === index ? accent : "rgba(255,255,255,0.12)",
                boxShadow: i === index ? `0 0 14px ${accent}40` : undefined,
                opacity: i === index ? 1 : 0.5,
                transform: i === index ? "scale(1.05)" : "scale(1)",
              }}
              aria-label={`Screenshot ${i + 1}`}
            >
              <img
                src={thumb}
                alt=""
                className="w-full h-full object-cover object-top"
                loading="lazy"
                draggable={false}
              />
            </button>
          ))}
        </div>
      )}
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
  const overviewRef = useRef(null);

  const gallery = (project.screenshots || []).filter(Boolean);
  const hero = project.heroImage || project.cardImages?.[0];
  const accent = project.accentColor;
  const glow = project.glowColor;
  const overview = project.overviewCards || {};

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
    overviewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!project) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] bg-[#020617]/75"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, transform: "translate3d(0, 16px, 0)" }}
          animate={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
          exit={{ opacity: 0, transform: "translate3d(0, 12px, 0)" }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          data-lenis-prevent
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          className="absolute inset-2 sm:inset-4 md:inset-6 lg:inset-8 overflow-hidden rounded-[22px] sm:rounded-[28px] border border-white/12"
          style={{ boxShadow: `0 40px 100px -30px ${glow}` }}
        >
          <CaseStudyAtmosphere projectId={project.id} />

          <div className="relative z-10 h-full overflow-y-auto overscroll-contain modal-scroll" style={{ WebkitOverflowScrolling: "touch" }}>
          <button
            type="button"
            onClick={onClose}
            className="sticky top-3 float-right z-30 mr-3 sm:mr-4 p-2.5 rounded-xl border border-white/12 bg-[#111827]/9 text-slate-300 hover:text-white hover:border-white/25 transition cs-btn-glow"
            aria-label="Close case study"
          >
            <X size={16} />
          </button>

          {/* 1. Compact two-column hero */}
          <section className="relative px-5 sm:px-8 lg:px-10 pt-4 sm:pt-6 pb-8 sm:pb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-0">
              <motion.div
                initial="hidden"
                animate="show"
                variants={stagger}
                className="lg:col-span-6 xl:col-span-6"
              >
                <motion.span
                  variants={fadeUp}
                  className="text-[10px] font-mono uppercase tracking-[0.2em] mb-2 block"
                  style={{ color: accent }}
                >
                  {project.categoryLabel}
                </motion.span>
                <motion.h1
                  variants={fadeUp}
                  className="text-2xl sm:text-3xl lg:text-[2.15rem] font-black font-display text-white tracking-tight leading-[1.15] mb-2"
                >
                  {project.title}
                </motion.h1>
                <motion.p variants={fadeUp} className="text-[15px] sm:text-base text-slate-200 font-medium mb-2.5">
                  {project.tagline}
                </motion.p>
                <motion.p variants={fadeUp} className="text-slate-400 text-[13px] sm:text-[13.5px] leading-relaxed max-w-xl mb-4">
                  {project.overview || project.desc}
                </motion.p>

                <motion.div variants={fadeUp} className="flex flex-wrap gap-1.5 mb-4">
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

                <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mb-5">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] text-[10.5px] font-semibold uppercase tracking-wider text-white hover:brightness-110 hover:scale-[1.02] transition"
                      style={{
                        background: `linear-gradient(135deg, ${accent}, ${project.secondaryAccent || "#7B61FF"})`,
                        boxShadow: `0 10px 24px -12px ${glow}`,
                      }}
                    >
                      <ExternalLink size={12} />
                      Live Demo
                    </a>
                  )}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] text-[10.5px] font-semibold border transition hover:scale-[1.02]"
                      style={{
                        borderColor: `${accent}50`,
                        background: `${accent}14`,
                        color: accent,
                      }}
                    >
                      <FaGithub size={13} />
                      GitHub
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={scrollToOverview}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] text-[10.5px] font-semibold border border-white/15 bg-white/[0.04] text-slate-200 hover:text-white hover:border-white/30 hover:scale-[1.02] transition"
                  >
                    <Play size={12} />
                    View Case Study
                  </button>
                </motion.div>

                {(project.stats || []).length > 0 && (
                  <motion.div variants={fadeUp} className="grid grid-cols-3 gap-2 max-w-md">
                    {(project.stats || []).slice(0, 3).map((s) => (
                      <div
                        key={s.label}
                        className="rounded-xl border border-white/[0.1] bg-white/[0.04] px-2.5 py-2.5 text-center cs-card-lift"
                        style={{ boxShadow: `0 8px 20px -14px ${glow}` }}
                      >
                        <p className="text-sm sm:text-base font-black font-display tabular-nums" style={{ color: accent }}>
                          {s.value}
                        </p>
                        <p className="text-[9px] font-mono uppercase tracking-wider text-slate-500 mt-0.5 leading-tight">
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
                className="lg:col-span-6 xl:col-span-6"
              >
                <HeroMediaPanel project={project} accent={accent} glow={glow} hero={hero} />
              </motion.div>
            </div>
          </section>

          <div className="relative px-5 sm:px-8 lg:px-10 pb-16 space-y-4 sm:space-y-5">
            {gallery.length > 0 && (
              <>
                <SectionDivider accent={accent} />
                <SectionPanel accent={glow}>
                  <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.15, margin: "0px 0px -40px 0px" }}
                    variants={stagger}
                  >
                    <motion.div variants={fadeUp} className="text-center mb-2">
                      <SectionLabel accent={accent}>Visuals</SectionLabel>
                      <SectionTitle>Project Gallery</SectionTitle>
                    </motion.div>
                    <motion.div variants={fadeUp} className="py-2">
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
              </>
            )}

            <SectionDivider accent={accent} />
            <SectionPanel accent={glow}>
            <motion.section
              ref={overviewRef}
              id="case-overview"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
              variants={stagger}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-7">
                  <motion.div variants={fadeUp}>
                    <SectionLabel accent={accent}>Context</SectionLabel>
                    <SectionTitle>Project Overview</SectionTitle>
                  </motion.div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                            <h4 className="text-white text-[13px] font-bold font-display mb-1">{card.title}</h4>
                            <p className="text-slate-400 text-[12.5px] leading-relaxed">{card.body}</p>
                          </GlassCard>
                        </motion.div>
                      ))}
                  </div>
                </div>
                <motion.div variants={fadeUp} className="lg:col-span-5 hidden lg:block">
                  <div
                    className="relative rounded-[18px] overflow-hidden border border-white/12 aspect-[4/5] max-h-[420px] group/heroimg"
                    style={{ boxShadow: `0 24px 48px -24px ${glow}` }}
                  >
                    <img
                      src={hero}
                      alt=""
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/heroimg:scale-[1.04]"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/7 via-transparent to-transparent" />
                    <div
                      className="absolute inset-0 opacity-40 pointer-events-none"
                      style={{ boxShadow: `inset 0 0 60px ${accent}22` }}
                    />
                  </div>
                </motion.div>
              </div>
            </motion.section>
            </SectionPanel>

            <SectionDivider accent={accent} />
            <SectionPanel accent={glow}>
            {/* 4. Features grid */}
            <motion.section
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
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
                        <h4 className="text-white text-[13px] font-bold font-display mb-1">{f.title}</h4>
                        <p className="text-slate-400 text-[12.5px] leading-relaxed">{f.desc}</p>
                      </GlassCard>
                    </motion.div>
                  );
                })}
              </div>
            </motion.section>
            </SectionPanel>

            <SectionDivider accent={accent} />
            <SectionPanel accent={glow}>
            {/* 5. Architecture — image | text alternating */}
            <motion.section
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
              variants={stagger}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <motion.div variants={fadeUp} className="lg:col-span-5 order-2 lg:order-1">
                  <div className="flex flex-col items-stretch gap-1.5 max-w-sm mx-auto lg:mx-0">
                    {(project.architectureFlow || []).map((node, i, arr) => (
                      <div key={`${node.label}-${i}`} className="flex flex-col items-center">
                        <GlassCard accent={glow} className="w-full text-center !py-2.5 !px-3 hover:scale-[1.01]">
                          <p className="text-white text-[13px] font-bold font-display">{node.label}</p>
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
                    <p className="text-slate-400 text-[13px] leading-relaxed max-w-md mb-5">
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

            <SectionDivider accent={accent} />
            <SectionPanel accent={glow}>
            {/* 6. Tech stack */}
            <motion.section
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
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

            <SectionDivider accent={accent} />
            <SectionPanel accent={glow}>
            {/* 7. Process timeline */}
            <motion.section
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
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
                          <h4 className="text-white text-[13px] font-bold font-display mb-0.5">{step.title}</h4>
                          <p className="text-slate-400 text-[12.5px] leading-relaxed">{step.desc}</p>
                        </GlassCard>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.section>
            </SectionPanel>

            <SectionDivider accent={accent} />
            <SectionPanel accent={glow}>
            {/* 8. Challenges */}
            <motion.section
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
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
                        <p className="text-slate-300 text-[12.5px] leading-relaxed">{c.problem}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-wider mb-1" style={{ color: accent }}>
                          How I solved it
                        </p>
                        <p className="text-slate-300 text-[12.5px] leading-relaxed">{c.solution}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 mb-1">Result</p>
                        <p className="text-slate-300 text-[12.5px] leading-relaxed">{c.result}</p>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </motion.section>
            </SectionPanel>

            <SectionDivider accent={accent} />
            <SectionPanel accent={glow}>
            {/* 9. Results */}
            <motion.section
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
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

            <SectionDivider accent={accent} />
            <SectionPanel accent={glow}>
            {/* 10. Learnings */}
            <motion.section
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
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
                        <h4 className="text-white text-[13px] font-bold font-display">{l.title}</h4>
                      </div>
                      <p className="text-slate-400 text-[12.5px] leading-relaxed">{l.desc}</p>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </motion.section>
            </SectionPanel>

            <SectionDivider accent={accent} />
            <SectionPanel accent={glow}>
            {/* 11. Roadmap */}
            <motion.section
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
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
                        <h4 className="text-white text-[13px] font-bold font-display">{r.title}</h4>
                      </div>
                      <p className="text-slate-400 text-[12.5px] leading-relaxed">{r.desc}</p>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </motion.section>
            </SectionPanel>

            <SectionDivider accent={accent} />
            <SectionPanel accent={glow}>
            {/* 12. CTA */}
            <motion.section
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
              variants={fadeUp}
            >
              <GlassCard
                accent={glow}
                hover={false}
                className="text-center py-9 sm:py-11 px-6 relative overflow-hidden"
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
                <p className="relative text-slate-400 text-[13px] mb-5 max-w-md mx-auto">
                  Explore the live product, review the source, or return to the showcase.
                </p>
                <div className="relative flex flex-wrap items-center justify-center gap-2.5">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] text-[11px] font-semibold uppercase tracking-wider text-white hover:brightness-110 transition"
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
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] text-[11px] font-semibold border"
                      style={{
                        borderColor: `${accent}50`,
                        background: `${accent}14`,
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
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] text-[11px] font-semibold border border-white/15 bg-white/[0.04] text-slate-200 hover:text-white transition"
                  >
                    Back to Projects
                  </button>
                </div>
              </GlassCard>
            </motion.section>
            </SectionPanel>
          </div>
          </div>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {lightboxIndex !== null && gallery.length > 0 && (
          <ImageLightbox
            images={gallery}
            index={lightboxIndex}
            title={project.title}
            accentColor={accent}
            onClose={() => setLightboxIndex(null)}
            onChange={setLightboxIndex}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default memo(ProjectCaseStudy);
