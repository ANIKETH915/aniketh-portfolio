import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Play,
  Pause,
  Maximize,
  Cpu,
  AlertTriangle,
  Rocket,
  CheckCircle,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PROJECTS } from "./projectsData";
import ProjectCard from "./ProjectCard";
import ArchitectureDiagram from "./ArchitectureDiagram";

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
      className="group/preview relative w-[270px] max-w-[270px] shrink-0 rounded-[20px] overflow-hidden border border-white/12 bg-[#111827]/70 shadow-[0_10px_36px_-10px_rgba(0,0,0,0.55)] transition-all duration-300 will-change-transform hover:border-[#00D4FF]/35 hover:shadow-[0_16px_44px_-10px_rgba(0,212,255,0.28)] hover:scale-[1.02] text-left"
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

        <span className="absolute bottom-2 left-2 text-[9px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#0B1220]/75 backdrop-blur-sm text-[#00D4FF] border border-[#00D4FF]/25">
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
        className="relative w-full max-w-5xl aspect-video rounded-[22px] overflow-hidden border border-white/12 bg-black group/fs shadow-[0_32px_80px_-20px_rgba(0,0,0,0.7)]"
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

const SectionBlock = ({ icon: Icon, title, items, accent = "text-[#00D4FF]" }) => (
  <div className="glass-cyber-card h-full rounded-[20px] p-4 border border-white/[0.08] bg-[#111827]/40 backdrop-blur-md flex flex-col shadow-[0_8px_28px_-16px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.03)_inset]">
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
        className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 bg-[#0B1220]/70 backdrop-blur-md overflow-hidden"
        onClick={onClose}
        role="presentation"
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          data-lenis-prevent
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          className="relative w-full max-w-[1100px] h-[min(68vh,100dvh-6rem)] max-h-[min(68vh,100dvh-6rem)] mt-8 sm:mt-10 flex flex-col rounded-[22px] sm:rounded-[24px] border border-white/12 bg-[#111827]/85 backdrop-blur-2xl overflow-hidden"
          style={{ boxShadow: `0 36px 88px -24px ${project.glowColor}, 0 0 0 1px rgba(255,255,255,0.07) inset` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF]/[0.05] via-transparent to-[#7B61FF]/[0.05] pointer-events-none" />

          {/* Sticky header */}
          <div className="relative z-10 shrink-0 pt-6 sm:pt-7 px-4 sm:px-6 pb-4 sm:pb-5 border-b border-white/[0.08] bg-[#0B1220]/75 backdrop-blur-xl">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <span
                  className="text-[9px] font-mono uppercase tracking-widest mb-1.5 block"
                  style={{ color: project.accentColor }}
                >
                  {project.categoryLabel}
                </span>
                <h2 className="text-lg sm:text-xl font-black font-display text-white leading-tight mb-1.5">
                  {project.title}
                </h2>
                <p className="text-slate-400 text-[13px] leading-relaxed line-clamp-2 sm:max-w-[70%]">{project.desc}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[14px] text-[11px] font-semibold text-white transition-all will-change-transform hover:brightness-110 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                    style={{
                      background: `linear-gradient(135deg, ${project.accentColor}, ${project.secondaryAccent || "#7B61FF"})`,
                      boxShadow: `0 10px 28px -10px ${project.glowColor}, 0 1px 0 rgba(255,255,255,0.12) inset`,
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
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[14px] text-[11px] font-semibold border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/40"
                    style={{
                      borderColor: `${project.accentColor}45`,
                      background: `${project.accentColor}14`,
                      color: project.accentColor,
                    }}
                  >
                    <FaGithub size={13} />
                    GitHub
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 text-slate-400 hover:text-white rounded-[14px] border border-white/10 bg-white/[0.04] transition hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
                  aria-label="Close case study"
                >
                  <X size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* Scrollable body */}
          <div className="modal-scroll relative z-10 flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-6 pt-5 sm:pt-6 pb-6 space-y-5">
            {project.demoVideo ? (
            <div className="glass-cyber-card rounded-[20px] p-5 border border-white/[0.08] bg-[#111827]/35 backdrop-blur-md shadow-[0_8px_28px_-16px_rgba(0,0,0,0.4)]">
              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-center">
                <VideoPreviewCard
                  thumbnail={project.cardImages[0]}
                  videoSrc={project.demoVideo}
                  accentColor={project.accentColor}
                  onPlay={() => setVideoOpen(true)}
                />

                <div className="flex-1 min-w-0">
                  <h3 className="text-white text-base font-bold font-display mb-0.5">Product Walkthrough</h3>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-[#00D4FF]/90 mb-2">
                    Video Demo
                  </p>
                  <p className="text-slate-400 text-[13.5px] leading-relaxed">{project.walkthroughDesc}</p>
                </div>
              </div>
            </div>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
              <SectionBlock icon={Cpu} title="Features" items={project.features} />
              <SectionBlock icon={AlertTriangle} title="Challenges" items={project.challenges} accent="text-amber-400" />
              <SectionBlock
                icon={Rocket}
                title="Future Improvements"
                items={project.futureImprovements}
                accent="text-emerald-400"
              />
            </div>

            {project.architectureDiagram && (
              <ArchitectureDiagram
                diagram={project.architectureDiagram}
                accentColor={project.accentColor}
                secondaryAccent={project.secondaryAccent}
                architecture={project.architecture}
              />
            )}

            <section>
              <h3 className="text-[11px] font-mono uppercase tracking-widest text-[#00D4FF] mb-3">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono text-slate-300 px-2.5 py-1 rounded-full border border-white/[0.1] bg-white/[0.04] shadow-[0_1px_0_rgba(255,255,255,0.04)_inset]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </section>

            {project.caseStudy && (
              <div className="flex flex-wrap gap-2 pt-1 pb-1">
                <a
                  href={project.caseStudy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[14px] text-[11px] font-semibold border border-[#7B61FF]/35 bg-[#7B61FF]/14 text-[#c4b5fd] hover:text-white hover:bg-[#7B61FF]/22 transition-all"
                >
                  <ExternalLink size={13} />
                  Publication
                </a>
              </div>
            )}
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
    const onOpen = (e) => {
      const id = e.detail?.id;
      if (!id) return;
      const project = PROJECTS.find((p) => p.id === id);
      if (project) setSelected(project);
    };
    window.addEventListener("open-project", onOpen);
    return () => window.removeEventListener("open-project", onOpen);
  }, []);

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
    <section id="projects" className="scroll-mt-28 section-y px-6 max-w-7xl mx-auto relative overflow-x-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#00D4FF]/[0.05] blur-[150px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#7B61FF]/[0.06] blur-[130px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-grid-cyber opacity-[0.15] -z-10 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-8 sm:mb-10 text-left"
      >
        <span className="section-eyebrow">
          03 // Flagship Work
        </span>
        <h2 className="section-title mt-1">
          Built to{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] via-[#5B8CFF] to-[#7B61FF] normal-case">
            Ship
          </span>
        </h2>
        <div className="section-divider" />
        <p className="section-subtitle max-w-2xl mt-1">
          Three production builds—from SaaS and agritech to machine learning—each solving a real problem end to end.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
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
