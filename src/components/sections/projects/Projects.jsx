import { useState, useEffect, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "@/data/projectsData";
import ProjectCard from "./ProjectCard";

const ProjectCaseStudy = lazy(() => import("./ProjectCaseStudy"));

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
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="mb-8 sm:mb-10 text-left"
      >
        <span className="section-eyebrow">03 // Flagship Work</span>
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
        {selected && (
          <Suspense fallback={null}>
            <ProjectCaseStudy project={selected} onClose={() => setSelected(null)} />
          </Suspense>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
