import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, List } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { PROJECTS } from "@/data/projectsData";
import { useInView } from "@/hooks/useInView";
import { useScrollLock } from "@/hooks/useScrollLock";
import Cover from "./Cover";
import "./projects.css";

const ProjectCaseStudy = lazy(() => import("./ProjectCaseStudy"));

// Fan the four featured projects around the opening slide.
const order = ["game_forge", "grand_azure", "ocuvision", "digidine", "grade_tracker",
  "agrove", "academic_ai", "car_insurance", "virtual_bank", "tradeflow"];
const deck = PROJECTS.slice().sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
const wrap = n => (n + deck.length) % deck.length;

function ProjectDeck({ onOpen }) {
  const [index, setIndex] = useState(0);
  const current = deck[index];
  const start = useRef(null);
  const swiped = useRef(false);
  const show = (next) => setIndex(wrap(next));

  return (
      <div className="project-deck" role="region" aria-roledescription="carousel" aria-label="Projects"
        onKeyDown={e => {
          if (e.target.tagName === "SELECT" || e.altKey || e.ctrlKey || e.metaKey) return;
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            show(index + (e.key === "ArrowLeft" ? -1 : 1));
          }
        }}>
        <label className="deck-index">
          <List size={18} aria-hidden="true" /> All projects ({deck.length})
          <select aria-label="Jump to project" value={index} onChange={e => show(Number(e.target.value))}>
            {deck.map((p, i) => <option key={p.id} value={i}>{p.title}</option>)}
          </select>
        </label>
        <div className="deck-fan"
          onPointerDown={e => {
            if (!e.isPrimary) return;
            start.current = { x: e.clientX, y: e.clientY };
            swiped.current = false;
          }}
          onPointerCancel={() => { start.current = null; }}
          onPointerUp={e => {
            if (!e.isPrimary || !start.current) return;
            const dx = e.clientX - start.current.x;
            const dy = e.clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > Math.max(32, Math.abs(dy))) {
              swiped.current = true;
              show(index - Math.sign(dx));
            }
          }}>
          {[-2, -1, 0, 1, 2].map(offset => {
            const i = wrap(index + offset);
            const p = deck[i];
            return (
              <button type="button" key={p.id} className="deck-cover" data-slot={offset}
                tabIndex={-1} aria-label={(offset ? "Show " : "Explore ") + p.title}
                onClick={e => {
                  if (swiped.current && e.detail) return;
                  if (offset) show(i);
                  else onOpen(p.id);
                }}>
                <Cover id={p.id} />
              </button>
            );
          })}
        </div>
        <div className="deck-controls">
          <button type="button" className="deck-step" aria-label="Previous project" onClick={() => show(index - 1)}><ChevronLeft /></button>
          <div className="deck-caption" aria-live="polite" aria-atomic="true">
            <h3>{current.title}</h3>
            <span>{current.subtitle}</span>
          </div>
          <button type="button" className="deck-step" aria-label="Next project" onClick={() => show(index + 1)}><ChevronRight /></button>
          <button type="button" className="deck-explore" onClick={() => onOpen(current.id)} aria-haspopup="dialog">
            Explore<span className="sr-only"> {current.title}</span> <ArrowUpRight size={19} aria-hidden="true" />
          </button>
        </div>
        <div className="deck-info" aria-live="polite">
          <p>{current.summary}</p>
          <p className="deck-tech"><strong>Built with</strong> {current.tech.slice(0, 5).join(", ")}</p>
        </div>
      </div>
  );
}

const Projects = () => {
  const root = useInView({ margin: "-6% 0px" });
  const [openId, setOpenId] = useState(null);
  const selected = PROJECTS.find((p) => p.id === openId) || null;

  /* A project opens like a page of its own, so the browser's Back button returns here. */
  const open = useCallback((id) => {
    const state = { ...window.history.state, project: id };
    if (window.history.state?.project) window.history.replaceState(state, "");
    else window.history.pushState(state, "");
    setOpenId(id);
  }, []);
  const close = useCallback(() => {
    if (window.history.state?.project) window.history.back();
    else setOpenId(null);
  }, []);

  useEffect(() => {
    const sync = () => setOpenId(window.history.state?.project ?? null);
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useScrollLock(Boolean(selected));

  return (
    <section ref={root} className="sec folio" aria-labelledby="projects-title">
      <SectionHead id="projects-title" title="Projects" />
      <ProjectDeck onOpen={open} />
      <Suspense fallback={null}>{selected && <ProjectCaseStudy project={selected} onClose={close} onOpen={open} />}</Suspense>
    </section>
  );
};

export default Projects;
