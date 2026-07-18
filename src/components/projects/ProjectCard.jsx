import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ExternalLink,
  Check,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0.45 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0.45 }),
};

const MEDIA_HEIGHT = {
  tall: "h-[220px] sm:h-[240px]",
  balanced: "h-[200px] sm:h-[220px]",
  compact: "h-[180px] sm:h-[200px]",
};

const ImageCarousel = ({
  images,
  accentColor,
  categoryLabel,
  identity,
  mediaRatio = "balanced",
}) => {
  const [[index, direction], setSlide] = useState([0, 0]);
  const count = images.length;

  const goTo = (e, next) => {
    e.stopPropagation();
    if (next === index) return;
    setSlide([next, next > index ? 1 : -1]);
  };

  const paginate = (e, dir) => {
    e.stopPropagation();
    setSlide([((index + dir + count) % count + count) % count, dir]);
  };

  const overlayClass =
    identity === "field"
      ? "from-[#0B1220] via-[#0B1220]/30 to-emerald-950/20"
      : identity === "insight"
        ? "from-[#0B1220] via-[#0B1220]/45 to-[#7B61FF]/15"
        : "from-[#0B1220] via-[#0B1220]/35 to-transparent";

  return (
    <div
      className={`relative ${MEDIA_HEIGHT[mediaRatio] || MEDIA_HEIGHT.balanced} overflow-hidden group/carousel`}
    >
      {/* Soft frame glow */}
      <div
        className="absolute inset-0 z-[15] pointer-events-none opacity-40 group-hover/carousel:opacity-70 transition-opacity duration-500"
        style={{
          boxShadow: `inset 0 0 40px ${accentColor}18`,
        }}
      />

      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.img
          key={index}
          src={images[index]}
          alt={`${categoryLabel} screenshot ${index + 1}`}
          loading="lazy"
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.42, ease: [0.32, 0.72, 0, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/carousel:scale-[1.05]"
          draggable={false}
        />
      </AnimatePresence>

      <div
        className={`absolute inset-0 bg-gradient-to-t ${overlayClass} pointer-events-none z-10`}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none z-10" />

      {/* Interactive glass sheen on hover */}
      <div className="pointer-events-none absolute inset-0 z-[12] overflow-hidden">
        <div className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.1] to-transparent -translate-x-[200%] group-hover/carousel:translate-x-[350%] transition-transform duration-[1000ms] ease-out" />
      </div>

      <div className="absolute top-3.5 left-3.5 z-30 flex items-center gap-2">
        <span
          className="text-[10px] font-mono uppercase tracking-[0.1em] px-2.5 py-1 rounded-full border backdrop-blur-md font-medium"
          style={{
            color: accentColor,
            borderColor: `${accentColor}50`,
            background: "rgba(11,18,32,0.75)",
            boxShadow: `0 0 18px ${accentColor}20`,
          }}
        >
          {categoryLabel}
        </span>
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => paginate(e, -1)}
            aria-label="Previous image"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-30 p-1.5 rounded-full bg-[#0B1220]/75 backdrop-blur-md border border-white/12 text-white/90 hover:text-white opacity-0 group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            type="button"
            onClick={(e) => paginate(e, 1)}
            aria-label="Next image"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-30 p-1.5 rounded-full bg-[#0B1220]/75 backdrop-blur-md border border-white/12 text-white/90 hover:text-white opacity-0 group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
          >
            <ChevronRight size={15} />
          </button>

          <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => goTo(e, i)}
                aria-label={`Go to image ${i + 1}`}
                className="p-0.5"
              >
                <span
                  className="block rounded-full transition-all duration-300"
                  style={
                    i === index
                      ? {
                          width: 16,
                          height: 6,
                          background: accentColor,
                          boxShadow: `0 0 8px ${accentColor}`,
                        }
                      : {
                          width: 6,
                          height: 6,
                          background: "rgba(255,255,255,0.4)",
                        }
                  }
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const ProjectCard = ({ project, index, onSelect }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [focused, setFocused] = useState(false);

  const {
    accentColor,
    glowColor,
    secondaryAccent = "#7B61FF",
    identity = "flagship",
    mediaRatio = "balanced",
    highlights = [],
    metric,
    indexLabel,
  } = project;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - left, y: e.clientY - top });
  };

  const radius =
    identity === "field"
      ? "rounded-[26px]"
      : identity === "insight"
        ? "rounded-2xl"
        : "rounded-[22px]";

  const titleHover =
    identity === "field"
      ? "group-hover:text-emerald-300"
      : identity === "insight"
        ? "group-hover:text-[#c4b5fd]"
        : "group-hover:text-[#00D4FF]";

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        delay: index * 0.12,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setFocused(true)}
        onMouseLeave={() => setFocused(false)}
        className={`group relative h-full flex flex-col ${radius} border border-white/[0.1] bg-[#111827]/55 backdrop-blur-xl overflow-hidden transition-all duration-500 ease-out hover:-translate-y-2.5`}
        style={{
          borderColor: focused ? `${accentColor}40` : undefined,
          boxShadow: focused
            ? `0 32px 72px -24px ${glowColor}, 0 0 0 1px rgba(255,255,255,0.07) inset`
            : "0 18px 48px -24px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04) inset",
        }}
      >
        {/* Accent rail / identity mark */}
        <div
          className="absolute top-0 inset-x-0 h-[2px] z-20 opacity-70 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              identity === "flagship"
                ? `linear-gradient(90deg, transparent 5%, ${accentColor}, ${secondaryAccent}, transparent 95%)`
                : identity === "field"
                  ? `linear-gradient(90deg, transparent, ${accentColor}, transparent)`
                  : `linear-gradient(90deg, ${secondaryAccent}, ${accentColor}, transparent)`,
          }}
        />

        {/* Index watermark */}
        {indexLabel && (
          <span
            className="absolute top-3 right-4 z-20 font-display text-[2.4rem] font-bold leading-none select-none pointer-events-none transition-opacity duration-500"
            style={{
              color: accentColor,
              opacity: focused ? 0.18 : 0.08,
            }}
            aria-hidden
          >
            {indexLabel}
          </span>
        )}

        {focused && (
          <div
            className="pointer-events-none absolute inset-0 z-[5]"
            style={{
              background: `radial-gradient(340px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 68%)`,
            }}
          />
        )}

        {/* Ambient corner bloom — unique per identity */}
        <div
          className="absolute -bottom-20 -right-16 w-48 h-48 rounded-full blur-[80px] pointer-events-none z-0 opacity-30 group-hover:opacity-50 transition-opacity duration-500"
          style={{
            background:
              identity === "field"
                ? accentColor
                : identity === "insight"
                  ? secondaryAccent
                  : accentColor,
          }}
        />

        <div className="relative z-[1] shrink-0">
          <ImageCarousel
            images={project.cardImages}
            accentColor={accentColor}
            categoryLabel={project.categoryLabel}
            identity={identity}
            mediaRatio={mediaRatio}
          />
        </div>

        <div className="relative z-10 flex flex-col flex-1 p-5 sm:p-6 min-h-0">
          {/* Metric chip for insight identity */}
          {metric && (
            <div
              className="mb-3 inline-flex items-baseline gap-2 self-start rounded-xl border px-3 py-1.5"
              style={{
                borderColor: `${accentColor}35`,
                background: `${accentColor}12`,
              }}
            >
              <span
                className="text-lg font-bold font-display tabular-nums leading-none"
                style={{ color: accentColor }}
              >
                {metric.value}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                {metric.label}
              </span>
            </div>
          )}

          <h3
            className={`text-white text-[1.1rem] sm:text-[1.15rem] font-semibold font-display tracking-tight mb-2.5 leading-snug transition-colors duration-300 ${titleHover}`}
          >
            {project.title}
          </h3>

          <p className="text-slate-400 text-[13.5px] leading-[1.7] mb-4 line-clamp-2">
            {project.desc}
          </p>

          {/* Tech stack pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all duration-300"
                style={{
                  color: "rgba(226,232,240,0.9)",
                  borderColor: "rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.03)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${accentColor}45`;
                  e.currentTarget.style.color = accentColor;
                  e.currentTarget.style.background = `${accentColor}12`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.color = "rgba(226,232,240,0.9)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Key features */}
          {highlights.length > 0 && (
            <ul className="space-y-1.5 mb-5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[12.5px] text-slate-400 leading-snug"
                >
                  <Check
                    size={13}
                    className="mt-0.5 shrink-0"
                    style={{ color: accentColor }}
                    strokeWidth={2.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {/* CTA row — Live Demo & GitHub primary */}
          <div className="flex flex-col gap-2.5 pt-4 border-t border-white/[0.07] mt-auto">
            <div className="flex items-center gap-2">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-all duration-300 hover:brightness-110 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  style={{
                    background: `linear-gradient(135deg, ${accentColor}, ${secondaryAccent})`,
                    boxShadow: `0 10px 28px -10px ${glowColor}`,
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
                  onClick={(e) => e.stopPropagation()}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl border text-[11px] font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                    project.live ? "px-3.5 py-2.5" : "flex-1 py-2.5"
                  }`}
                  style={{
                    borderColor: `${accentColor}35`,
                    background: `${accentColor}10`,
                    color: accentColor,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${accentColor}20`;
                    e.currentTarget.style.borderColor = `${accentColor}55`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = `${accentColor}10`;
                    e.currentTarget.style.borderColor = `${accentColor}35`;
                  }}
                  aria-label="GitHub repository"
                >
                  <FaGithub size={14} />
                  {!project.live && <span>GitHub</span>}
                  {project.live && (
                    <span className="hidden sm:inline">Code</span>
                  )}
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-[11px] font-medium text-slate-400 border border-white/[0.07] bg-white/[0.02] hover:text-white hover:border-white/15 hover:bg-white/[0.04] transition-all duration-300"
            >
              View case study
              <ArrowUpRight size={12} />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
