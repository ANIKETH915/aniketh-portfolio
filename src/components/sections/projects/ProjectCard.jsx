import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Check } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const MEDIA_HEIGHT = {
  tall: "h-[200px] sm:h-[220px]",
  balanced: "h-[200px] sm:h-[220px]",
  compact: "h-[200px] sm:h-[220px]",
};

const BrowserChrome = ({ accentColor, title }) => (
  <div className="relative z-20 flex items-center gap-2 px-2.5 sm:px-3 py-2 border-b border-white/[0.08] bg-[#0B1220]/90 backdrop-blur-md">
    <div className="flex items-center gap-1.5 shrink-0">
      <span className="h-2 w-2 rounded-full bg-[#ff5f57]/90" />
      <span className="h-2 w-2 rounded-full bg-[#febc2e]/90" />
      <span className="h-2 w-2 rounded-full bg-[#28c840]/90" />
    </div>
    <div
      className="flex-1 min-w-0 mx-1 flex items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-1"
      style={{ boxShadow: `inset 0 0 12px ${accentColor}10` }}
    >
      <span className="truncate text-[9px] sm:text-[10px] font-mono text-slate-400 tracking-wide">
        {title}
      </span>
    </div>
  </div>
);

const DesktopChrome = ({ accentColor, title }) => (
  <div className="relative z-20 flex items-center gap-2 px-2.5 sm:px-3 py-2 border-b border-white/[0.08] bg-[#0B1220]/92 backdrop-blur-md">
    <div
      className="h-5 w-5 rounded-md border flex items-center justify-center shrink-0"
      style={{
        borderColor: `${accentColor}40`,
        background: `${accentColor}18`,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: accentColor, boxShadow: `0 0 6px ${accentColor}` }}
      />
    </div>
    <span className="truncate text-[10px] font-mono text-slate-400 tracking-wide">
      {title}
    </span>
  </div>
);

/** Single premium cover — no carousel, no arrows */
const CoverPreview = ({
  project,
  onSelect,
  cover,
  accentColor,
  categoryLabel,
  identity,
  mediaRatio = "balanced",
  frame = "browser",
}) => {
  const overlayClass =
    identity === "field"
      ? "from-[#0B1220] via-[#0B1220]/35 to-emerald-950/20"
      : identity === "insight"
        ? "from-[#0B1220] via-[#0B1220]/40 to-[#7B61FF]/15"
        : "from-[#0B1220] via-[#0B1220]/30 to-transparent";

  const urlLabel =
    project?.live?.replace(/^https?:\/\//, "").split("/")[0] ||
    project?.title ||
    "app.preview";

  return (
    <div className="relative overflow-hidden rounded-t-[inherit]">
      {frame === "desktop" ? (
        <DesktopChrome accentColor={accentColor} title={project?.title || categoryLabel} />
      ) : (
        <BrowserChrome accentColor={accentColor} title={urlLabel} />
      )}

      <div
        className={`relative ${MEDIA_HEIGHT[mediaRatio] || MEDIA_HEIGHT.balanced} overflow-hidden group/cover`}
      >
        <div
          className="absolute inset-0 z-[15] pointer-events-none opacity-40 group-hover/cover:opacity-75 transition-opacity duration-500"
          style={{
            boxShadow: `inset 0 0 48px ${accentColor}20, inset 0 -20px 36px rgba(11,18,32,0.3)`,
          }}
        />

        <img
          src={cover}
          alt={`${project?.title || categoryLabel} cover`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-top will-change-transform transition-transform duration-700 ease-out group-hover/cover:scale-[1.05]"
          draggable={false}
        />

        <div
          className={`absolute inset-0 bg-gradient-to-t ${overlayClass} pointer-events-none z-10 opacity-70 group-hover/cover:opacity-40 transition-opacity duration-500`}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-[#0B1220]/25 pointer-events-none z-10" />

        <div className="absolute inset-0 z-[18] flex flex-col justify-end p-3 sm:p-3.5 opacity-0 translate-y-2 group-hover/cover:opacity-100 group-hover/cover:translate-y-0 transition-all duration-400 ease-out pointer-events-none group-hover/cover:pointer-events-auto">
          <div
            className="rounded-xl border border-white/[0.12] bg-[#0B1220]/78 backdrop-blur-xl p-3"
            style={{
              boxShadow: `0 0 28px ${accentColor}18, 0 16px 40px -20px rgba(0,0,0,0.7)`,
            }}
          >
            <p
              className="text-[10px] font-mono uppercase tracking-[0.14em] mb-1"
              style={{ color: accentColor }}
            >
              {categoryLabel}
            </p>
            <h4 className="text-white text-[13px] sm:text-[14px] font-semibold font-display leading-snug mb-1">
              {project?.title}
            </h4>
            <p className="text-slate-300/90 text-[11px] leading-relaxed line-clamp-2 mb-2">
              {project?.desc}
            </p>
            <div className="flex flex-wrap gap-1 mb-2.5">
              {(project?.tech || []).slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="text-[9px] font-medium px-1.5 py-0.5 rounded-full border border-white/10 bg-white/[0.05] text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {project?.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-[9px] font-semibold uppercase tracking-wide text-white transition hover:brightness-110"
                  style={{
                    background: `linear-gradient(135deg, ${accentColor}, ${project.secondaryAccent || "#7B61FF"})`,
                  }}
                >
                  <ExternalLink size={10} />
                  Live
                </a>
              )}
              {project?.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center justify-center gap-1 rounded-lg border px-1.5 py-1.5 text-[9px] font-semibold transition"
                  style={{
                    borderColor: `${accentColor}45`,
                    color: accentColor,
                    background: `${accentColor}14`,
                  }}
                >
                  <FaGithub size={11} />
                  Code
                </a>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect?.(project);
                }}
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-1.5 py-1.5 text-[9px] font-semibold text-slate-200 hover:text-white hover:border-white/25 transition"
              >
                Details
                <ArrowUpRight size={10} />
              </button>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-[12] overflow-hidden">
          <div className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.1] to-transparent -translate-x-[200%] group-hover/cover:translate-x-[350%] transition-transform duration-[1000ms] ease-out will-change-transform" />
        </div>

        <div className="absolute top-2.5 left-2.5 z-30 group-hover/cover:opacity-0 transition-opacity duration-300">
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
      </div>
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
    frame = "browser",
    highlights = [],
    metric,
    indexLabel,
  } = project;

  const cover = project.cardImages?.[0];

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
          <CoverPreview
            project={project}
            onSelect={onSelect}
            cover={cover}
            accentColor={accentColor}
            categoryLabel={project.categoryLabel}
            identity={identity}
            mediaRatio={mediaRatio}
            frame={frame}
          />
        </div>

        <div className="relative z-10 flex flex-1 flex-col min-h-0 px-3.5 sm:px-4 pt-2.5 pb-2">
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
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
