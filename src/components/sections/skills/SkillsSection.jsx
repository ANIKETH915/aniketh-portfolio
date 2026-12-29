import { useState } from "react";
import { Send } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { GROUPS, PRACTICE } from "@/data/skillsData";
import { useInView } from "@/hooks/useInView";
import { SKILL_ICONS } from "./skillIcons";
import "./skills.css";

const labels = {
  "Object-Oriented Programming": "OOP",
  "Collections Framework": "Collections",
  "Transaction Management": "Transactions",
  "Artificial Intelligence": "AI",
  "Machine Learning": "ML",
  "Natural Language Processing": "NLP",
};
const tabs = ["#a6eab1", "#78ddc7", "#91dbf0", "#d4bbf8", "#ffc07b", "#ffdf83", "#f7b9c2"];

function Trail() {
  return (
    <div className="book-trail" aria-hidden="true">
      <svg viewBox="0 0 120 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 5">
        <path d="M2 15C34 0 61 63 72 30S19 36 61 42Q89 46 116 7" />
      </svg>
      <Send strokeWidth={1.55} />
    </div>
  );
}

function Page({ index, active, select }) {
  const [title, items] = GROUPS[index];
  const current = items.includes(active);
  return (
    <div className="book-page" data-current={current} role="group" aria-label={title}>
      <div className="book-heading">
        <h3>{title}</h3>
        <Trail />
      </div>
      <div className="book-stickers">
        {items.map(item => {
          const [Icon, color] = SKILL_ICONS[item];
          return (
            <button type="button" key={item} aria-label={item} aria-pressed={active === item}
              onClick={() => select(item)}>
              <span className="book-logo">
                <Icon color={color} style={item === "Java" ? { fill: "url(#java-ink)" } : undefined}
                  size={52} aria-hidden="true" />
              </span>
              <span>{labels[item] ?? item}</span>
            </button>
          );
        })}
      </div>
      {current && (
        <div className="book-note" key={active}>
          <svg viewBox="0 0 58 58" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M14 3Q-2 41 48 39M36 29L50 39 35 51" />
          </svg>
          <div><strong>{active}</strong><p>{PRACTICE[active]}</p></div>
        </div>
      )}
    </div>
  );
}

export default function SkillsSection() {
  const root = useInView();
  const [active, setActive] = useState(GROUPS[0][1][0]);
  const [turn, setTurn] = useState(null);
  const current = GROUPS.findIndex(([, items]) => items.includes(active));
  const spread = current - current % 2;

  function open(index) {
    if (index === current) return;
    setTurn({ index, forward: index > current, spreadChanged: Math.floor(index / 2) !== spread / 2 });
    setActive(GROUPS[index][1][0]);
  }

  return (
    <section ref={root} className="sec" aria-labelledby="skills-title">
      <SectionHead id="skills-title" title="Technical skills">Pick one to see how I use it.</SectionHead>
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="java-ink" x1="0" y1="0" x2="0" y2="1">
            <stop offset="46%" stopColor="#ed4c28" />
            <stop offset="47%" stopColor="#006aa4" />
          </linearGradient>
        </defs>
      </svg>
      <div className="skill-book rise">
        <div className="book-tabs" role="group" aria-label="Skill categories">
          {GROUPS.map(([name], index) => (
            <button key={name} type="button" aria-pressed={current === index}
              style={{ "--tab": tabs[index] }} onClick={() => open(index)}>
              {name}
            </button>
          ))}
        </div>
        <div className="book-cover">
          <Page index={spread} active={active} select={setActive} />
          {spread + 1 < GROUPS.length
            ? <Page index={spread + 1} active={active} select={setActive} />
            : <div className="book-page book-glossary">
                <div className="book-heading"><h3>My notes</h3><Trail /></div>
                {GROUPS[spread][1].map(item => <p key={item}><strong>{labels[item]}</strong> {item}</p>)}
              </div>}
          {turn && <div key={turn.index} aria-hidden="true" className="book-turn"
            data-forward={turn.forward} data-spread={turn.spreadChanged} onAnimationEnd={() => setTurn(null)} />}
          <div className="book-rings" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => <i key={i} />)}
          </div>
        </div>
        <span className="book-live" role="status">{active}. {PRACTICE[active]}</span>
      </div>
    </section>
  );
}
