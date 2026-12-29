import { GraduationCap, MapPin, Send } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { useInView } from "@/hooks/useInView";
import station from "@/assets/images/dombivli-journal.webp";
import Marksheet from "./Marksheet";
import "./about.css";

function Postcard() {
  return (
    <div className="bio-postcard" aria-hidden="true">
      <img src={station} alt="" width="1200" height="997" decoding="async" loading="lazy" />
    </div>
  );
}

function Greeting() {
  return (
    <h3 aria-label="Hi, I'm Aniketh.">
      Hi, I'm
      <svg aria-hidden="true" viewBox="0 0 267 96" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <g strokeWidth="5">
          <path d="M4 80Q36 32 60 11Q64 9 61 18L45 77M8 59Q31 53 70 51" />
          <path d="M62 71L75 44L66 65Q98 27 91 48C79 78 96 65 110 43C91 84 111 65 123 49L144 8L115 69Q150 27 143 45Q140 53 125 56Q139 77 153 55C185 34 162 30 154 47S160 78 190 39L204 13C178 60 168 93 216 34L233 6L201 68Q239 23 231 47C220 78 238 61 249 52M174 35L222 28" />
          <path d="M113 33l3 -5M255 60l1 -2" strokeWidth="6" />
        </g>
        <path d="M72 87Q164 70 241 78L214 84" strokeWidth="2.3" />
      </svg>
    </h3>
  );
}

function Education() {
  return (
    <div className="bio-study">
      <div className="bio-stub"><GraduationCap aria-hidden="true" size={46} strokeWidth={1.5} /></div>
      <div className="bio-degree">
        <h3>B.E. in Artificial Intelligence and Data Science</h3>
        <p>Konkan Gyanpeeth College of Engineering</p>
        <div className="bio-record">
          <span>2023–2027</span>
          <span>CGPA <strong>7.70</strong> / 10</span>
        </div>
        <Marksheet />
      </div>
    </div>
  );
}

export default function AboutSection() {
  const root = useInView();
  return (
    <section ref={root} className="sec bio" aria-labelledby="about-title">
      <SectionHead id="about-title" title="About me" />
      <div className="bio-layout rise">
        <Postcard />
        <div className="bio-story">
          <div className="bio-flight" aria-hidden="true">
            <svg viewBox="0 0 120 64" fill="none">
              <path d="M0 59C57 58 30 12 65 29S97 43 109 9" stroke="currentColor" strokeWidth="1.8" strokeDasharray="5 5" />
            </svg>
            <Send strokeWidth={1.6} />
          </div>
          <Greeting />
          <p className="bio-home"><MapPin size={17} aria-hidden="true" /> Dombivli, Maharashtra</p>
          <p>I'm doing my engineering in AI and Data Science. Along the way I got into Java, and that's what I want to work in.</p>
          <p>I like the backend side the most: databases, logic and finding out why something isn't working. I don't like leaving a bug until I understand it.</p>
          <p>I'm still learning, and I'd like to start my career with people I can learn from.</p>
          <p>I also love music and gaming.</p>
        </div>
        <Education />
      </div>
    </section>
  );
}
