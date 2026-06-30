import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Play,
  Pause,
  Maximize,
  Cpu,
  Layers,
  AlertTriangle,
  Rocket,
  CheckCircle,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PROJECTS } from "./projectsData";
import ProjectCard from "./ProjectCard";

const formatTime = (sec) => {
  if (!sec || !Number.isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

const parseYouTubeId = (input) => {
  if (!input || typeof input !== "string") return "";
  const value = input.trim();
  if (value.includes("/embed/")) {
    return value.split("/embed/")[1].split("?")[0].split("&")[0];
  }
  if (value.includes("youtu.be/")) {
    return value.split("youtu.be/")[1].split("?")[0].split("&")[0];
  }
  if (value.includes("watch?v=")) {
    try {
      return new URL(value).searchParams.get("v") ?? "";
    } catch {
      return "";
    }
  }
  return "";
};

const isYouTubeVideo = (src) => Boolean(parseYouTubeId(src));

const getYouTubePlayerUrl = (src, autoplay = false) => {
  const id = parseYouTubeId(src);
  if (!id) return src;
  const params = new URLSearchParams({ rel: "0", fs: "1" });
  if (autoplay) params.set("autoplay", "1");
  return `https://www.youtube.com/embed/${id}?${params.toString()}`;
};

const getYouTubeThumbnail = (src, quality = "maxresdefault") =>
  `https://img.youtube.com/vi/${parseYouTubeId(src)}/${quality}.jpg`;

const VideoPreviewCard = ({ thumbnail, videoSrc, accentColor, onPlay }) => {
  const [duration, setDuration] = useState(null);
  const [hasError, setHasError] = useState(false);
  const [prevVideoSrc, setPrevVideoSrc] = useState(videoSrc);

  if (videoSrc !== prevVideoSrc) {
    setPrevVideoSrc(videoSrc);
    setHasError(false);
  }

  const isYoutube = isYouTubeVideo(videoSrc);
  const previewThumb = isYoutube
    ? getYouTubeThumbnail(videoSrc, hasError ? "hqdefault" : "maxresdefault")
    : thumbnail;

  useEffect(() => {
    if (!videoSrc || isYoutube) return;
    const v = document.createElement("video");
    v.preload = "metadata";
    v.src = videoSrc;
    const onMeta = () => setDuration(v.duration);
    v.addEventListener("loadedmetadata", onMeta);
    return () => v.removeEventListener("loadedmetadata", onMeta);
  }, [videoSrc, isYoutube]);

  if (!videoSrc) {
    return (
      <div className="relative w-[270px] max-w-[270px] shrink-0 rounded-xl overflow-hidden border border-white/10 bg-slate-900/60">
        <div className="aspect-video relative overflow-hidden">
          <img src={thumbnail} alt="Project thumbnail fallback" className="w-full h-full object-cover" draggable={false} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onPlay}
      className="group/preview relative w-[270px] max-w-[270px] shrink-0 rounded-xl overflow-hidden border border-white/10 bg-slate-900/60 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-cyan-500/30 hover:shadow-[0_12px_40px_-8px_rgba(6,182,212,0.25)] hover:scale-[1.02] text-left"
      aria-label="Play project demo video"
    >
      <div className="aspect-video relative overflow-hidden">
        <img
          src={previewThumb}
          alt="Project demo walkthrough preview thumbnail"
          className="w-full h-full object-cover transition-transform duration-500 group-hover/preview:scale-105"
          draggable={false}
          onError={() => {
            if (isYoutube && !hasError) {
              setHasError(true);
            }
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />

        <span className="absolute inset-0 flex items-center justify-center">
          <span
            className="w-10 h-10 rounded-full flex items-center justify-center border border-white/25 backdrop-blur-md transition-transform duration-300 group-hover/preview:scale-110"
            style={{ background: `${accentColor}22`, boxShadow: `0 0 24px ${accentColor}35` }}
          >
            <Play size={17} className="text-white ml-0.5" fill="white" />
          </span>
        </span>

        <span className="absolute bottom-2 left-2 text-[9px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-cyan-300 border border-cyan-500/20">
          Live Demo
        </span>

        {duration != null && (
          <span className="absolute bottom-2 right-2 text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded bg-black/75 text-white/90">
            {formatTime(duration)}
          </span>
        )}
      </div>
    </button>
  );
};

const FullscreenVideo = ({ src, accentColor, onClose }) => {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const barRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [dragging, setDragging] = useState(false);
  const isYoutube = isYouTubeVideo(src);

  const seek = useCallback(
    (clientX) => {
      if (!barRef.current || !videoRef.current || !dur) return;
      const rect = barRef.current.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      videoRef.current.currentTime = ratio * dur;
      setTime(ratio * dur);
    },
    [dur]
  );

  useEffect(() => {
    if (isYoutube) return;
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setTime(v.currentTime);
    const onMeta = () => {
      setDur(v.duration);
      v.play().catch(() => setPlaying(false));
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onMeta);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, [isYoutube]);

  useEffect(() => {
    if (isYoutube || !dragging) return;
    const onMove = (e) => seek(e.clientX);
    const onUp = () => setDragging(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [dragging, seek, isYoutube]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) v.pause();
    else v.play().catch(() => {});
  };

  const pct = dur ? (time / dur) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10001] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-full border border-white/10 bg-white/5 transition z-10"
        aria-label="Close video"
      >
        <X size={18} />
      </button>

      <motion.div
        initial={{ scale: 0.94 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.94 }}
        ref={wrapRef}
        className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black group/fs"
        onClick={(e) => e.stopPropagation()}
      >
        {isYoutube ? (
          <iframe
            title="Project demo video"
            src={getYouTubePlayerUrl(src, true)}
            className="w-full h-full bg-black"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <>
            <video ref={videoRef} src={src} className="w-full h-full object-contain bg-black" playsInline preload="metadata" muted />

            <div className="absolute inset-x-0 bottom-0 px-5 pb-4 pt-12 bg-gradient-to-t from-black/95 via-black/60 to-transparent">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggle}
                  className="p-1.5 text-white/90 hover:text-cyan-300 transition-colors shrink-0"
                  aria-label={playing ? "Pause" : "Play"}
                >
                  {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                </button>
                <span className="text-xs font-mono text-white/70 tabular-nums shrink-0">{formatTime(time)}</span>
                <div
                  ref={barRef}
                  role="slider"
                  aria-valuemin={0}
                  aria-valuemax={dur}
                  aria-valuenow={time}
                  className="relative flex-1 h-1.5 rounded-full bg-white/20 cursor-pointer"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setDragging(true);
                    seek(e.clientX);
                  }}
                >
                  <div
                    className="absolute inset-y-0 left-0 rounded-full pointer-events-none"
                    style={{ width: `${pct}%`, background: accentColor }}
                  />
                </div>
                <span className="text-xs font-mono text-white/50 tabular-nums shrink-0">{formatTime(dur)}</span>
                <button
                  type="button"
                  onClick={() => wrapRef.current?.requestFullscreen?.()}
                  className="p-1.5 text-white/70 hover:text-cyan-300 transition-colors shrink-0"
                  aria-label="Fullscreen"
                >
                  <Maximize size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
};

const SectionBlock = ({ icon: Icon, title, items, accent = "text-cyan-400" }) => (
  <div className="glass-cyber-card h-full rounded-xl p-4 border border-white/[0.06] bg-white/[0.02] backdrop-blur-md flex flex-col">
    <h4 className={`text-[11px] font-bold font-mono uppercase tracking-wider mb-2.5 flex items-center gap-1.5 ${accent}`}>
      <Icon size={13} />
      {title}
    </h4>
    <ul className="space-y-1.5 flex-1">
      {items.map((item) => (
        <li key={item} className="flex gap-1.5 text-slate-400 text-[13px] leading-snug">
          <CheckCircle size={12} className="text-emerald-500/80 mt-0.5 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const DetailModal = ({ project, onClose }) => {
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") videoOpen ? setVideoOpen(false) : onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, videoOpen]);

  if (!project) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-5 bg-slate-950/30 backdrop-blur-md overflow-hidden"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          data-lenis-prevent
          onClick={(e) => e.stopPropagation()}
          className="relative w-[72vw] max-w-[1100px] h-[78vh] max-h-[78vh] mt-9 flex flex-col rounded-3xl border border-white/10 bg-slate-950/55 backdrop-blur-2xl overflow-hidden shadow-[0_32px_80px_-20px_rgba(6,182,212,0.18)]"
          style={{ boxShadow: `0 32px 80px -20px ${project.glowColor}, 0 0 0 1px rgba(255,255,255,0.06) inset` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.04] via-transparent to-purple-500/[0.04] pointer-events-none" />

          {/* Sticky header */}
          <div className="relative z-10 shrink-0 pt-11 px-5 pb-7 border-b border-white/[0.07] bg-slate-1000/70 backdrop-blur-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <span
                  className="text-[9px] font-mono uppercase tracking-widest mb-1 block"
                  style={{ color: project.accentColor }}
                >
                  {project.categoryLabel}
                </span>
                <h2 className="text-lg sm:text-xl font-black font-display text-white leading-tight mb-1 truncate">
                  {project.title}
                </h2>
                <p className="text-slate-400 text-[13px] leading-relaxed line-clamp-2 max-w-[70%]">{project.desc}</p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-white/20 transition"
                  >
                    <FaGithub size={12} />
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold border border-cyan-500/25 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 hover:text-white transition"
                  >
                    <ExternalLink size={11} />
                    Live Demo
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg border border-white/10 bg-white/[0.04] transition hover:border-white/20"
                  aria-label="Close"
                >
                  <X size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* Scrollable body */}
          <div className="modal-scroll relative z-10 flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 pt-6 pb-5 space-y-5">
            <div className="glass-cyber-card rounded-xl p-5 border border-white/[0.07] bg-white/[0.02] backdrop-blur-md">
              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-center">
                <VideoPreviewCard
                  thumbnail={project.cardImages[0]}
                  videoSrc={project.demoVideo}
                  accentColor={project.accentColor}
                  onPlay={() => setVideoOpen(true)}
                />

                <div className="flex-1 min-w-0">
                  <h3 className="text-white text-base font-bold font-display mb-0.5">Live Demo</h3>
                  <p className="text-[9px] font-mono uppercase tracking-widest text-cyan-400/80 mb-2">
                    Project Walkthrough
                  </p>
                  <p className="text-slate-400 text-[13px] leading-relaxed">{project.walkthroughDesc}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
              <SectionBlock icon={Cpu} title="Features" items={project.features} />
              <SectionBlock icon={Layers} title="Architecture" items={project.architecture} accent="text-purple-400" />
              <SectionBlock icon={AlertTriangle} title="Challenges" items={project.challenges} accent="text-amber-400" />
              <SectionBlock
                icon={Rocket}
                title="Future Improvements"
                items={project.futureImprovements}
                accent="text-emerald-400"
              />
            </div>

            <section>
              <h3 className="text-[11px] font-mono uppercase tracking-widest text-cyan-400 mb-2">Tech Stack</h3>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[9px] font-mono text-slate-300 px-2 py-0.5 rounded-md border border-white/10 bg-white/[0.03]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </section>

            <div className="flex flex-wrap gap-2 pt-0 pb-1">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[11px] font-semibold border border-cyan-500/25 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 hover:text-white transition"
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[11px] font-semibold border border-white/10 bg-white/[0.03] text-slate-300 hover:text-white transition"
                >
                  <FaGithub size={13} />
                  GitHub
                </a>
              )}
              {project.caseStudy && (
                <a
                  href={project.caseStudy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[11px] font-semibold border border-purple-500/25 bg-purple-500/10 text-purple-300 hover:text-white transition"
                >
                  <ExternalLink size={13} />
                  Publication
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {videoOpen && project.demoVideo && (
          <FullscreenVideo
            src={project.demoVideo}
            accentColor={project.accentColor}
            onClose={() => setVideoOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

const Projects = () => {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (selected) {
      window.lenis?.stop();
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      window.lenis?.start();
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      window.lenis?.start();
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="projects" className="scroll-mt-28 py-24 px-6 max-w-7xl mx-auto relative select-none">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/[0.04] blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/[0.05] blur-[130px] rounded-full -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-grid-cyber opacity-20 -z-10 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-cyan-400/85 mb-3 block">
          // Flagship Work
        </span>
        <h2 className="section-title text-center">
          Featured{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 normal-case">
            Projects
          </span>
        </h2>
        <div className="section-divider mx-auto" />
        <p className="text-slate-400/90 text-sm max-w-xl mx-auto mt-4 leading-relaxed">
          Three production builds — SaaS, agritech, and machine learning.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} onSelect={setSelected} />
        ))}
      </div>

      <AnimatePresence>
        {selected && <DetailModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
