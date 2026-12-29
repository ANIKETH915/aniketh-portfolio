import { useCallback, useState } from "react";
import { ArrowUpRight, CalendarDays, MapPin, RotateCw, Sprout } from "lucide-react";
import { FaJava } from "react-icons/fa";
import { SiExpress, SiMongodb, SiMysql, SiNodedotjs, SiPostgresql, SiReact, SiSpringboot } from "react-icons/si";
import { CERTIFICATES } from "@/data/certificates";
import { PROJECTS } from "@/data/projectsData";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import SectionHead from "@/components/ui/SectionHead";
import { useInView } from "@/hooks/useInView";
import { useScrollLock } from "@/hooks/useScrollLock";
import "./experience.css";

const links = (id) => {
  const { repo, live } = PROJECTS.find(project => project.id === id);
  return { repo, live };
};
const experiences = [
  {
    company: "Sapphire Infocom",
    certificate: CERTIFICATES.find(c => c.id === "intern"),
    role: "Software Developer Intern",
    dates: "14 Aug – 13 Nov 2025",
    Logo: Sprout,
    intro: "I worked on a MERN app where farmers keep track of their crops and what they spend on them.",
    work: [
      { title: "Crop and expense screens", text: "React forms for adding and viewing farm records." },
      { title: "The API behind them", text: "Express.js routes that save the records in MongoDB." },
      { title: "Sign-in and photos", text: "Google sign-in, and photo uploads through Cloudinary." },
    ],
    tools: [[SiReact, "React", "#0084aa"], [SiNodedotjs, "Node.js", "#39712e"], [SiExpress, "Express.js", "#333f3b"], [SiMongodb, "MongoDB", "#13753b"]],
    details: [
      ["From form to database", "A farmer fills in a crop or an expense in React. Express.js receives it and MongoDB stores it, so the entry is there the next time they open the app."],
      ["Signing in", "Google sign-in uses OAuth 2.0, so the app never sees the farmer’s Google password."],
      ["Photos", "Pictures go to Cloudinary, which stores and serves the image files."],
      ["Working remotely", "I kept track of my code changes with Git."],
    ],
  },
  {
    company: "CodeAlpha",
    certificate: CERTIFICATES.find(c => c.id === "codealpha"),
    role: "Java Programming Intern",
    dates: "1 – 30 Jul 2026",
    Logo: FaJava,
    blue: true,
    intro: "I built three Java Swing desktop apps in one month, then kept working on them after it ended.",
    work: [
      { title: "Student Grade Tracker", text: "Marks, averages and class results for teachers.", ...links("grade_tracker") },
      { title: "TradeFlow", text: "Buy and sell stocks with practice money.", ...links("tradeflow") },
      { title: "Grand Azure", text: "Hotel bookings, check-in and bills for the front desk.", ...links("grand_azure") },
    ],
    tools: [[FaJava, "Java", "#b53316"], [SiMysql, "MySQL", "#275a85"], [SiSpringboot, "Spring Boot", "#477b21"], [SiPostgresql, "PostgreSQL", "#275a85"]],
    details: [
      ["Student Grade Tracker", "It began by saving marks to a CSV file. The web version runs on Spring Boot and Vaadin, and teachers can import a whole class from Excel."],
      ["TradeFlow", "The first version worked offline and kept trades in text files. On the web it has accounts, live simulated prices and limit orders. I switched the money calculations from double to BigDecimal to stop rounding errors."],
      ["Grand Azure", "It started as one desktop app with MySQL. Now the web and desktop apps share one Spring Boot server, and PostgreSQL refuses two bookings for the same room and dates."],
    ],
  },
];

function Badge({ experience, onCertificate }) {
  const [details, setDetails] = useState(false);
  const { company, role, dates, Logo, blue, intro, work, tools } = experience;
  return (
    <article className={blue ? "xp-badge xp-blue" : "xp-badge"} aria-label={company}>
      <div className="xp-strap" aria-hidden="true" />
      <div className="xp-holder">
        <div className="xp-card">
          <button className="xp-turn" type="button" onClick={() => setDetails(!details)}
            aria-expanded={details} aria-label={details ? "Back to " + company : "Show details for " + company}>
            <RotateCw size={16} aria-hidden="true" />{details ? "Back" : "Details"}
          </button>
          <div key={String(details)} className="xp-face">
            <Logo className="xp-logo" aria-hidden="true" />
            <h3>{company}</h3>
            {details ? (
              <dl>
                {experience.details.map(([title, text]) => (
                  <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
                ))}
              </dl>
            ) : (
              <>
                <p className="xp-title">{role}</p>
                <p className="xp-meta"><CalendarDays size={18} />{dates} <span><MapPin size={17} />Remote</span></p>
                <p className="xp-intro">{intro}</p>
                <h4 className="xp-sub">What I built</h4>
                <ul className="xp-work">
                  {work.map(({ title, text, repo, live }) => (
                    <li key={title}>
                      <strong>{title}</strong>
                      <span>{text}</span>
                      {repo && (
                        <span className="xp-links">
                          {live && <a href={live} target="_blank" rel="noopener noreferrer" aria-label={title + " live demo"}>Live demo <ArrowUpRight size={14} aria-hidden="true" /></a>}
                          <a href={repo} target="_blank" rel="noopener noreferrer" aria-label={title + " code"}>Code <ArrowUpRight size={14} aria-hidden="true" /></a>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                <ul className="xp-tools">
                  {tools.map(([Icon, label, color]) => (
                    <li key={label}><Icon size={22} color={color} aria-hidden="true" />{label}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <button type="button" className="xp-link" onClick={onCertificate} aria-haspopup="dialog"
            aria-label={"View " + company + " certificate"}>
            View certificate <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

const ExperienceSection = () => {
  const root = useInView();
  const [certificate, setCertificate] = useState(null);
  const close = useCallback(() => setCertificate(null), []);
  useScrollLock(Boolean(certificate));

  return (
    <section ref={root} className="sec" aria-labelledby="experience-title">
      <SectionHead id="experience-title" title="Professional experience" />
      <div className="xp rise">
        {experiences.map(item => <Badge key={item.company} experience={item} onCertificate={() => setCertificate(item.certificate)} />)}
      </div>
      <ImageLightbox images={certificate ? [certificate.image] : []}
        captions={certificate ? [certificate.kind + ", " + certificate.issuer + ", " + certificate.date] : []}
        isOpen={Boolean(certificate)} onClose={close} title="Internship certificate" />
    </section>
  );
};

export default ExperienceSection;
