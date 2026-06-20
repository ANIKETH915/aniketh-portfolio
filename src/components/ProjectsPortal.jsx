import { useState, useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PROJECTS,
  getFeaturedProject,
  FEATURED_PROJECT_ID,
} from "../data/projects";
import FloatingParticles from "./projects/FloatingParticles";
import ProjectShowcaseHero from "./projects/ProjectShowcaseHero";
import ProjectStatsBar from "./projects/ProjectStatsBar";
import ProjectFilters from "./projects/ProjectFilters";
import FeaturedProjectCard from "./projects/FeaturedProjectCard";
import ProjectCard from "./projects/ProjectCard";
import ProjectCaseStudyModal from "./projects/ProjectCaseStudyModal";

const ProjectsPortal = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const featuredProject = getFeaturedProject();

  const filteredGridProjects = useMemo(() => {
    return PROJECTS.filter((proj) => {
      if (proj.id === FEATURED_PROJECT_ID) return false;
      if (activeFilter === "all") return true;
      return proj.category === activeFilter;
    });
  }, [activeFilter]);

  const showFeatured =
    activeFilter === "all" || featuredProject?.category === activeFilter;

  useEffect(() => {
    if (selectedProject) {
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
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="scroll-mt-28 py-24 px-6 max-w-7xl mx-auto relative select-none overflow-hidden"
    >
      <FloatingParticles />

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/[0.04] blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/[0.05] blur-[130px] rounded-full -z-10 animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-grid-cyber opacity-30 -z-10 pointer-events-none" />

      <ProjectShowcaseHero />
      <ProjectStatsBar />
      <ProjectFilters activeFilter={activeFilter} onFilterChange={setActiveFilter} />

      <AnimatePresence mode="wait">
        {showFeatured && featuredProject && (
          <motion.div
            key="featured"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
          >
            <FeaturedProjectCard
              project={featuredProject}
              onCaseStudy={setSelectedProject}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid section label */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex items-center gap-4 mb-8"
      >
        <h3 className="text-white text-lg font-bold font-display uppercase tracking-wider">
          All Projects
        </h3>
        <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
        <span className="text-[10px] font-mono text-slate-500">
          {filteredGridProjects.length} shown
        </span>
      </motion.div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredGridProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onCaseStudy={setSelectedProject}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredGridProjects.length === 0 && !showFeatured && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16 text-slate-500 font-mono text-sm"
        >
          No projects match this filter.
        </motion.div>
      )}

      <AnimatePresence>
        {selectedProject && (
          <ProjectCaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsPortal;
