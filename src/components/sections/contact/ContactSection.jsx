import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, MapPin, Send, TrainFront } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Flight } from "@/components/background/PaperPlane";
import SectionHead from "@/components/ui/SectionHead";
import { SITE_PROFILE } from "@/data/siteProfile";
import { useInView } from "@/hooks/useInView";
import { CONTACT_LIMITS, sendEmail } from "@/services/sendEmail";
import train from "@/assets/images/airmail-train.webp";
import "./contact.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { name: "", email: "", subject: "", message: "", website: "" };
const COOLDOWN_MS = 3000;

const FIELDS = [
  { id: "name", label: "Your name", auto: "name", min: 2, missing: "Please add your name.", short: "Your name needs at least 2 characters." },
  { id: "email", label: "Email", type: "email", auto: "email", missing: "Please add your email address.", short: "This does not look like an email address." },
  { id: "subject", label: "Subject", auto: "off", min: 2, missing: "Please add a subject.", short: "The subject needs at least 2 characters." },
  { id: "message", label: "Message", area: true, auto: "off", min: 5, missing: "Please write a message.", short: "Your message needs at least 5 characters." },
];

const validate = (form) => {
  const errors = {};
  FIELDS.forEach((f) => {
    const v = form[f.id].trim();
    if (!v) errors[f.id] = f.missing;
    else if (f.id === "email" ? !EMAIL_RE.test(v) : v.length < f.min) errors[f.id] = f.short;
  });
  return errors;
};

