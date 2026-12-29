import { Flight } from "@/components/background/PaperPlane";

const route = ["about", "skills", "projects", "experience", "certificates", "github", "resume", "contact"];

const SectionHead = ({ id, title, children }) => {
  const stop = route.indexOf(id.replace("-title", ""));
  const progress = stop / (route.length - 1);
  return (
    <header className="head rise">
      <div className="journey" style={{ "--progress": progress }} aria-hidden="true">
        <span>Stop {String(stop + 1).padStart(2, "0")} / {route.length}</span>
        <div className="journey-path">
          {route.map((name, i) => <i key={name} className={i <= stop ? "visited" : ""} />)}
          <Flight delivered={progress === 1} />
        </div>
      </div>
      <h2 id={id}>{title}</h2>
      {children && <p>{children}</p>}
    </header>
  );
};

export default SectionHead;
