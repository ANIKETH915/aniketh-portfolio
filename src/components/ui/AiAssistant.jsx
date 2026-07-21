import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";

/* ─── Portfolio knowledge base (local only) ─── */

const PROFILE = {
  name: "Aniketh M Shringeshwar",
  roles: [
    "AI & Data Science Engineer",
    "Full Stack Developer",
    "Java Developer",
    "Machine Learning Enthusiast",
  ],
  location: "India",
  email: "anikethbhat710@gmail.com",
  github: "https://github.com/ANIKETH915",
  githubUser: "ANIKETH915",
  linkedin: "https://www.linkedin.com/in/aniketh-shringeshwar123/",
  resume: "/resume/Aniketh_M_Shringeshwar_Resume.pdf",
  status: "Open to Work",
};

const HELP_TOPICS =
  "projects, skills, education/journey, experience & internship, certifications, achievements, tech stack, GitHub, LinkedIn, resume, contact, or career goals";

const TOPICS = [
  {
    id: "greeting",
    phrases: ["hi", "hello", "hey", "good morning", "good evening", "yo", "sup"],
    keywords: ["hi", "hello", "hey", "greetings"],
    weight: 1.1,
    answer: `Hey! I'm ${PROFILE.name}'s local portfolio assistant. I can tell you about his ${HELP_TOPICS}. What would you like to know?`,
  },
  {
    id: "about",
    phrases: [
      "who is aniketh",
      "who are you",
      "tell me about yourself",
      "tell me about aniketh",
      "introduce yourself",
      "introduction",
      "about aniketh",
      "about you",
      "your bio",
      "what do you do",
      "what does aniketh do",
    ],
    keywords: [
      "who",
      "about",
      "introduce",
      "introduction",
      "yourself",
      "aniketh",
      "bio",
      "profile",
      "background",
      "identity",
    ],
    answer: `I'm ${PROFILE.name} — an ${PROFILE.roles[0]} and ${PROFILE.roles[1]} based in ${PROFILE.location} (${PROFILE.status}).\n\nI build reliable software — from full-stack web platforms to intelligent systems — with a focus on performance, clean architecture, and experiences people enjoy using. My path spans Java systems, MERN products, and machine learning workflows.\n\nAsk about projects, skills, experience, or how to get in touch.`,
  },
  {
    id: "projects",
    phrases: [
      "show projects",
      "what projects",
      "your projects",
      "portfolio projects",
      "what have you built",
      "flagship work",
      "case studies",
    ],
    keywords: ["project", "projects", "built", "portfolio", "work", "apps", "applications"],
    answer: `Flagship projects:\n\n• DigiDine — Smart restaurant SaaS (QR menus, live kitchen routing, Razorpay, loyalty) on the MERN stack. Springer case study published.\n• Agrove — Agritech farm portal for crop monitoring, weather-aware scheduling, inventory alerts, and role-based dashboards.\n• Car Insurance Risk & Claim Prediction — End-to-end ML pipeline with LightGBM (~92% holdout accuracy) and interpretable insights.\n\nAsk about a specific project (e.g. “Tell me about DigiDine”), or open the Projects section on this site.`,
  },
  {
    id: "digidine",
    phrases: ["digidine", "digi dine", "restaurant project", "qr menu"],
    keywords: ["digidine", "restaurant", "razorpay", "qr", "kitchen", "canteen"],
    answer: `DigiDine is a scalable MERN restaurant platform: table-specific QR menus, real-time kitchen dashboards, Razorpay checkout, multi-role auth, and a loyalty engine. Stack: React, Node.js, Express, MongoDB, Firebase, JWT, Razorpay. Live demo and GitHub are linked in the Projects section.`,
  },
  {
    id: "agrove",
    phrases: ["agrove", "farm project", "agritech"],
    keywords: ["agrove", "farm", "agritech", "crop", "agriculture"],
    answer: `Agrove is a full-stack agritech portal for crop lifecycle tracking, weather-aware advisories, inventory alerts, and role-separated farmer/manager dashboards. Stack: React, Node.js, MongoDB, Firebase. Details and demo live in the Projects section.`,
  },
  {
    id: "insurance",
    phrases: [
      "insurance",
      "claim prediction",
      "car insurance",
      "ml project",
      "lightgbm",
    ],
    keywords: ["insurance", "claim", "lightgbm", "risk", "prediction", "ml project"],
    answer: `Car Insurance Risk & Claim Prediction is an end-to-end ML workflow: EDA → feature engineering → LightGBM classification with ~92% holdout accuracy, plus interpretable feature importance. Stack: Python, Pandas, NumPy, Scikit-Learn, LightGBM.`,
  },
  {
    id: "skills",
    phrases: [
      "what are his skills",
      "what are your skills",
      "skills",
      "what can you do",
      "competencies",
    ],
    keywords: ["skill", "skills", "competenc", "expertise", "proficien"],
    answer: `Core strengths:\n\n• Languages — Java, Python, C, C++, JavaScript\n• Frontend — React, HTML5, CSS3, Tailwind\n• Backend — Node.js, Express, Flask, REST APIs\n• Data & AI — SQL, Pandas, NumPy, Scikit-Learn, ML/NLP, Power BI\n• Databases — MongoDB, MySQL, SQLite, Firebase\n• Tools — Git, GitHub, Docker, Postman, VS Code, IntelliJ\n\nSee the Skills section for the full matrix.`,
  },
  {
    id: "stack",
    phrases: [
      "tech stack",
      "technology stack",
      "what technologies",
      "tools you use",
      "programming languages",
    ],
    keywords: [
      "stack",
      "technolog",
      "framework",
      "language",
      "languages",
      "tools",
      "mern",
      "react",
      "python",
      "node",
      "mongodb",
      "java",
    ],
    answer: `Primary tech stack: React · Node.js · Express · MongoDB · Firebase · Java · Python · SQL · Pandas · Scikit-Learn · LightGBM · Tailwind · Git/GitHub · Docker.\n\nHe ships full-stack MERN products and ML pipelines — ask “skills” for a broader breakdown, or open the Skills section.`,
  },
  {
    id: "experience",
    phrases: [
      "work experience",
      "your experience",
      "professional experience",
      "where have you worked",
    ],
    keywords: ["experience", "worked", "job", "career history", "employment"],
    answer: `Software Developer Intern at Sapphire Infocom Private Limited (Aug–Nov 2025, remote virtual internship).\n\nBuilt and shipped a production-oriented MERN farm management platform — React UIs, secure APIs, Cloudinary media, Google OAuth, and RBAC for digital farm operations.\n\nAsk about “internship” for more detail, or scroll to Experience.`,
  },
  {
    id: "internship",
    phrases: [
      "internship",
      "intern",
      "sapphire",
      "sapphire infocom",
      "virtual internship",
    ],
    keywords: ["intern", "internship", "sapphire", "infocom"],
    answer: `Internship: Software Developer Intern @ Sapphire Infocom Private Limited (Aug–Nov 2025, 3 months, remote).\n\nImpact highlights:\n• Delivered a full-stack MERN farm platform end to end\n• Hardened access with Google OAuth and RBAC\n• Integrated Cloudinary for optimized media delivery\n\nTech: React, Node.js, Express, MongoDB, Cloudinary, OAuth. Certificate is in the Experience and Certificates sections.`,
  },
  {
    id: "education",
    phrases: [
      "education",
      "studies",
      "college",
      "university",
      "degree",
      "learning journey",
      "developer journey",
    ],
    keywords: [
      "education",
      "college",
      "university",
      "degree",
      "student",
      "learn",
      "journey",
      "studied",
      "school",
    ],
    answer: `Developer journey (skills timeline):\n\n• 2023 — Programming foundations (C, Java, OOP, problem solving)\n• 2024 — Modern frontend (HTML, CSS, JavaScript, React)\n• 2025 — Backend & full stack (Node, Express, MongoDB, Firebase, auth)\n• 2025–Present — AI & Data Science (Python, SQL, Pandas, ML, Power BI)\n\nNext focus: Advanced Java, Spring Boot, system design, cloud, Docker/K8s, DSA, and generative AI. Explore the Journey section for the interactive timeline.`,
  },
  {
    id: "certifications",
    phrases: [
      "certificates",
      "certifications",
      "creds",
      "credentials",
      "what certifications",
    ],
    keywords: ["certificat", "credential", "course", "workshop", "training"],
    answer: `Certifications & credentials include:\n\n• MERN Stack Development — Success Classes of Engineering\n• Machine Learning & NLP — Success Classes of Engineering\n• Software Developer Internship — Sapphire Infocom\n• Java Programming — Success Classes of Engineering\n• Data Analytics with SQL\n• Build Your Own Generative AI Model — NxtWave\n• App Development with FlutterFlow — SIGCE\n\nBrowse them visually in the Certificates section.`,
  },
  {
    id: "achievements",
    phrases: [
      "achievements",
      "awards",
      "hackathon",
      "accomplishments",
      "pitch night",
      "recognition",
    ],
    keywords: [
      "achievement",
      "achievements",
      "award",
      "hackathon",
      "pitch",
      "ambassador",
      "accomplishment",
      "win",
    ],
    answer: `Notable achievements:\n\n• KGCE Hackathon 2K25 — Konkan Gyanpeeth College of Engineering (rapid collaborative building)\n• Pitch Night — Google Student Ambassador Program (product pitching)\n• Published DigiDine case study (Springer chapter)\n• Multiple technical certifications across MERN, Java, ML/NLP, SQL, and GenAI\n\nSee Certificates → Achievements / Hackathons for more.`,
  },
  {
    id: "github",
    phrases: [
      "github",
      "github profile",
      "contributions",
      "coding consistency",
      "commit history",
    ],
    keywords: ["github", "git", "contribution", "commit", "repo", "repository", "streak"],
    answer: `GitHub: ${PROFILE.github} (@${PROFILE.githubUser}).\n\nThe Coding Consistency section on this site shows a live contribution heatmap, yearly totals, and streak — focused on how consistently he ships code. Projects and repos are covered in the Projects section.`,
  },
  {
    id: "linkedin",
    phrases: ["linkedin", "linkedin profile", "professional network"],
    keywords: ["linkedin", "linked in"],
    answer: `LinkedIn: ${PROFILE.linkedin}\n\nThat’s the best place for professional updates — or email ${PROFILE.email} directly.`,
  },
  {
    id: "resume",
    phrases: [
      "resume",
      "cv",
      "curriculum vitae",
      "download resume",
      "get resume",
    ],
    keywords: ["resume", "cv", "curriculum"],
    answer: `Open the Resume section on this page, or download from the Hero (“Download Resume”). Direct file: ${PROFILE.resume}. You can also type \`resume\` in the Contact terminal shell.`,
  },
  {
    id: "contact",
    phrases: [
      "how can i contact him",
      "how to contact",
      "contact",
      "get in touch",
      "email",
      "reach out",
      "hire",
      "hire aniketh",
    ],
    keywords: ["contact", "email", "reach", "hire", "message", "connect", "mail"],
    answer: `Best ways to reach Aniketh:\n\n• Email — ${PROFILE.email}\n• LinkedIn — ${PROFILE.linkedin}\n• GitHub — ${PROFILE.github}\n\nYou can also use the Contact section terminal (Message tab) on this site.`,
  },
  {
    id: "goals",
    phrases: [
      "career goals",
      "future goals",
      "what are your goals",
      "next goal",
      "aspirations",
      "looking for",
    ],
    keywords: [
      "goal",
      "goals",
      "future",
      "aspir",
      "ambition",
      "next",
      "looking",
      "opportunit",
      "career",
    ],
    answer: `Career focus: strengthen expertise in software engineering, AI/data science, and full-stack development by shipping real-world products, solving hard problems, contributing to open source, and preparing for professional engineering roles.\n\nNear-term learning: Advanced Java, Spring Boot, system design, cloud, Docker/Kubernetes, DSA, generative AI / LLMs.\n\nStatus: ${PROFILE.status} — feel free to reach out at ${PROFILE.email}.`,
  },
];

