import { useEffect, useState } from "react";
import { ArrowUp, Pause, Play, RotateCcw, TrainFront } from "lucide-react";
import { Flight } from "@/components/background/PaperPlane";
import { SITE_PROFILE } from "@/data/siteProfile";
import { goTo, REPLAY_EVENT } from "@/lib/navigate";
import { useInView } from "@/hooks/useInView";
import Skyline from "./Skyline";
import "./footer.css";

const NAV = [
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["certificates", "Certificates"],
  ["github", "GitHub"],
  ["resume", "Resume"],
  ["contact", "Contact"],
];

const Footer = () => {
  const root = useInView({ margin: "0px 0px -25% 0px" });
  const [canReplay, setCanReplay] = useState(false);
  const [still, setStill] = useState(false);

  /* Movement that runs on its own can always be stopped. */
  useEffect(() => {
    document.documentElement.classList.toggle("still", still);
  }, [still]);

  /* The opening is motion only, so the control disappears for reduced-motion visitors. */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCanReplay(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <footer ref={root} className="foot" data-mood="ink">
      <div className="foot-finale">
        <div className="foot-message">
          <span><TrainFront aria-hidden="true" />Last stop <i /> Dombivli</span>
          <p>That’s everything. <em>Thanks for coming this far.</em></p>
        </div>
        <div className="foot-flight" aria-hidden="true">
          <svg viewBox="0 0 480 160" fill="none">
            <path pathLength="1" d="M2 154C99 151 231 45 174 42S163 213 477 4" />
          </svg>
          <Flight />
        </div>
        <Skyline id="foot" className="foot-city" />
      </div>
      <div className="foot-in">
        <p className="foot-who">
          <strong>{SITE_PROFILE.fullName}</strong>
          {SITE_PROFILE.roleTitle}
        </p>
        <nav aria-label="Footer">
          {NAV.map(([id, name]) => (
            <button key={id} type="button" onClick={() => goTo(id)}>
              {name}
            </button>
          ))}
        </nav>
        <div className="foot-end">
          {canReplay && (
            <>
              <button type="button" onClick={() => setStill(!still)}>
                {still ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
                {still ? "Play motion" : "Pause motion"}
              </button>
              <button type="button" onClick={() => window.dispatchEvent(new Event(REPLAY_EVENT))}>
                <RotateCcw size={16} aria-hidden="true" />
                Replay intro
              </button>
            </>
          )}
          <button type="button" onClick={() => goTo("home")}>
            <ArrowUp size={16} aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