const ContactSection = () => {
  const root = useInView();
  const form = useRef(null);
  const [data, setData] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");
  const [copied, setCopied] = useState(false);
  const busy = useRef(false);
  const last = useRef(0);
  const again = useRef(null);
  const copyTimer = useRef(0);
  const sent = state === "sent";

  /* The letter has left with its fields, so focus moves to what can be done next. */
  useEffect(() => {
    if (sent) again.current?.focus({ preventScroll: true });
  }, [sent]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Without clipboard access the address itself is still there to use.
    }
  };

  const change = useCallback((e) => {
    const { name, value } = e.target;
    setData((d) => ({ ...d, [name]: value }));
    setErrors((x) => (x[name] ? { ...x, [name]: undefined } : x));
    setState((s) => (s === "sending" ? s : "idle"));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (busy.current || Date.now() - last.current < COOLDOWN_MS) return;
    const found = validate(data);
    setErrors(found);
    const firstBad = FIELDS.find((f) => found[f.id]);
    if (firstBad) {
      form.current?.elements[firstBad.id]?.focus();
      return;
    }
    busy.current = true;
    last.current = Date.now();
    setState("sending");
    try {
      await sendEmail({ ...data, honeypot: data.website });
      setData(EMPTY);
      setState("sent");
    } catch {
      last.current = 0;
      setState("failed");
    } finally {
      busy.current = false;
    }
  };

  return (
    <section ref={root} className="sec" aria-labelledby="contact-title">
      <SectionHead id="contact-title" title="Contact me">Hiring for a Java role, or curious about something I built? Write to me here.</SectionHead>
      <div className="contact rise">
        <div className={sent ? "postcard-form is-sent" : "postcard-form"}>
          <div className="airmail" aria-hidden="true">Airmail Postcard<span>India</span></div>
          <form ref={form} onSubmit={submit} noValidate aria-busy={state === "sending"} aria-label="Send me a message" inert={sent || undefined}>
            <h3 className="letter-dear">Dear Aniketh,</h3>
            {FIELDS.map((f) => {
              const Tag = f.area ? "textarea" : "input";
              const bad = errors[f.id];
              return (
                <div key={f.id} className={f.area ? "field message-field" : "field"}>
                  <label htmlFor={`contact-${f.id}`}>{f.label}</label>
                  <Tag
                    id={`contact-${f.id}`}
                    name={f.id}
                    {...(f.area ? { rows: 4 } : { type: f.type || "text" })}
                    value={data[f.id]}
                    onChange={change}
                    maxLength={CONTACT_LIMITS[f.id]}
                    autoComplete={f.auto}
                    required
                    aria-invalid={bad ? true : undefined}
                    aria-describedby={bad ? `contact-${f.id}-error` : undefined}
                  />
                  {bad && (
                    <p id={`contact-${f.id}-error`} role="alert">
                      {bad}
                    </p>
                  )}
                </div>
              );
            })}
            <div className="trap" aria-hidden="true">
              <label htmlFor="contact-website">Leave this empty</label>
              <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={change} />
            </div>
            <div className="contact-send">
              <button type="submit" className="btn" disabled={state === "sending"}>
                <Send aria-hidden="true" />
                {state === "sending" ? "Sending" : "Send message"}
              </button>
              <p role="status">
                {state === "failed" && `The message could not be sent. Your text is still here. Please try again, or email me directly.`}
              </p>
            </div>
          </form>
          <div className="letter-gone" role="status">
            {sent && (
              <>
                <Flight />
                <h3>It’s sent.</h3>
                <p>Thanks for writing. I’ll reply by email.</p>
                <button ref={again} type="button" className="btn" onClick={() => setState("idle")}>
                  Write another
                </button>
              </>
            )}
          </div>
        </div>
        <address className="contact-ways">
          <h3 className="sr-only">Reach me directly</h3>
          <div className="postage" aria-hidden="true">
            <div className="rail-stamp">
              <div><span>भारत INDIA</span><span>₹5</span></div>
              <img src={train} alt="" width="560" height="373" loading="lazy" />
              <span>Indian Railways</span>
            </div>
            <svg className="postmark" viewBox="0 0 220 122" fill="none" stroke="currentColor" strokeWidth="2">
              <defs>
                <path id="post-top" d="M118 61a40 40 0 0 1 80 0" />
                <path id="post-base" d="M109 61a49 49 0 0 0 98 0" />
              </defs>
              {[37, 49, 61, 73].map(y => <path key={y} transform={"translate(0 " + y + ")"} d="M3 0q13 -9 26 0t26 0t26 0t23 0" />)}
              <circle cx="158" cy="61" r="57" />
              <circle cx="158" cy="61" r="32" strokeWidth="1" />
              <text stroke="none" fill="currentColor" textAnchor="middle">
                <textPath href="#post-top" startOffset="50%">DOMBIVLI</textPath>
                <textPath href="#post-base" startOffset="50%">INDIA</textPath>
              </text>
              <TrainFront x="138" y="41" size="40" strokeWidth="1.6" />
            </svg>
          </div>
          <ul>
            <li>
              <span className="tile">
                <Mail size={19} aria-hidden="true" />
              </span>
              <a href={`mailto:${SITE_PROFILE.email}`}>
                <small className="sr-only">Email</small>
                {SITE_PROFILE.email}
              </a>
              <button type="button" className="icon-btn" onClick={copy} aria-label="Copy email address">
                {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                <span className="sr-only" role="status">
                  {copied ? "Copied" : ""}
                </span>
              </button>
            </li>
            <li>
              <span className="tile">
                <FaLinkedinIn size={18} aria-hidden="true" />
              </span>
              <a href={SITE_PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <small className="sr-only">LinkedIn</small>
                aniketh-shringeshwar123
              </a>
            </li>
            <li>
              <span className="tile">
                <FaGithub size={19} aria-hidden="true" />
              </span>
              <a href={SITE_PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                <small className="sr-only">GitHub</small>
                {SITE_PROFILE.githubUsername}
              </a>
            </li>
            <li>
              <span className="tile">
                <MapPin size={19} aria-hidden="true" />
              </span>
              <p>
                <small className="sr-only">Location</small>
                {SITE_PROFILE.location}
              </p>
            </li>
          </ul>
        </address>
      </div>
    </section>
  );
};

export default ContactSection;
