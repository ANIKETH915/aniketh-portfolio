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
  tall: "h-[168px] sm:h-[184px]",
  balanced: "h-[168px] sm:h-[184px]",
  compact: "h-[168px] sm:h-[184px]",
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
      ? "from-[#0B1220] via-[#0B1220]/45 to-emerald-950/25"
      : identity === "insight"
        ? "from-[#0B1220] via-[#0B1220]/50 to-[#7B61FF]/20"
        : "from-[#0B1220] via-[#0B1220]/40 to-transparent";

  return (
    <div
      className={`relative ${MEDIA_HEIGHT[mediaRatio] || MEDIA_HEIGHT.balanced} overflow-hidden group/carousel`}
    >
      {/* Soft frame glow */}
      <div
        className="absolute inset-0 z-[15] pointer-events-none opacity-45 group-hover/carousel:opacity-80 transition-opacity duration-500"
        style={{
          boxShadow: `inset 0 0 48px ${accentColor}22, inset 0 -24px 40px rgba(11,18,32,0.35)`,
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
          className="absolute inset-0 w-full h-full object-cover object-top will-change-transform transition-transform duration-700 ease-out group-hover/carousel:scale-[1.06]"
          draggable={false}
        />
      </AnimatePresence>

      <div
        className={`absolute inset-0 bg-gradient-to-t ${overlayClass} pointer-events-none z-10`}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.1] via-transparent to-[#0B1220]/30 pointer-events-none z-10" />
      <div
        className="absolute inset-x-0 bottom-0 h-24 pointer-events-none z-[11]"
        style={{
          background: `linear-gradient(to top, ${accentColor}18, transparent)`,
        }}
      />

      {/* Interactive glass sheen on hover */}
      <div className="pointer-events-none absolute inset-0 z-[12] overflow-hidden">
        <div className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.12] to-transparent -translate-x-[200%] group-hover/carousel:translate-x-[350%] transition-transform duration-[1000ms] ease-out will-change-transform" />
      </div>

      <div className="absolute top-3.5 left-3.5 z-30 flex items-center gap-2">
        <span
          className="text-[10px] font-mono uppercase tracking-[0.12em] px-2.5 py-1 rounded-full border backdrop-blur-md font-medium"
          style={{
            color: accentColor,
            borderColor: `${accentColor}55`,
            background: "rgba(11,18,32,0.82)",
            boxShadow: `0 0 20px ${accentColor}28, 0 4px 12px rgba(0,0,0,0.35)`,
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
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-30 p-1.5 rounded-full bg-[#0B1220]/80 backdrop-blur-md border border-white/15 text-white/90 hover:text-white hover:border-white/25 opacity-0 group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-all duration-300 will-change-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            type="button"
            onClick={(e) => paginate(e, 1)}
            aria-label="Next image"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-30 p-1.5 rounded-full bg-[#0B1220]/80 backdrop-blur-md border border-white/15 text-white/90 hover:text-white hover:border-white/25 opacity-0 group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-all duration-300 will-change-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50"
          >
            <ChevronRight size={15} />
          </button>

          <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#0B1220]/55 backdrop-blur-md border border-white/10">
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
                          width: 18,
                          height: 6,
                          background: accentColor,
                          boxShadow: `0 0 10px ${accentColor}`,
                        }
                      : {
                          width: 6,
                          height: 6,
                          background: "rgba(255,255,255,0.35)",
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
      ? "rounded-[24px]"
      : identity === "insight"
        ? "rounded-[22px]"
        : "rounded-[24px]";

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
        className={`group relative h-full flex flex-col ${radius} border border-white/[0.1] bg-[#111827]/60 backdrop-blur-xl overflow-hidden transition-all duration-500 ease-out will-change-transform hover:-translate-y-2.5`}
        style={{
          borderColor: focused ? `${accentColor}45` : undefined,
          boxShadow: focused
            ? `0 36px 80px -28px ${glowColor}, 0 12px 32px -16px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.08) inset`
            : "0 20px 52px -26px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.045) inset",
        }}
      >
        {/* Accent rail / identity mark */}
        <div
          className="absolute top-0 inset-x-0 h-[2px] z-20 opacity-75 group-hover:opacity-100 transition-opacity duration-500"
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
            className="absolute top-2.5 right-3.5 z-20 font-display text-[1.85rem] font-bold leading-none select-none pointer-events-none transition-opacity duration-500"
            style={{
              color: accentColor,
              opacity: focused ? 0.2 : 0.09,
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
              background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 68%)`,
            }}
          />
        )}

        {/* Ambient corner bloom — unique per identity */}
        <div
          className="absolute -bottom-20 -right-16 w-52 h-52 rounded-full blur-[80px] pointer-events-none z-0 opacity-35 group-hover:opacity-55 transition-opacity duration-500"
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

        <div className="relative z-10 flex flex-1 flex-col min-h-0 px-3.5 sm:px-4 pt-2.5 pb-2">
          {/* Body — grows; leftover height sits above CTAs */}
          <div className="flex flex-1 flex-col min-h-0 gap-0">
            {metric && (
              <div
                className="mb-1.5 inline-flex items-baseline gap-1.5 self-start rounded-lg border px-2.5 py-1"
                style={{
                  borderColor: `${accentColor}40`,
                  background: `${accentColor}14`,
                  boxShadow: `0 0 16px ${accentColor}10`,
                }}
              >
                <span
                  className="text-[15px] font-bold font-display tabular-nums leading-none"
                  style={{ color: accentColor }}
                >
                  {metric.value}
                </span>
                <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                  {metric.label}
                </span>
              </div>
            )}

            <h3
              className={`text-white text-[1.02rem] sm:text-[1.08rem] font-semibold font-display tracking-tight mb-1 leading-snug transition-colors duration-300 ${titleHover}`}
            >
              {project.title}
            </h3>

            <p className="text-slate-400 text-[12.5px] sm:text-[13px] leading-[1.5] mb-1.5 line-clamp-2">
              {project.desc}
            </p>

            <div className="flex flex-wrap gap-1 mb-1.5">
              {project.tech.slice(0, 5).map((t) => (
                <span
                  key={t}
                  className="text-[10px] font-medium px-2 py-0.5 rounded-full border transition-all duration-300"
                  style={{
                    color: "rgba(226,232,240,0.9)",
                    borderColor: "rgba(255,255,255,0.09)",
                    background: "rgba(255,255,255,0.03)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${accentColor}50`;
                    e.currentTarget.style.color = accentColor;
                    e.currentTarget.style.background = `${accentColor}14`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)";
                    e.currentTarget.style.color = "rgba(226,232,240,0.9)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  }}
                >
                  {t}
                </span>
              ))}
              {project.tech.length > 5 && (
                <span className="text-[10px] font-mono text-slate-500 px-1.5 py-0.5">
                  +{project.tech.length - 5}
                </span>
              )}
            </div>

            {highlights.length > 0 && (
              <ul className="space-y-0.5">
                {highlights.slice(0, 3).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-1.5 text-[12px] text-slate-400 leading-snug"
                  >
                    <Check
                      size={12}
                      className="mt-0.5 shrink-0"
                      style={{ color: accentColor }}
                      strokeWidth={2.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Cohesive CTA block — pinned to bottom */}
          <div className="mt-auto shrink-0 flex flex-col gap-1 border-t border-white/[0.08] pt-2">
            <div className="grid grid-cols-[1fr_auto] gap-1.5 items-stretch">
              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-all duration-300 will-change-transform hover:brightness-110 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  style={{
                    background: `linear-gradient(135deg, ${accentColor}, ${secondaryAccent})`,
                    boxShadow: `0 10px 28px -12px ${glowColor}, 0 1px 0 rgba(255,255,255,0.15) inset`,
                  }}
                >
                  <ExternalLink size={13} />
                  Live Demo
                </a>
              ) : (
                <div />
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`inline-flex h-10 items-center justify-center gap-2 rounded-xl border text-[11px] font-semibold transition-all duration-300 will-change-transform hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/40 ${
                    project.live ? "px-3.5" : "col-span-2"
                  }`}
                  style={{
                    borderColor: `${accentColor}40`,
                    background: `${accentColor}12`,
                    color: accentColor,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${accentColor}22`;
                    e.currentTarget.style.borderColor = `${accentColor}60`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = `${accentColor}12`;
                    e.currentTarget.style.borderColor = `${accentColor}40`;
                  }}
                  aria-label="GitHub repository"
                >
                  <FaGithub size={14} />
                  <span className={project.live ? "hidden sm:inline" : ""}>
                    {project.live ? "Code" : "GitHub"}
                  </span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="group/case relative inline-flex h-9 w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-white/[0.1] bg-white/[0.03] px-4 text-[11px] font-medium tracking-wide text-slate-300 backdrop-blur-sm transition-all duration-400 hover:border-[#00D4FF]/30 hover:bg-white/[0.05] hover:text-white hover:shadow-[0_0_24px_rgba(0,212,255,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/40"
            >
              <span
                className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-400 group-hover/case:opacity-100"
                style={{
                  background: `radial-gradient(ellipse at 50% 0%, ${accentColor}18, transparent 65%)`,
                }}
                aria-hidden
              />
              <span className="relative">View Case Study</span>
              <ArrowUpRight
                size={13}
                className="relative text-slate-500 transition-all duration-300 group-hover/case:translate-x-0.5 group-hover/case:-translate-y-0.5 group-hover/case:text-[#00D4FF]"
              />
              <span
                className="pointer-events-none absolute bottom-[5px] left-1/2 h-px w-0 -translate-x-1/2 rounded-full transition-all duration-400 ease-out group-hover/case:w-28"
                style={{
                  background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
                }}
                aria-hidden
              />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
