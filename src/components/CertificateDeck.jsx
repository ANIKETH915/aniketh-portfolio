import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";
import CountUpImport from "react-countup";
import { 
  Award, 
  ArrowRight, 
  X, 
  Search, 
  Sparkles,
  ArrowLeft
} from "lucide-react";

const CountUp = typeof CountUpImport === "object" && CountUpImport.default ? CountUpImport.default : CountUpImport;

// Image Imports
import javaCert from "../assets/java_programming_certificate.jpeg";
import mernCert from "../assets/mern_stack_certificate.jpeg";
import mlNlpCert from "../assets/machine_learning_nlp_certificate.jpeg";
import flutterflowCert from "../assets/flutterflow_workshop_certificate.jpeg";
import googlePitchCert from "../assets/google_pitch_night_certificate.jpeg";
import kgceHackathonCert from "../assets/kgce_hackathon_certificate.jpeg";
import sapphireInternshipCert from "../assets/sapphire_internship_certificate.jpeg";
import aiModelCompletionCert from "../assets/ai_model_completion_certificate.jpeg";
import dataAnalyticsSqlCert from "../assets/ata_analytics_sql_certificate.jpeg";

const CERTIFICATES = [
  {
    id: "java_cert",
    title: "JAVA PROGRAMMING",
    issuer: "Success Classes of Engineering",
    image: javaCert,
    date: "2024-25",
    description: "Successfully completed core Java programming covering OOP, JDBC, Swing, Collections and database connectivity.",
    category: "Technical Certifications",
    featured: true,
    glowColor: "rgba(248, 152, 32, 0.15)",
    accentColor: "#fb923c",
    accentRgb: "251, 146, 60",
    borderGradient: "hover:from-orange-500/25 hover:via-amber-500/5 hover:to-orange-500/25"
  },
  {
    id: "mern_cert",
    title: "MERN STACK Development",
    issuer: "Success Classes of Engineering",
    image: mernCert,
    date: "2024-2025",
    description: "Completed MERN stack web development training covering MongoDB, Express, React, Node.js and full-stack integration.",
    category: "Technical Certifications",
    featured: true,
    glowColor: "rgba(168, 85, 247, 0.15)",
    accentColor: "#a855f7",
    accentRgb: "168, 85, 247",
    borderGradient: "hover:from-blue-500/25 hover:via-purple-500/5 hover:to-purple-500/25"
  },
  {
    id: "ml_nlp_cert",
    title: "MACHINE LEARNING & NLP",
    issuer: "Success Classes of Engineering",
    image: mlNlpCert,
    date: "2025-2026",
    description: "Completed machine learning and natural language processing course covering models and text tokenization.",
    category: "Technical Certifications",
    featured: true,
    glowColor: "rgba(16, 185, 129, 0.15)",
    accentColor: "#10b981",
    accentRgb: "16, 185, 129",
    borderGradient: "hover:from-emerald-500/25 hover:via-cyan-500/5 hover:to-emerald-500/25"
  },
  {
    id: "flutterflow_workshop",
    title: "App Development with FlutterFlow",
    issuer: "SIGCE",
    image: googlePitchCert, // Swapped mapping in asset files
    date: "1 June 2026",
    description: "Participated in hands-on application development workshop using FlutterFlow and modern no-code tools.",
    category: "Workshops",
    featured: false,
    glowColor: "rgba(236, 72, 153, 0.15)",
    accentColor: "#ec4899",
    accentRgb: "236, 72, 153",
    borderGradient: "hover:from-pink-500/25 hover:via-rose-500/5 hover:to-pink-500/25"
  },
  {
    id: "google_pitch",
    title: "Pitch Night Edition - Google Student Ambassador Program",
    issuer: "Google Student Ambassador Program",
    image: flutterflowCert, // Swapped mapping in asset files
    date: "29-05-2026",
    description: "Participated in Pitch Night organized under the Google Student Ambassador Program 2026.",
    category: "Achievements",
    featured: false,
    glowColor: "rgba(251, 191, 36, 0.15)",
    accentColor: "#fbbf24",
    accentRgb: "251, 191, 36",
    borderGradient: "hover:from-yellow-500/25 hover:via-amber-500/5 hover:to-yellow-500/25"
  },
  {
    id: "kgce_hackathon",
    title: "KGCE Hackathon 2k25",
    issuer: "Konkan Gyanpeeth College Of Engineering",
    image: kgceHackathonCert,
    date: "16th September 2025",
    description: "Participated in the KGCE Hackathon 2k25 organized at Karjat campus.",
    category: "Hackathons",
    featured: false,
    glowColor: "rgba(239, 68, 68, 0.15)",
    accentColor: "#ef4444",
    accentRgb: "239, 68, 68",
    borderGradient: "hover:from-red-500/25 hover:via-orange-500/5 hover:to-red-500/25"
  },
  {
    id: "sapphire_internship",
    title: "Certificate Of Internship Completion",
    issuer: "Sapphire Infocom",
    image: sapphireInternshipCert,
    date: "August 14th, 2025 - November 13th, 2025",
    description: "Completed full-stack internship involving MERN development, API integration and database optimization.",
    category: "Internship",
    featured: false,
    glowColor: "rgba(6, 182, 212, 0.15)",
    accentColor: "#06b6d4",
    accentRgb: "6, 182, 212",
    borderGradient: "hover:from-cyan-500/25 hover:via-blue-500/5 hover:to-cyan-500/25"
  },
  {
    id: "ai_model_completion",
    title: "Build Your Own Generative AI Model",
    issuer: "NxtWave",
    image: aiModelCompletionCert,
    date: "2/1/2025",
    description: "Completed hands-on project in the Build Your Own Generative AI Model workshop by NxtWave.",
    category: "Workshops",
    featured: false,
    glowColor: "rgba(99, 102, 241, 0.15)",
    accentColor: "#6366f1",
    accentRgb: "99, 102, 241",
    borderGradient: "hover:from-purple-500/25 hover:via-indigo-500/5 hover:to-purple-500/25"
  },
  {
    id: "ai_model_participation",
    title: "Build Your Own Generative AI Model (Participation)",
    issuer: "NxtWave",
    image: dataAnalyticsSqlCert, // General AI participation workshop
    date: "2/1/2025",
    description: "Participated in the Workshop on Build Your Own Generative AI Model by NxtWave.",
    category: "Workshops",
    featured: false,
    glowColor: "rgba(20, 184, 166, 0.15)",
    accentColor: "#14b8a6",
    accentRgb: "20, 184, 166",
    borderGradient: "hover:from-teal-500/25 hover:via-emerald-500/5 hover:to-teal-500/25"
  }
];

