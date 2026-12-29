import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, Check, BookOpen, ListChecks, Wrench, Images } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import { PROJECTS } from "@/data/projectsData";
import { DETAILS } from "@/data/projectDetails";
import ProjectProcess from "./ProjectProcess";
import ProjectStory from "./ProjectStory";
import { getProjectGallery } from "@/data/projectGalleries";
import { AverageRule, LastRoomRule, RoundRule, TransferRule } from "./Rules";
import "./case-study.css";

/** One rule from the project that a screenshot can't show. */
const TRY = {
  virtual_bank: { hook: "Try sending the same ₹500 twice.", Rule: TransferRule },
  tradeflow: { hook: "Buy at a few prices and watch your average move.", Rule: AverageRule },
  grand_azure: { hook: "Book the last room from two screens at once.", Rule: LastRoomRule },
  game_forge: { hook: "Change how long the round lasted.", Rule: RoundRule },
};

const chapters = [
  ["overview", "Overview"], ["workflow", "Walkthrough", "Steps"], ["stack", "Technology", "Stack"],
  ["decisions", "Engineering", "Build"], ["gallery", "Screens"],
];

function Chapters({ container }) {
  const [active, setActive] = useState("overview");
  useEffect(() => {
    const page = container.current;
    const sections = chapters.map(([key]) => page.querySelector("#case-" + key));
    const update = () => {
      const bottom = page.scrollTop + page.clientHeight >= page.scrollHeight - 2;
      const marker = page.scrollTop + page.querySelector(".study-bar").offsetHeight + 44;
      const index = bottom ? sections.length - 1 : sections.findLastIndex(el => el.offsetTop <= marker);
      setActive(chapters[Math.max(0, index)][0]);
    };
    page.addEventListener("scroll", update, { passive: true });
    return () => page.removeEventListener("scroll", update);
  }, [container]);

  const jump = key => {
    const page = container.current;
    const section = page.querySelector("#case-" + key);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.focus({ preventScroll: true });
    page.scrollTo({ top: section.offsetTop - page.querySelector(".study-bar").offsetHeight, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <nav className="case-chapters" aria-label="Project sections">
      {chapters.map(([key, label, compact]) => (
        <button type="button" key={key} aria-current={active === key ? "location" : undefined} onClick={() => jump(key)}>
          {compact ? <><span>{label}</span><span>{compact}</span></> : label}
        </button>
      ))}
    </nav>
  );
}

const Study = ({ project, onOpen }) => {
  const gallery = getProjectGallery(project.id);
  const detail = DETAILS[project.id];
  const { hook, Rule } = TRY[project.id] ?? {};
  const [shot, setShot] = useState(null);
  const closeShot = useCallback(() => setShot(null), []);
  const next = PROJECTS[(PROJECTS.findIndex((p) => p.id === project.id) + 1) % PROJECTS.length];

  return (
    <>
      <div id="case-overview" tabIndex={-1}><ProjectStory project={project} gallery={gallery} onShot={setShot} /></div>
      <div className="study-body">
        <div className="study-two">
          <section>
            <h3><BookOpen />{project.start ? "How it started" : "The idea"}</h3>
            <p className="study-story">{project.start ?? project.problem}</p>
          </section>
          <section>
            <h3><ListChecks />What it does</h3>
            <ul className="study-list">
              {project.features.map((f) => (
                <li key={f}><Check aria-hidden="true" />{f}</li>
              ))}
            </ul>
          </section>
        </div>

        <ProjectProcess detail={detail} gallery={gallery} onShot={setShot} />

        <div id="case-decisions" tabIndex={-1} className={`study-two ${Rule ? "" : "is-one"}`}>
          <section>
            <h3><Wrench />{project.challenges ? "Problems I ran into" : "About the work"}</h3>
            <dl className="study-hard">
              {(project.challenges ?? project.engineering).map(([topic, context, approach]) => (
                <div key={topic}>
                  <dt>{topic}</dt>
                  <dd>{context}</dd>
                  {approach && <dd className="study-approach"><ArrowRight aria-hidden="true" />{approach}</dd>}
                </div>
              ))}
            </dl>
          </section>
          {Rule && (
            <section className="study-try">
              <h3>{hook}</h3>
              <Rule />
            </section>
          )}
        </div>

        <section className="study-part" id="case-gallery" tabIndex={-1}>
            <h3><Images />Screen gallery <small className="screen-count">{gallery.length}</small></h3>
            <ul className="study-shots">
              {gallery.map((g, i) => (
                <li key={g.src}>
                  <button type="button" onClick={() => setShot(i)} aria-label={`Enlarge screenshot: ${g.caption}`}>
                    <img src={g.src} alt={`${project.title}: ${g.caption}`} loading="lazy" decoding="async" />
                  </button>
                  <p>{g.caption}</p>
                </li>
              ))}
            </ul>
        </section>

        <button type="button" className="study-next" onClick={() => onOpen(next.id)}>
          <span>
            Next project
            <strong>{next.title}</strong>
          </span>
          <ArrowRight size={22} aria-hidden="true" />
        </button>
      </div>
      <ImageLightbox
        images={gallery.map((g) => g.src)}
        captions={gallery.map((g) => g.caption)}
        initialIndex={shot ?? 0}
        isOpen={shot !== null}
        onClose={closeShot}
        title={project.title}
      />
    </>
  );
};

const ProjectCaseStudy = ({ project, onClose, onOpen }) => {
  const ref = useRef(null);
  const [nested, setNested] = useState(false);

  /* While the image viewer is open it owns Escape and Tab. */
  useEffect(() => {
    const sync = () => setNested(document.documentElement.classList.contains("lightbox-open"));
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  useDialogA11y({ isOpen: true, onClose, dialogRef: ref, suspended: nested });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("case-study-open");
    return () => root.classList.remove("case-study-open");
  }, []);

  /* Moving to the next project starts at the top and keeps focus inside the dialog. */
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    ref.current?.scrollTo({ top: 0, behavior: "instant" });
    ref.current?.querySelector(".study-close")?.focus({ preventScroll: true });
  }, [project.id]);

  return createPortal(
    <div ref={ref} className="study" role="dialog" aria-modal="true" aria-labelledby="study-title" tabIndex={-1}>
      <div className="study-bar">
        <button type="button" className="study-close" onClick={onClose}>
          <ArrowLeft aria-hidden="true" />
          Back to projects
        </button>
        <Chapters key={project.id} container={ref} />
        {project.repo ? (
          <a href={project.repo} target="_blank" rel="noopener noreferrer"><FaGithub /> GitHub</a>
        ) : <strong>{project.subtitle}</strong>}
      </div>
      <Study key={project.id} project={project} onOpen={onOpen} />
    </div>,
    document.body
  );
};

export default ProjectCaseStudy;
