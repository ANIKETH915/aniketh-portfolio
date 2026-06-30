import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? "105%" : "-105%", opacity: 0.6 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? "-105%" : "105%", opacity: 0.6 }),
};

const ImageCarousel = ({ images, accentColor, categoryLabel }) => {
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

  return (
    <div className="relative h-full min-h-0 overflow-hidden rounded-t-3xl group/carousel">
      <div
        className="absolute inset-0 rounded-t-3xl p-px pointer-events-none z-20"
        style={{
          background: `linear-gradient(135deg, ${accentColor}55, transparent 45%, ${accentColor}25)`,
          boxShadow: `inset 0 0 30px ${accentColor}08`,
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
          transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover/carousel:scale-[1.04]"
          draggable={false}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/30 pointer-events-none z-10" />
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-transparent opacity-60 group-hover/carousel:opacity-100 transition-opacity duration-500 pointer-events-none z-10" />

      <div className="absolute top-3 left-3 z-30">
        <span
          className="text-[9px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-md"
          style={{
            color: accentColor,
            borderColor: `${accentColor}40`,
            background: `${accentColor}14`,
          }}
        >
          {categoryLabel}
        </span>
      </div>

      <button
        type="button"
        onClick={(e) => paginate(e, -1)}
        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-30 p-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white/90 hover:text-white hover:bg-black/70 hover:border-cyan-500/40 opacity-70 group-hover/carousel:opacity-100 transition-all duration-300 hover:scale-105"
        aria-label="Previous image"
      >
        <ChevronLeft size={15} />
      </button>
      <button
        type="button"
        onClick={(e) => paginate(e, 1)}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-30 p-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white/90 hover:text-white hover:bg-black/70 hover:border-cyan-500/40 opacity-70 group-hover/carousel:opacity-100 transition-all duration-300 hover:scale-105"
        aria-label="Next image"
      >
        <ChevronRight size={15} />
      </button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={(e) => goTo(e, i)}
            aria-label={`Go to image ${i + 1}`}
            className="p-0.5 transition-transform hover:scale-110"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                i === index
                  ? "w-2 h-2 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.7)]"
                  : "w-1.5 h-1.5 bg-white/35 hover:bg-white/55"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

const ProjectCard = ({ project, index, onSelect }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [focused, setFocused] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - left, y: e.clientY - top });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setFocused(true)}
        onMouseLeave={() => setFocused(false)}
        className="group relative h-full min-h-[500px] flex flex-col rounded-2xl border border-white/[0.08] bg-slate-950/55 backdrop-blur-xl overflow-hidden transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-cyan-500/20 hover:shadow-[0_24px_64px_-20px_rgba(6,182,212,0.2)]"
        style={{ boxShadow: focused ? `0 0 48px -14px ${project.glowColor}` : undefined }}
      >
        {focused && (
          <div
            className="pointer-events-none absolute inset-0 z-[5]"
            style={{
              background: `radial-gradient(260px circle at ${coords.x}px ${coords.y}px, ${project.glowColor}, transparent 72%)`,
            }}
          />
        )}

        <div className="h-[48%] shrink-0">
          <ImageCarousel
            images={project.cardImages}
            accentColor={project.accentColor}
            categoryLabel={project.categoryLabel}
          />
        </div>

        <div className="relative z-10 flex flex-col flex-1 p-5 min-h-0">
          <h3 className="text-white text-base font-bold font-display mb-2 group-hover:text-cyan-300 transition-colors">
            {project.title}
          </h3>

          <p className="text-slate-400 text-xs leading-[1.65] mb-3 line-clamp-3">
            {project.desc}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-[8px] font-mono text-slate-400 px-2 py-1 rounded-md border border-white/[0.07] bg-white/[0.03] transition-colors group-hover:border-cyan-500/15"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-white/[0.05] mt-auto">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex-1 text-center text-[10px] font-mono font-semibold py-2 rounded-xl border border-cyan-500/20 bg-cyan-500/[0.06] text-cyan-300 hover:bg-cyan-500/15 hover:text-white transition-all"
              >
                Live Demo
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2 rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all"
                aria-label="GitHub"
              >
                <FaGithub size={14} />
              </a>
            )}
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="flex items-center gap-1 text-[10px] font-mono font-semibold text-slate-400 hover:text-cyan-400 transition-colors px-2 py-2"
            >
              View More
              <ArrowUpRight size={12} />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
