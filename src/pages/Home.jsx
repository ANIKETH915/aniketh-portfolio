import Navbar from "@/components/layout/Navbar";
import SectionBridge from "@/components/layout/SectionBridge";
import Hero from "@/components/sections/Hero";
import AboutBento from "@/components/sections/AboutBento";
import SkillsMatrix from "@/components/sections/SkillsMatrix";
import Projects from "@/components/sections/projects/Projects";
import GithubDashboard from "@/components/sections/GithubDashboard";
import ExperienceSection from "@/components/sections/ExperienceSection";
import JourneyTimeline from "@/components/sections/JourneyTimeline";
import CertificateDeck from "@/components/sections/CertificateDeck";
import ResumeSection from "@/components/sections/ResumeSection";
import TerminalContact from "@/components/sections/TerminalContact";

const Home = () => {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10060] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#111827] focus:text-white focus:border focus:border-[#00D4FF]/40 focus:outline-none"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero />
        <SectionBridge />
        <AboutBento />
        <SectionBridge />
        <SkillsMatrix />
        <SectionBridge />
        <Projects />
        <SectionBridge />
        <GithubDashboard />
        <SectionBridge />
        <ExperienceSection />
        <SectionBridge />
        <JourneyTimeline />
        <SectionBridge />
        <CertificateDeck />
        <SectionBridge />
        <ResumeSection />
        <SectionBridge />
        <TerminalContact />
      </main>

      <footer className="py-10 sm:py-12 border-t border-white/[0.07] bg-transparent text-center text-xs font-mono text-slate-500 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-5">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <span className="text-white/80 font-display font-semibold tracking-tight">
              Aniketh<span className="text-[#00D4FF]">.dev</span>
            </span>
            <span className="hidden sm:inline text-white/15">|</span>
            <span>© {new Date().getFullYear()} Aniketh M Shringeshwar</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/ANIKETH915"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-[#00D4FF] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 rounded"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/aniketh-shringeshwar123/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-[#00D4FF] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 rounded"
            >
              LinkedIn
            </a>
            <a
              href="mailto:anikethbhat710@gmail.com"
              className="text-slate-400 hover:text-[#00D4FF] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]/50 rounded"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;
