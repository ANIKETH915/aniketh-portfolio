import { lazy, Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import SectionBridge from "@/components/layout/SectionBridge";
import Hero from "@/components/sections/Hero";
import LazySection from "@/components/ui/LazySection";

const AboutBento = lazy(() => import("@/components/sections/AboutBento"));
const SkillsMatrix = lazy(() => import("@/components/sections/SkillsMatrix"));
const Projects = lazy(() => import("@/components/sections/projects/Projects"));
const GithubDashboard = lazy(() => import("@/components/sections/GithubDashboard"));
const ExperienceSection = lazy(() => import("@/components/sections/ExperienceSection"));
const JourneyTimeline = lazy(() => import("@/components/sections/JourneyTimeline"));
const CertificateDeck = lazy(() => import("@/components/sections/CertificateDeck"));
const ResumeSection = lazy(() => import("@/components/sections/ResumeSection"));
const TerminalContact = lazy(() => import("@/components/sections/TerminalContact"));

const ProgressiveFallback = ({ number, title, subtitle, minHeight = "32vh" }) => (
  <section className="scroll-mt-28 section-y px-6 max-w-7xl mx-auto relative overflow-x-hidden opacity-30 select-none pointer-events-none">
    <div className="mb-8 sm:mb-10 text-left animate-pulse">
      <p className="section-eyebrow">{number}</p>
      <h2 className="section-title mt-1">{title}</h2>
      <div className="section-divider" />
      <p className="section-subtitle mt-1 max-w-2xl">{subtitle}</p>
    </div>
    <div
      className="w-full rounded-[24px] border border-white/[0.08] bg-[#111827]/40 backdrop-blur-xl animate-pulse"
      style={{ minHeight }}
    />
  </section>
);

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
        <LazySection id="about" minHeight="45vh" className="section-perf scroll-mt-28">
          <Suspense
            fallback={
              <ProgressiveFallback
                number="01 // About"
                title="Engineer. Builder. Learner."
                subtitle="A concise look at who I am, how I work, and the domains I care about most."
                minHeight="45vh"
              />
            }
          >
            <AboutBento />
          </Suspense>
        </LazySection>
        <SectionBridge />
        <LazySection id="skills" minHeight="50vh" className="section-perf scroll-mt-28">
          <Suspense
            fallback={
              <ProgressiveFallback
                number="02 // Skills"
                title="Technical Arsenal"
                subtitle="A structured stack across languages, product engineering, data, and the tools I ship with every day."
                minHeight="50vh"
              />
            }
          >
            <SkillsMatrix />
          </Suspense>
        </LazySection>
        <SectionBridge />
        <LazySection id="projects" minHeight="60vh" className="section-perf scroll-mt-28">
          <Suspense
            fallback={
              <ProgressiveFallback
                number="03 // Flagship Work"
                title="Built to Ship"
                subtitle="Three production builds—from SaaS and agritech to machine learning—each solving a real problem end to end."
                minHeight="60vh"
              />
            }
          >
            <Projects />
          </Suspense>
        </LazySection>
        <SectionBridge />
        <LazySection id="github" minHeight="45vh" className="section-perf scroll-mt-28">
          <Suspense
            fallback={
              <ProgressiveFallback
                number="04 // Open Source"
                title="GitHub Contributions"
                subtitle="Real-time activity and repositories directly from the GitHub API."
                minHeight="45vh"
              />
            }
          >
            <GithubDashboard />
          </Suspense>
        </LazySection>
        <SectionBridge />
        <LazySection id="experience" minHeight="50vh" className="section-perf scroll-mt-28">
          <Suspense
            fallback={
              <ProgressiveFallback
                number="05 // Experience"
                title="Professional Experience"
                subtitle="Product delivery in a professional setting—full-stack features under real constraints."
                minHeight="50vh"
              />
            }
          >
            <ExperienceSection />
          </Suspense>
        </LazySection>
        <SectionBridge />
        <LazySection id="journey" minHeight="45vh" className="section-perf scroll-mt-28">
          <Suspense
            fallback={
              <ProgressiveFallback
                number="06 // Journey"
                title="My Timeline"
                subtitle="A walk through my academic background and milestones."
                minHeight="45vh"
              />
            }
          >
            <JourneyTimeline />
          </Suspense>
        </LazySection>
        <SectionBridge />
        <LazySection id="certificates" minHeight="55vh" className="section-perf scroll-mt-28">
          <Suspense
            fallback={
              <ProgressiveFallback
                number="07 // Achievements"
                title="Certifications & Credentials"
                subtitle="Verified proof of my technical expertise and continuing education."
                minHeight="55vh"
              />
            }
          >
            <CertificateDeck />
          </Suspense>
        </LazySection>
        <SectionBridge />
        <LazySection id="resume" minHeight="35vh" className="section-perf scroll-mt-28">
          <Suspense
            fallback={
              <ProgressiveFallback
                number="08 // Resume"
                title="Interactive CV"
                subtitle="View, search, or download my comprehensive professional profile."
                minHeight="35vh"
              />
            }
          >
            <ResumeSection />
          </Suspense>
        </LazySection>
        <SectionBridge />
        <LazySection id="contact" minHeight="50vh" className="section-perf scroll-mt-28">
          <Suspense
            fallback={
              <ProgressiveFallback
                number="09 // Contact"
                title="Let's Build Something"
                subtitle="Drop a message via this interactive terminal. Backed by EmailJS."
                minHeight="50vh"
              />
            }
          >
            <TerminalContact />
          </Suspense>
        </LazySection>
      </main>

      <footer className="py-10 sm:py-12 border-t border-white/[0.07] bg-transparent text-center text-xs font-mono text-slate-400 relative z-10">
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