const SUGGESTIONS = [
  "Who is Aniketh?",
  "Show projects",
  "Skills & stack",
  "Internship experience",
  "How can I contact him?",
];

const OFF_TOPIC = `I'm a local portfolio assistant — I only answer questions about ${PROFILE.name}'s work and background.\n\nI can help with: ${HELP_TOPICS}.\n\nTry one of the suggestions below, or ask something like “Tell me about DigiDine.”`;

/* ─── Fuzzy matching engine ─── */

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s+#.]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokens(text) {
  return normalize(text)
    .split(" ")
    .filter((t) => t.length > 1);
}

/** Levenshtein distance — small strings only */
function editDistance(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 0; i < a.length; i++) {
    let prev = i;
    row[0] = i + 1;
    for (let j = 0; j < b.length; j++) {
      const temp = row[j + 1];
      const cost = a[i] === b[j] ? 0 : 1;
      row[j + 1] = Math.min(row[j + 1] + 1, row[j] + 1, prev + cost);
      prev = temp;
    }
  }
  return row[b.length];
}

function fuzzyIncludes(haystack, needle) {
  if (!needle) return false;
  if (haystack.includes(needle)) return true;
  const words = haystack.split(" ");
  const maxDist = needle.length <= 4 ? 1 : needle.length <= 7 ? 1 : 2;
  return words.some((w) => {
    if (Math.abs(w.length - needle.length) > maxDist) return false;
    return editDistance(w, needle) <= maxDist;
  });
}

