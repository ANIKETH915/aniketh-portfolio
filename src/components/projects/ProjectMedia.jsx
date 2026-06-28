import { useRef, useState } from "react";
import { motion } from "framer-motion";
import ProjectPreview from "./ProjectPreview";

const ProjectMedia = ({ project, featured = false, className = "" }) => {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 8, y: y * -8 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: tilt.y, rotateY: tilt.x, transformPerspective: 1200 }}
      className={`relative group/media ${className}`}
    >
      <div
        className="absolute -inset-4 rounded-3xl opacity-60 blur-2xl pointer-events-none transition-opacity duration-700 group-hover/media:opacity-100"
        style={{ background: `radial-gradient(circle, ${project.glowColor}, transparent 70%)` }}
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-slate-950/80 shadow-2xl transition-transform duration-700 group-hover/media:scale-[1.02]">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.fullTitle || project.title} preview`}
            className={`w-full object-cover ${featured ? "min-h-[280px] lg:min-h-[420px]" : "min-h-[220px] lg:min-h-[320px]"}`}
            draggable={false}
          />
        ) : (
          <ProjectPreview
            variant={project.preview}
            featured={featured}
            className={`rounded-none border-0 ${featured ? "min-h-[280px] lg:min-h-[420px]" : "min-h-[220px] lg:min-h-[320px]"}`}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.06] rounded-2xl pointer-events-none" />
      </div>
    </motion.div>
  );
};

export default ProjectMedia;
