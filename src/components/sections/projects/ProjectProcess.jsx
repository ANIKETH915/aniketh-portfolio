import { useState } from "react";
import {
  SiSpringboot, SiSpringsecurity, SiPostgresql, SiHibernate, SiHtml5, SiDocker,
  SiMysql, SiFlyway, SiReact, SiApachemaven, SiNodedotjs, SiFirebase, SiRazorpay,
  SiTailwindcss, SiPython, SiMongodb, SiPytorch, SiFlask, SiReactrouter, SiVaadin,
  SiFastapi, SiSpring,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import {
  ArrowRight, Maximize2, Calculator, ChartColumn, Database, FileSpreadsheet, FileText, Fingerprint,
  Layers, Network, Route, ScanText, Search, ShieldCheck, Waypoints,
} from "lucide-react";

const tools = {
  "Java and Spring Boot": [SiSpringboot, "Backend", "#387b18"],
  "Spring Boot": [SiSpringboot, "Backend", "#387b18"],
  "Spring Security and JWT": [SiSpringsecurity, "Access control", "#387b18"],
  BCrypt: [Fingerprint, "Password hashing"],
  PostgreSQL: [SiPostgresql, "Database", "#31648f"],
  "Spring Data JPA and Hibernate": [SiHibernate, "Data access", "#866923"],
  "HTML, CSS and JavaScript": [SiHtml5, "Web interface", "#bf431c"],
  "Docker and Maven": [SiDocker, "Build & deployment", "#096bbc"],
  BigDecimal: [Calculator, "Currency arithmetic"],
  "PostgreSQL and Flyway": [SiPostgresql, "Database", "#31648f"],
  WebSocket: [Network, "Live prices"],
  "React and Tailwind CSS": [SiReact, "Web interface", "#047999"],
  "Java Swing": [FaJava, "Desktop", "#b43e20"],
  "Spring JDBC": [SiSpring, "SQL queries", "#387b18"],
  Flyway: [SiFlyway, "Migrations", "#bf212c"],
  React: [SiReact, "Web interface", "#047999"],
  "Java Swing and FlatLaf": [FaJava, "Desktop", "#b43e20"],
  "Java Swing and Java2D": [FaJava, "Game rendering", "#b43e20"],
  "MySQL and Flyway": [SiMysql, "Database", "#125c80"],
  "Spring Data JPA and JDBC": [Database, "Data access"],
  Maven: [SiApachemaven, "Build & testing", "#ac2246"],
  "Node.js and Express": [SiNodedotjs, "API", "#35712c"],
  "Firebase Firestore": [SiFirebase, "Live data", "#bf5711"],
  Razorpay: [SiRazorpay, "Payments", "#2455b4"],
  "Tailwind CSS": [SiTailwindcss, "Styling", "#047999"],
  "Recharts and jsPDF": [ChartColumn, "Reports"],
  "Python, Scikit-learn and XGBoost": [SiPython, "Model training", "#315b8a"],
  SMOTE: [Waypoints, "Class balancing"],
  MongoDB: [SiMongodb, "Database", "#277140"],
  "React and Recharts": [SiReact, "Dashboards", "#047999"],
  PDFKit: [FileText, "Reports"],
  PyTorch: [SiPytorch, "Model runtime", "#be4023"],
  Flask: [SiFlask, "API"],
  ReportLab: [FileText, "Reports"],
  "React Router": [SiReactrouter, "Navigation", "#ae3438"],
  Vaadin: [SiVaadin, "Web interface", "#006eaa"],
  "Apache POI": [FileSpreadsheet, "Spreadsheets"],
  Docker: [SiDocker, "Deployment", "#096bbc"],
  "Python and FastAPI": [SiFastapi, "API"],
  "Tesseract OCR": [ScanText, "Text extraction"],
  "Sentence Transformers": [Waypoints, "Embeddings"],
  ChromaDB: [Database, "Vector search"],
  "Answers from the text itself": [Search, "Source retrieval"],
};

function Walkthrough({ detail, gallery, onShot }) {
  const [phase, setPhase] = useState(0);
  const [image, caption] = detail.tour[phase];
  const screen = gallery[image];
  const start = detail.flow.slice(0, phase).reduce((count, group) => count + group.steps.length, 1);

  return (
    <section className="study-part" id="case-workflow" tabIndex={-1}>
      <h3><Route aria-hidden="true" />How it works</h3>
      <div className="study-flow">
        <div className="tour-switch" role="group" aria-label="Choose a workflow stage">
          {detail.flow.map(({ title }, i) => (
            <button key={title} type="button" aria-pressed={phase === i} onClick={() => setPhase(i)}>
              <span>0{i + 1}</span>{title}
            </button>
          ))}
        </div>
        <div className="tour-content" key={phase} aria-live="polite">
          <ol start={start}>
            {detail.flow[phase].steps.map(([label, description], i) => (
              <li key={label}>
                <span aria-hidden="true">{String(start + i).padStart(2, "0")}</span>
                <strong>{label}</strong>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <figure>
            <button type="button" onClick={() => onShot(image)} aria-label={"Enlarge " + screen.caption}>
              <img src={screen.src} alt="" loading="lazy" />
              <Maximize2 aria-hidden="true" />
            </button>
            <figcaption><strong>{screen.caption}</strong>{caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default function ProjectProcess({ detail, gallery, onShot }) {
  return (
    <>
      <Walkthrough detail={detail} gallery={gallery} onShot={onShot} />
      <section className="study-part" id="case-stack" tabIndex={-1}>
        <h3><Layers aria-hidden="true" />What I used</h3>
        <div className="case-architecture">
          <ol>
            {detail.architecture.nodes.map((node, i) => (
              <li key={node}>{i > 0 && <ArrowRight aria-hidden="true" />}{node}</li>
            ))}
          </ol>
          <p>{detail.architecture.caption}</p>
        </div>
        <dl className="study-stack">
          {detail.stack.map(([name, why]) => {
            const [Icon, role, color] = tools[name] ?? [ShieldCheck, "Implementation"];
            return (
              <div key={name}>
                <dt>
                  <span className="tool-icon"><Icon style={{ color }} aria-hidden="true" /></span>
                  {name}
                  <span className="tool-role">{role}</span>
                </dt>
                <dd>{why}</dd>
              </div>
            );
          })}
        </dl>
      </section>
    </>
  );
}