function scoreTopic(query, topic) {
  const q = normalize(query);
  const qTokens = tokens(query);
  let score = 0;

  for (const phrase of topic.phrases) {
    const p = normalize(phrase);
    if (q === p) score += 12;
    else if (q.includes(p) || p.includes(q)) score += 8;
    else {
      // fuzzy phrase: most words match
      const pTokens = p.split(" ").filter(Boolean);
      const hits = pTokens.filter((pt) =>
        qTokens.some((qt) => qt === pt || editDistance(qt, pt) <= (pt.length > 5 ? 2 : 1))
      ).length;
      if (pTokens.length && hits / pTokens.length >= 0.75) score += 6;
    }
  }

  for (const key of topic.keywords) {
    const k = normalize(key);
    if (q.includes(k)) score += 3;
    else if (fuzzyIncludes(q, k)) score += 2;
    else if (qTokens.some((t) => t.startsWith(k) || k.startsWith(t))) score += 1.5;
  }

  return score * (topic.weight || 1);
}

function answerFor(raw) {
  const query = (raw || "").trim();
  if (!query) {
    return `Ask me anything about ${PROFILE.name}'s portfolio — ${HELP_TOPICS}.`;
  }

  let best = null;
  let bestScore = 0;

  for (const topic of TOPICS) {
    const s = scoreTopic(query, topic);
    if (s > bestScore) {
      bestScore = s;
      best = topic;
    }
  }

  // Threshold: require meaningful match (avoids weak single-letter hits)
  if (!best || bestScore < 2.5) return OFF_TOPIC;
  return best.answer;
}