const TABS = [
  "All",
  "Technical Certifications",
  "Internship",
  "Workshops",
  "Hackathons",
  "Achievements"
];

// Reusable Background drift particles matching SkillsMatrix
const BackgroundParticles = () => {
  const particles = [
    { color: "bg-cyan-400/20", size: 6, left: "8%", top: "12%", duration: 24 },
    { color: "bg-purple-450/25", size: 8, left: "85%", top: "20%", duration: 28 },
    { color: "bg-cyan-500/15", size: 5, left: "15%", top: "68%", duration: 26 },
    { color: "bg-purple-500/20", size: 7, left: "80%", top: "72%", duration: 30 }
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 select-none">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${p.color} blur-[1.5px]`}
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            top: p.top
          }}
          animate={{
            y: [-25, 25, -25],
            x: [-15, 15, -15]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

// Premium Spotlight Card Component matching the visual language of Skills cards
const SpotlightCard = ({ cert, onClick }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - left, y: e.clientY - top });
  };

  const displayIssuer = cert.issuer || "Information available inside certificate";
  const displayDate = cert.date || "Information available inside certificate";

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
      }}
      className="h-full select-none"
    >
      <Tilt
        glareEnable={true}
        glareMaxOpacity={0.05}
        glareColor="#ffffff"
        glarePosition="all"
        glareBorderRadius="24px"
        tiltMaxAngleX={6}
        tiltMaxAngleY={6}
        scale={1.02}
        transitionSpeed={1500}
        className="h-full cursor-pointer"
      >
        {/* Double wrapper bento border structure matching Skills section */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsFocused(true)}
          onMouseLeave={() => setIsFocused(false)}
          className={`p-[1px] rounded-3xl relative overflow-hidden transition-all duration-500 bg-gradient-to-tr from-white/5 to-white/5 ${cert.borderGradient} bento-border-glow shadow-2xl h-[510px] group`}
        >
          {/* Inner glassmorphism panel */}
          <div className="relative w-full h-full bg-[#03030b]/60 border border-white/[0.03] backdrop-blur-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.02),0_12px_40px_rgba(0,0,0,0.8)] hover:shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.1),0_20px_50px_rgba(6,182,212,0.15),0_30px_60px_rgba(0,0,0,0.95)] hover:-translate-y-1.5 transition-all duration-500 rounded-[23px] overflow-hidden flex flex-col justify-between">
            
            {/* Ambient category glow in corner */}
            <div 
              className="absolute -right-12 -bottom-12 w-56 h-56 rounded-full pointer-events-none z-0 transition-opacity duration-500 blur-[90px] opacity-10 group-hover:opacity-30"
              style={{ background: cert.glowColor }}
            />

            {/* Mouse spotlight glow */}
            {isFocused && (
              <div
                className="pointer-events-none absolute -inset-px transition-opacity duration-300 rounded-[23px] z-10"
                style={{
                  background: `radial-gradient(240px circle at ${coords.x}px ${coords.y}px, ${cert.glowColor}, transparent 80%)`,
                }}
              />
            )}

            {/* Floating Shine Sweep Animation */}
            <div className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent -skew-x-12 -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-[1200ms] ease-out pointer-events-none z-10" />

            {/* TOP: Large Certificate Preview Image */}
            <div 
              onClick={() => onClick(cert)}
              className="relative w-full h-[230px] overflow-hidden rounded-t-[23px] border-b border-white/5 bg-slate-950/60 flex-shrink-0 cursor-zoom-in"
            >
              <img 
                src={cert.image} 
                alt={cert.title} 
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
              {/* Glass overlay with quick preview icon */}
              <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[0.5px] group-hover:bg-slate-950/5 group-hover:backdrop-blur-none transition-all duration-500 flex items-center justify-center">
                <div className="w-11 h-11 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 shadow-xl">
                  <Search className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
            </div>

            {/* MIDDLE & BOTTOM Information Section */}
            <div className="p-6 flex flex-col justify-between flex-grow relative z-20 pl-8">
              
              {/* Left Glowing Accent Line */}
              <div 
                className="absolute left-0 top-8 bottom-8 w-[3px] rounded-r-md pointer-events-none z-30 transition-all duration-500"
                style={{
                  background: cert.accentColor,
                  boxShadow: `0 0 10px ${cert.accentColor}, 0 0 20px ${cert.accentColor}40`
                }}
              />

              {/* Text Hierarchy */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-[9px] font-mono font-bold tracking-widest text-slate-500 uppercase">
                  <span>{cert.category}</span>
                </div>

                <h3 className="text-white text-base font-bold font-display leading-tight group-hover:text-cyan-300 transition-colors duration-300">
                  {cert.title}
                </h3>

                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                  {displayIssuer} <span className="text-slate-700">//</span> <span className="text-cyan-400">{displayDate}</span>
                </p>

                {/* BOTTOM: Short Achievement Summary */}
                <p className="text-slate-450 text-xs leading-relaxed mt-1 text-slate-400">
                  {cert.description}
                </p>
              </div>

              {/* View Certificate Button aligned perfectly */}
              <div className="w-full flex-shrink-0 mt-4">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onClick(cert);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/[0.02] hover:bg-cyan-400 hover:text-black border border-white/10 hover:border-cyan-400 text-xs font-bold font-mono tracking-wider transition-all duration-300 cursor-pointer"
                >
                  <span>VIEW CERTIFICATE</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

// Premium Fullscreen Certificate Vault (Modal)
const CertificationsModal = ({ isOpen, onClose, onCertClick }) => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const filteredCerts = CERTIFICATES.filter(cert => {
    const matchesCategory = activeTab === "All" || cert.category === activeTab;
    const matchesSearch = cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cert.issuer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCount = (tab) => {
    if (tab === "All") return CERTIFICATES.length;
    return CERTIFICATES.filter(c => c.category === tab).length;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      data-lenis-prevent
      className="fixed inset-0 bg-[#020208]/96 backdrop-blur-2xl z-[9999] overflow-y-auto"
    >
      <BackgroundParticles />

      {/* Spaced content below navbar */}
      <div className="min-h-screen px-6 pt-36 pb-12 max-w-7xl mx-auto flex flex-col justify-between relative">
        
        {/* Top Header */}
        <div className="flex justify-between items-start mb-10 border-b border-white/5 pb-8 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-mono text-xs tracking-widest uppercase">
                Premium Certificate Vault
              </span>
            </div>
            <h2 className="text-white text-3xl md:text-5xl font-black font-display tracking-tight uppercase">
              ALL CERTIFICATES
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              Verified certifications, workshops, hackathons, internships and professional achievements.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-white/70 hover:text-white transition duration-300 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </motion.button>
        </div>

        {/* Dashboard-Style Stats Counters */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-10 relative z-10 select-none">
          {TABS.map((tab, idx) => (
            <div 
              key={idx} 
              className="glass-panel px-5 py-4 rounded-2xl border border-white/5 bg-[#03030b]/60 backdrop-blur-xl flex flex-col justify-between h-24 relative overflow-hidden group hover:border-white/10 transition-all duration-300"
            >
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">
                {tab === "All" ? "Total" : tab.replace(" Certifications", "").replace("Technical ", "")}
              </span>
              <div className="text-white text-2xl font-black font-display flex items-baseline gap-1 mt-auto">
                <CountUp end={getCount(tab)} duration={1.5} />
                <span className="text-[9px] text-cyan-400 font-mono font-normal">audited</span>
              </div>
            </div>
          ))}
        </div>

        {/* Controllers */}
        <div className="flex flex-col lg:flex-row gap-6 justify-between items-stretch lg:items-center mb-12 select-none">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 bg-slate-950/60 p-1.5 rounded-2xl border border-white/5 relative z-10 select-none">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-2.5 text-[11px] font-bold font-mono tracking-wider rounded-xl transition duration-300 cursor-pointer select-none flex items-center gap-1.5 ${
                  activeTab === tab ? "text-cyan-400" : "text-slate-400 hover:text-white"
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeArchiveTabIndicator"
                    className="absolute inset-0 bg-cyan-500/10 border border-cyan-500/20 rounded-xl -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span>{tab === "All" ? "ALL" : tab.toUpperCase()}</span>
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-mono ${
                  activeTab === tab ? "bg-cyan-500/20 text-cyan-400" : "bg-white/5 text-slate-500"
                }`}>
                  {getCount(tab)}
                </span>
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative max-w-md w-full z-10">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Filter vault..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-3.5 pl-11 pr-4 bg-slate-950/60 border border-white/5 rounded-2xl focus:border-cyan-400 focus:outline-none text-slate-300 placeholder-slate-500 font-mono text-xs transition duration-300"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Responsive Masonry Grid */}
        <motion.div 
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 [column-fill:_balance] relative z-10 mb-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert) => (
              <div key={cert.id} className="break-inside-avoid mb-8">
                <SpotlightCard
                  cert={cert}
                  onClick={(c) => onCertClick(c, filteredCerts)}
                />
              </div>
            ))}
          </AnimatePresence>

          {filteredCerts.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-20 text-center select-none"
            >
              <Award className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-500 font-mono text-sm">NO CERTIFICATES MATCHING SEARCH QUERY</p>
            </motion.div>
          )}
        </motion.div>

        {/* Modal Stats */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs font-mono text-slate-500 gap-4 select-none relative z-10">
          <div>
            REGISTRY: <span className="text-emerald-500 font-bold">ACTIVE & SECURE</span>
          </div>
          <div className="flex gap-4">
            <span>TOTAL: {CERTIFICATES.length} CERTIFICATES</span>
            <span>//</span>
            <span>SHOWN: {filteredCerts.length}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Cinematic Centered Image Lightbox Modal
const Lightbox = ({ certList, initialIndex, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [zoomScale, setZoomScale] = useState(1);
  const cert = certList[activeIndex];

  // Touch event tracking variables for mobile pinch zoom
  const [touchStartDist, setTouchStartDist] = useState(null);
  const [initialScale, setInitialScale] = useState(1);

  const handlePrev = useCallback((e) => {
    e?.stopPropagation();
    setZoomScale(1);
    setActiveIndex((prev) => (prev === 0 ? certList.length - 1 : prev - 1));
  }, [certList.length]);

  const handleNext = useCallback((e) => {
    e?.stopPropagation();
    setZoomScale(1);
    setActiveIndex((prev) => (prev === certList.length - 1 ? 0 : prev + 1));
  }, [certList.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, handlePrev, handleNext]);

  // Wheel zoom handler supporting mouse scroll zoom inside lightbox
  const handleWheel = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const zoomIntensity = 0.15;
    setZoomScale((prev) => {
      const next = prev - e.deltaY * zoomIntensity * 0.01;
      return Math.min(Math.max(next, 1), 3); // bounds between 1x and 3x
    });
  };

  // Mobile pinch-to-zoom touch event handlers
  const handleTouchStart = (e) => {
    if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      setTouchStartDist(dist);
      setInitialScale(zoomScale);
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 2 && touchStartDist) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const factor = dist / touchStartDist;
      const nextScale = Math.min(Math.max(initialScale * factor, 1), 3);
      setZoomScale(nextScale);
    }
  };

  const handleTouchEnd = () => {
    setTouchStartDist(null);
  };

  const displayIssuer = cert.issuer || "Information available inside certificate";

  // Dynamic drag constraints that expand with scale so image edges remain inspectable
  const dragConstraints = zoomScale > 1 
    ? { 
        left: -350 * (zoomScale - 1), 
        right: 350 * (zoomScale - 1), 
        top: -200 * (zoomScale - 1), 
        bottom: 200 * (zoomScale - 1) 
      } 
    : { left: 0, right: 0, top: 0, bottom: 0 };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      data-lenis-prevent
      className="fixed inset-0 bg-black/95 backdrop-blur-2xl z-[10000] flex items-center justify-center p-4 select-none"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <BackgroundParticles />

      {/* Floating Close Button */}
      <motion.button 
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClose}
        className="absolute top-6 right-6 p-3 rounded-full bg-white/5 border border-white/10 hover:border-white/30 text-white/70 hover:text-white transition duration-300 z-50 cursor-pointer"
      >
        <X className="w-6 h-6" />
      </motion.button>

      {/* Floating Prev Button */}
      {certList.length > 1 && (
        <button 
          onClick={handlePrev}
          className="absolute left-6 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400 text-white/70 hover:text-white transition-all duration-300 z-50 cursor-pointer hidden sm:flex items-center justify-center"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
      )}

      {/* Floating Next Button */}
      {certList.length > 1 && (
        <button 
          onClick={handleNext}
          className="absolute right-6 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400 text-white/70 hover:text-white transition-all duration-300 z-50 cursor-pointer hidden sm:flex items-center justify-center"
        >
          <ArrowRight className="w-6 h-6" />
        </button>
      )}

      {/* Centered Image Viewport */}
      <div 
        onWheel={handleWheel}
        className="relative w-full max-w-4xl max-h-[80vh] flex items-center justify-center overflow-hidden z-10"
      >
        <motion.div
          key={cert.id}
          drag={zoomScale > 1}
          dragConstraints={dragConstraints}
          dragElastic={0.1}
          animate={{ scale: zoomScale }}
          transition={{ type: "spring", stiffness: 220, damping: 26 }}
          onClick={(e) => {
            e.stopPropagation();
            setZoomScale(prev => (prev === 1 ? 1.6 : 1));
          }}
          className={`max-h-[70vh] max-w-full flex items-center justify-center ${
            zoomScale > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
          }`}
        >
          <img 
            src={cert.image} 
            alt={cert.title} 
            className="max-h-[70vh] max-w-full object-contain rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.85)] border border-white/5 pointer-events-none"
          />
        </motion.div>
      </div>

      {/* Bottom Floating Zoom Controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-slate-950/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 z-50 select-none">
        <button 
          onClick={(e) => { e.stopPropagation(); setZoomScale(prev => Math.max(prev - 0.25, 1)); }} 
          className="px-2.5 py-1 text-slate-400 hover:text-white transition cursor-pointer text-xs font-mono font-bold"
        >
          -
        </button>
        <span className="text-slate-700">|</span>
        <span className="text-slate-300 text-[10px] font-mono font-bold w-12 text-center">{Math.round(zoomScale * 100)}%</span>
        <span className="text-slate-700">|</span>
        <button 
          onClick={(e) => { e.stopPropagation(); setZoomScale(prev => Math.min(prev + 0.25, 3)); }} 
          className="px-2.5 py-1 text-slate-400 hover:text-white transition cursor-pointer text-xs font-mono font-bold"
        >
          +
        </button>
        {zoomScale > 1 && (
          <>
            <span className="text-slate-700">|</span>
            <button 
              onClick={(e) => { e.stopPropagation(); setZoomScale(1); }} 
              className="px-2.5 py-1 text-cyan-400 hover:text-cyan-300 transition cursor-pointer text-xs font-mono font-bold"
            >
              RESET
            </button>
          </>
        )}
      </div>

      {/* Bottom-left floating details overlay */}
      <div className="absolute bottom-6 left-6 max-w-xs sm:max-w-sm bg-[#03030b]/80 backdrop-blur-2xl p-5 rounded-2xl border border-white/10 z-40 select-none hidden md:block">
        <span className="px-2 py-0.5 text-[8px] font-mono font-bold rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 uppercase tracking-widest block mb-2 w-max">
          {cert.category}
        </span>
        <h4 className="text-white text-base font-bold font-display leading-tight mb-1">{cert.title}</h4>
        <p className="text-slate-400 text-xs font-mono mb-2">{displayIssuer}</p>
        <div className="text-[10px] font-mono text-slate-500">
          <span>VERIFICATION STATUS: </span>
          <span className="text-emerald-500 font-bold">VERIFIED</span>
        </div>
      </div>
    </motion.div>
  );
};

// Main Export Component
const CertificateDeck = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCertIndex, setSelectedCertIndex] = useState(null);
  const [lightboxList, setLightboxList] = useState([]);

  const featuredCerts = CERTIFICATES.filter(c => c.featured);

  const handleOpenLightbox = (cert, currentList) => {
    const list = currentList || featuredCerts;
    const index = list.findIndex(c => c.id === cert.id);
    setLightboxList(list);
    setSelectedCertIndex(index !== -1 ? index : 0);
  };

  const handleModalCertClick = (cert, filteredList) => {
    handleOpenLightbox(cert, filteredList);
  };

  // Programmatically stop and start Lenis scroll when modal/lightbox are open to prevent conflicts
  useEffect(() => {
    if (modalOpen || selectedCertIndex !== null) {
      window.lenis?.stop();
      document.body.style.overflow = "hidden"; // browser native backup scroll prevent
    } else {
      window.lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      window.lenis?.start();
      document.body.style.overflow = "";
    };
  }, [modalOpen, selectedCertIndex]);

  return (
    <section id="certificates" className="scroll-mt-28 py-24 px-6 max-w-7xl mx-auto relative select-none">
      
      {/* Background glowing bubbles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full -z-10 animate-pulse-slow" />
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-cyan-500/5 blur-[100px] rounded-full -z-10" />

      {/* Section Header */}
      <div className="mb-16 text-left relative z-10">
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-2"
        >
          05 // Credentials
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white text-4xl md:text-5xl font-black font-display tracking-tight uppercase"
        >
          Certifications
        </motion.h2>
        <p className="text-slate-400 text-sm mt-3 max-w-2xl leading-relaxed">
          Verified certifications, workshops, hackathons, and professional achievements.
        </p>
        <div className="h-[2px] w-20 bg-gradient-to-r from-cyan-400 to-purple-500 mt-5 rounded-full" />
      </div>

      {/* Featured Grid */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.15
            }
          }
        }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch mb-16 relative z-10"
      >
        {featuredCerts.map((cert) => (
          <SpotlightCard
            key={cert.id}
            cert={cert}
            onClick={(c) => handleOpenLightbox(c, featuredCerts)}
          />
        ))}
      </motion.div>

      {/* "VIEW ALL CERTIFICATES" Premium Trigger */}
      <div className="flex justify-center mt-12 relative z-10">
        <button 
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-3 py-4 px-8 rounded-full bg-[#03030b]/60 border border-white/10 hover:border-cyan-400 text-white font-extrabold font-mono text-xs tracking-widest uppercase cursor-pointer transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,242,254,0.15)] shadow-lg overflow-hidden group bg-slate-950/60"
        >
          {/* Shine hover animation */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1000ms] ease-out pointer-events-none" />
          
          <span>VIEW ALL CERTIFICATES</span>
          <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Fullscreen category modal */}
      <AnimatePresence>
        {modalOpen && (
          <CertificationsModal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            onCertClick={handleModalCertClick}
          />
        )}
      </AnimatePresence>

      {/* Cinematic lightbox overlay */}
      <AnimatePresence>
        {selectedCertIndex !== null && (
          <Lightbox
            certList={lightboxList}
            initialIndex={selectedCertIndex}
            onClose={() => setSelectedCertIndex(null)}
          />
        )}
      </AnimatePresence>

    </section>
  );
};

export default CertificateDeck;
