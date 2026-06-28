import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutBento from "../components/AboutBento";
import SkillsMatrix from "../components/SkillsMatrix";
import ProjectsPortal from "../components/ProjectsPortal";
import ExperienceSection from "../components/ExperienceSection";
import JourneyTimeline from "../components/JourneyTimeline";
import CertificateDeck from "../components/CertificateDeck";
import TerminalContact from "../components/TerminalContact";

const Home = () => {
  return (
    <>
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <AboutBento />
        <SkillsMatrix />
        <ProjectsPortal />
        <ExperienceSection />
        <JourneyTimeline />
        <CertificateDeck />
        <TerminalContact />
      </main>
      
      {/* Custom footer element */}
      <footer className="py-12 border-t border-white/5 bg-slate-950/40 text-center text-xs font-mono text-slate-500 relative z-10 select-none">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>© {new Date().getFullYear()} ANIKETH M SHRINGESHWAR. All rights reserved.</div>
          <div className="flex gap-4">
            <span className="hover:text-cyan-400 cursor-pointer transition">SECURITY REGISTRY</span>
            <span>//</span>
            <span className="hover:text-cyan-400 cursor-pointer transition">PORTAL COMPILER</span>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;