/* ─── UI (unchanged architecture) ─── */

const AiAssistant = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: `Hi — I'm ${PROFILE.name}'s local portfolio assistant. Ask about projects, skills, experience, certifications, or how to connect. Everything runs offline from his portfolio data.`,
    },
  ]);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const pushAnswer = (question) => {
    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setTyping(true);
    const reply = answerFor(question);
    // Tiny delay for UX only — no network / no external AI
    const delay = Math.min(280, 80 + reply.length * 0.8);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
      setTyping(false);
    }, delay);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const q = input.trim();
    if (!q || typing) return;
    setInput("");
    pushAnswer(q);
  };

  return (
    <>
      <motion.button
        type="button"
        aria-label="Open portfolio assistant"
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className={`fixed bottom-5 right-5 z-[10040] h-14 w-14 rounded-2xl border border-[#00D4FF]/35 bg-[#111827]/90 backdrop-blur-xl text-[#00D4FF] shadow-[0_12px_40px_-12px_rgba(0,212,255,0.45)] flex items-center justify-center ${
          open ? "pointer-events-none opacity-0" : ""
        }`}
      >
        <MessageCircle size={22} />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 right-5 z-[10045] w-[min(100vw-1.5rem,380px)] h-[min(70vh,520px)] flex flex-col rounded-[22px] border border-white/12 bg-[#0B1220]/95 backdrop-blur-2xl shadow-[0_28px_80px_-24px_rgba(0,0,0,0.7)] overflow-hidden"
            role="dialog"
            aria-label="Portfolio assistant"
          >
            <div className="shrink-0 px-4 py-3.5 border-b border-white/[0.08] flex items-center justify-between bg-[#111827]/80">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#00D4FF] to-[#7B61FF] flex items-center justify-center text-[#0B1220]">
                  <Bot size={18} />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold font-display">Portfolio Assistant</p>
                  <p className="text-[10px] font-mono text-[#00D4FF]/80 flex items-center gap-1">
                    <Sparkles size={9} /> Local knowledge · offline
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-2 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition"
                aria-label="Close assistant"
              >
                <X size={15} />
              </button>
            </div>

            <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "ml-auto bg-gradient-to-br from-[#00D4FF]/25 to-[#7B61FF]/25 text-white border border-[#00D4FF]/25"
                      : "mr-auto bg-white/[0.04] text-slate-300 border border-white/[0.07]"
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {typing && (
                <div className="mr-auto bg-white/[0.04] border border-white/[0.07] rounded-2xl px-3.5 py-2.5 text-slate-500 text-[12px] font-mono">
                  typing<span className="animate-pulse">…</span>
                </div>
              )}
            </div>

            <div className="shrink-0 px-3 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={typing}
                  onClick={() => pushAnswer(s)}
                  className="text-[10px] font-mono px-2.5 py-1 rounded-full border border-white/[0.08] text-slate-400 hover:text-[#00D4FF] hover:border-[#00D4FF]/35 transition disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>

            <form onSubmit={onSubmit} className="shrink-0 p-3 border-t border-white/[0.08] flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, contact…"
                className="flex-1 rounded-xl bg-[#111827]/80 border border-white/[0.08] px-3 py-2.5 text-[13px] text-slate-200 outline-none focus:border-[#00D4FF]/4"
              />
              <button
                type="submit"
                disabled={typing || !input.trim()}
                className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#00D4FF] to-[#7B61FF] text-[#0B1220] flex items-center justify-center disabled:opacity-40"
                aria-label="Send message"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AiAssistant;
