import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import {
  getFeaturedProject,
  getSecondaryProjects,
} from "../data/projects";
import FloatingParticles from "./projects/FloatingParticles";
import ProjectShowcaseHero from "./projects/ProjectShowcaseHero";
import ProjectStatsBar from "./projects/ProjectStatsBar";
import ProjectShowcaseBlock from "./projects/ProjectShowcaseBlock";
import ProjectCaseStudyModal from "./projects/ProjectCaseStudyModal";

const ProjectsPortal = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const featuredProject = getFeaturedProject();
  const secondaryProjects = getSecondaryProjects();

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
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-blue-500/[0.04] blur-[120px] rounded-full -z-10 animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-grid-cyber opacity-30 -z-10 pointer-events-none" />

      <ProjectShowcaseHero />
      <ProjectStatsBar />

      {featuredProject && (
        <ProjectShowcaseBlock
          project={featuredProject}
          variant="hero"
          onCaseStudy={setSelectedProject}
        />
      )}

      <div className="space-y-12 md:space-y-16 lg:space-y-20">
        {secondaryProjects.map((project, index) => (
          <ProjectShowcaseBlock
            key={project.id}
            project={project}
            variant="secondary"
            reverse={index % 2 === 1}
            onCaseStudy={setSelectedProject}
          />
        ))}
      </div>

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
