import { useCallback, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, GraduationCap, Users } from "lucide-react";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import SectionHead from "@/components/ui/SectionHead";
import { CERTIFICATES } from "@/data/certificates";
import { useInView } from "@/hooks/useInView";
import { useScrollLock } from "@/hooks/useScrollLock";
import "./certificates.css";

const groups = [
  { name: "Courses & internships", Icon: GraduationCap, items: CERTIFICATES.filter(c => /Certification|Internship/.test(c.kind)) },
  { name: "Events & workshops", Icon: Users, items: CERTIFICATES.filter(c => !/Certification|Internship/.test(c.kind)) },
];

const captions = {
  mern: "MERN Stack", ml: "Machine Learning & NLP", intern: "Sapphire Internship", codealpha: "CodeAlpha Internship",
  ai: "Generative AI", flutter: "FlutterFlow", "ai-workshop": "AI for Students",
};

function Caption({ item, side }) {
  return (
    <span className={"cert-label " + side} aria-hidden="true">
      <span>{captions[item.id] ?? item.title}</span>
      <svg viewBox="0 0 62 54" stroke="currentColor" strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 4Q9 39 55 43M42 31L56 43 39 50" />
      </svg>
    </span>
  );
}

const CertificatesSection = () => {
  const root = useInView();
  const [group, setGroup] = useState(0);
  const [index, select] = useState(0);
  const [open, setOpen] = useState(false);
  const { items } = groups[group];
  const current = items[index];
  const touch = useRef(null);
  const move = offset => select(i => (i + offset + items.length) % items.length);
  function swipe(e) {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  }
  const close = useCallback(() => setOpen(false), []);
  useScrollLock(open);

  return (
    <section ref={root} className="sec" aria-labelledby="certificates-title">
      <SectionHead id="certificates-title" title="Certificates" />
      <div className="certs rise" onKeyDown={e => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}>
        <div className="cert-groups" role="group" aria-label="Certificate category">
          {groups.map(({ name, Icon }, i) => (
            <button key={name} type="button" aria-pressed={group === i}
              onClick={() => { if (group !== i) { setGroup(i); select(0); } }}>
              <Icon size={19} aria-hidden="true" />{name}
            </button>
          ))}
        </div>
        <div className="cert-stage" onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
          onTouchEnd={swipe} onTouchCancel={() => { touch.current = null; }}>
          {["main", "left", "right"].map((side, offset) => {
            const i = (index + offset) % items.length;
            const item = items[i];
            return (
              <button key={side} type="button" className={"cert-sheet " + side}
                onClick={() => offset === 0 ? setOpen(true) : select(i)}
                aria-haspopup={offset === 0 ? "dialog" : undefined}
                aria-label={(offset === 0 ? "Enlarge " : "Preview ") + item.title}>
                <span className="cert-mount" key={item.id}>
                  <img src={item.thumb ?? item.image} alt="" decoding="async" draggable="false" />
                  <i className={offset === 0 ? "cert-pin" : "cert-clip"} aria-hidden="true" />
                </span>
                <Caption item={item} side={side} />
              </button>
            );
          })}
          <button type="button" className="cert-info" aria-haspopup="dialog" onClick={() => setOpen(true)}
            aria-label={"View certificate: " + current.title}>
            <i className="cert-pin" aria-hidden="true" />
            <span className="cert-count">0{index + 1} / 0{items.length}<ExternalLink size={18} aria-hidden="true" /></span>
            <span aria-live="polite" aria-atomic="true" className="cert-copy">
              <strong>{current.title}</strong>
              <span>{current.issuer}</span>
              <span>{current.date}</span>
              <small>{current.kind}</small>
            </span>
          </button>
        </div>
        <div className="cert-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous certificate"><ArrowLeft /></button>
          {items.map((c, i) => (
            <button type="button" key={c.id} onClick={() => select(i)} aria-pressed={i === index}
              title={c.title} aria-label={c.title} />
          ))}
          <button type="button" onClick={() => move(1)} aria-label="Next certificate"><ArrowRight /></button>
        </div>
      </div>
      <ImageLightbox
        images={items.map(c => c.image)}
        captions={items.map(c => c.title + ". " + c.kind + ", " + c.issuer + ", " + c.date)}
        initialIndex={index}
        onIndex={select}
        isOpen={open}
        onClose={close}
        title="Certificates"
      />
    </section>
  );
};

export default CertificatesSection;
