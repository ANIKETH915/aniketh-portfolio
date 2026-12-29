import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SITE_PROFILE } from "@/data/siteProfile";
import { goTo } from "@/lib/navigate";
import Opening from "./opening/Opening";
import Signature from "./Signature";
import RoleScript from "./RoleScript";
import { Flight } from "@/components/background/PaperPlane";
import { useIntro } from "./opening/useIntro";
import "./hero.css";

/** Set letter by letter, so the name can unfold like the paper plane beside it. */
const Letters = ({ text, from = 0 }) => (
  <span className="hero-word">
    {[...text].map((letter, i) => <i key={i} style={{ "--n": from + i }}>{letter}</i>)}
  </span>
);

const Hero = () => {
  const ref = useRef(null);
  const { playing, skip } = useIntro(ref);
  const plane = useRef(null);

  /* The paper plane keeps its nose towards the pointer. */
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return undefined;
    const hero = ref.current;
    let frame = 0;
    let turned = 0;
    const look = (event) => {
      if (frame) return;
      const { clientX, clientY } = event;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = plane.current.getBoundingClientRect();
        const angle = Math.atan2(clientY - box.top - box.height / 2, Math.max(60, clientX - box.left));
        const next = Math.round(Math.max(-24, Math.min(20, (angle * 180) / Math.PI)) / 4) * 4;
        if (next === turned) return;
        turned = next;
        plane.current.style.rotate = `${next}deg`;
      });
    };
    hero.addEventListener("pointermove", look, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", look);
    };
  }, []);

  return (
    <section id="home" ref={ref} className="hero" data-mood="ink" aria-labelledby="hero-name">
      <div className="hero-copy">
        <h1 id="hero-name" className="hero-name" aria-label="Aniketh M. Shringeshwar">
          <span aria-hidden="true">
            <b><Letters text="Aniketh" /> <Letters text="M." from={7} /></b>
          </span>{" "}
          <span aria-hidden="true">
            <Signature className="hero-signature" />
          </span>
        </h1>
        <RoleScript />
        <p className="hero-about" data-settle>
          I’m a final-year engineering student from Dombivli. I enjoy Java, and I like knowing how things work behind the screen. Right now I’m looking for my first developer job.
        </p>
        <div className="actions hero-actions" data-settle>
          <button type="button" className="hero-main" onClick={() => goTo("projects")}>
            View projects
            <ArrowUpRight aria-hidden="true" />
          </button>
          <button type="button" className="hero-second" onClick={() => goTo("resume")}>
            View resume
          </button>
        </div>
      </div>

      <div className="hero-figure">
        <svg className="hero-trail" viewBox="0 0 400 520" aria-hidden="true" preserveAspectRatio="none">
          <path d="M-68 30C-191 73 -70 142 -62 97C-53 54 -152 122 34 163M12 249C-153 270 -99 437 65 406M373 263C482 288 456 399 386 419" />
        </svg>
        <span className="hero-plane" aria-hidden="true" ref={plane}><Flight /></span>
        <div className="hero-print">
          <img
            className="hero-photo"
            src="/aniketh_profile.webp"
            alt="Aniketh M. Shringeshwar seated at his desk with a laptop"
            width="800"
            height="1067"
            fetchPriority="high"
            draggable={false}
          />

        </div>
      </div>

      <div className="hero-links" data-settle>
        <a href={SITE_PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
          <FaGithub size={18} aria-hidden="true" />
          <span>GitHub</span>
        </a>
        <a href={SITE_PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
          <FaLinkedinIn size={18} aria-hidden="true" />
          <span>LinkedIn</span>
        </a>
        <span className="hero-location"><MapPin size={16} aria-hidden="true" /> Dombivli, India</span>
        <button type="button" onClick={() => goTo("about")}>
          <span>Follow my journey</span> <ArrowDown size={16} aria-hidden="true" />
        </button>
      </div>

      {playing && <Opening onSkip={skip} />}
    </section>
  );
};

export default Hero;
