import { useMemo, useState } from "react";
import { ArrowUpRight, ChevronRight, RotateCcw, Send, TrainFront } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import SectionHead from "@/components/ui/SectionHead";
import { FEATURED, PROJECTS } from "@/data/projectsData";
import { SITE_PROFILE } from "@/data/siteProfile";
import { useGithubStats } from "@/hooks/useGithubStats";
import { useInView } from "@/hooks/useInView";
import "./github.css";

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });
const month = new Intl.DateTimeFormat("en-GB", { month: "short" });
const at = date => new Date(date + "T12:00:00");
const plural = n => n.toLocaleString("en-IN") + (n === 1 ? " contribution" : " contributions");
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const featuredRepos = FEATURED.filter(p => p.repo).map(p => ({
  name: p.title, url: p.repo, language: p.subtitle,
}));
const titleOf = r => PROJECTS.find(p => p.repo?.toLowerCase() === r.url.toLowerCase())?.title ?? r.name;

function Flaps({ value, label, hint, unit }) {
  const text = String(value ?? "···").toUpperCase();
  return (
    <li title={hint}>
      <strong key={text} aria-label={value == null ? "Unavailable" : text} style={{ "--digits": text.length }}>
        {Array.from(text, (letter, i) => (
          <span key={i} aria-hidden="true" data-char={letter} style={{ "--delay": i * 85 + "ms" }}>{letter}</span>
        ))}
        {unit && value != null && <small>{unit}</small>}
      </strong>
      {label}
    </li>
  );
}

function showRecentWeeks(node) {
  if (!node) return;
  const observer = new ResizeObserver(() => {
    node.scrollLeft = node.scrollWidth;
  });
  observer.observe(node);
  return () => observer.disconnect();
}

function Calendar({ data }) {
  const [pick, setPick] = useState(null);
  const weeks = useMemo(() => {
    const list = data.heatWeeks;
    const max = Math.max(1, ...list.flat().map(d => d.count));
    const names = list.map(w => {
      const first = w.find(d => d.count >= 0);
      return first ? month.format(at(first.date)) : "";
    });
    return list.map((w, i) => ({
      key: w[0].date,
      label: i < list.length - 1 && names[i] !== names[i - 1] && (i !== 0 || names[0] === names[1]) ? names[i] : "",
      days: w.map(d => ({
        ...d, level: d.count > 0 ? Math.ceil(Math.sqrt(d.count / max) * 4) : 0,
        detail: d.count < 0 ? null : plural(d.count) + " on " + day.format(at(d.date)),
      })),
    }));
  }, [data]);

  return (
    <div className="git-map">
      <div className="git-grid">
        <div className="git-days" aria-hidden="true">{weekdays.map(label => <span key={label}>{label}</span>)}</div>
        <div className="git-year" ref={showRecentWeeks} tabIndex={0} role="img"
          aria-label={plural(data.totalContrib) + " over the last twelve months"}
          onPointerOver={e => { if (e.target.dataset.day) setPick(e.target.dataset.day); }}
          onClick={e => setPick(e.target.dataset.day ?? null)}
          onPointerLeave={e => { if (e.pointerType === "mouse") setPick(null); }}>
          {weeks.map((w, n) => (
            <div key={w.key} style={{ "--n": n }}>
              <span>{w.label}</span>
              {w.days.map(d => d.count < 0 ? <b key={d.date} /> :
                <i key={d.date} data-level={d.level} data-day={d.detail} data-picked={pick === d.detail} />)}
            </div>
          ))}
        </div>
      </div>
      <p className="git-read">
        <span>{pick || "Last 12 months · Hover or tap a day"}</span>
        <span className="git-key" aria-hidden="true">Less {[0,1,2,3,4].map(level => <i key={level} data-level={level} />)} More</span>
      </p>
    </div>
  );
}

function GitHubSection() {
  const root = useInView();
  const { data, loading, error, retry } = useGithubStats();
  const recent = data?.repos?.length > 0;
  const repos = recent ? data.repos.slice(0, 4) : featuredRepos;
  const busiest = useMemo(() => {
    const sums = {};
    for (const d of data?.heatWeeks.flat() ?? []) {
      const key = d.date.slice(0, 7);
      if (d.count > 0) sums[key] = (sums[key] ?? 0) + d.count;
    }
    const [top] = Object.entries(sums).sort((a, b) => b[1] - a[1]);
    return top && { name: month.format(at(top[0] + "-15")), count: top[1] };
  }, [data]);

  return (
    <section ref={root} className="sec" aria-labelledby="github-title">
      <SectionHead id="github-title" title="GitHub activity" />
      <div className="git rise">
        <div className="git-profile">
          <a href={SITE_PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
            <FaGithub size={26} aria-hidden="true" />@{SITE_PROFILE.githubUsername}
          </a>
          <svg aria-hidden="true" viewBox="0 0 145 44">
            <path d="M3 35Q25 -1 66 24C117 54 96 0 79 16S97 45 122 11" fill="none" stroke="currentColor" strokeDasharray="4 4" strokeWidth="1.6"/>
            <Send x="119" y="0" size={24} />
          </svg>
        </div>
        <div className="git-board">
          <header className="git-sign">
            <TrainFront aria-hidden="true" />My GitHub <span>Live numbers</span>
          </header>
          <ul className="git-sums">
            <Flaps value={data?.totalContrib} label="Contributions" />
            <Flaps value={data?.longestStreak} label="Longest streak" unit={data?.longestStreak === 1 ? "day" : "days"} />
            {data && data.publicRepos == null
              ? <Flaps value={data.activeDays} label="Active days" />
              : <Flaps value={data?.publicRepos} label="Public repos" />}
            <Flaps value={busiest?.name} label="Busiest month" hint={busiest && plural(busiest.count)} />
          </ul>
          {data ? <Calendar data={data} /> : (
            <div className="git-empty" role="status">
              {loading || !error ? "Loading contributions…" : <>
                <p>GitHub activity is unavailable. You can still browse my repositories.</p>
                <button type="button" onClick={retry}><RotateCcw size={16} aria-hidden="true" />Try again</button>
              </>}
            </div>
          )}
          <nav className="git-repos" aria-label={recent ? "Recently updated repositories" : "Project repositories"}>
            {repos.map(r => (
              <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer"
                title={[r.language, r.pushedAt && day.format(new Date(r.pushedAt))].filter(Boolean).join(" · ")}>
                <ChevronRight aria-hidden="true" size={16}/><span>{titleOf(r)}</span><ArrowUpRight aria-hidden="true" size={16}/>
              </a>
            ))}
            <a className="git-all" href={SITE_PROFILE.githubReposUrl} target="_blank" rel="noopener noreferrer">
              All repositories <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </section>
  );
}

export default GitHubSection;
