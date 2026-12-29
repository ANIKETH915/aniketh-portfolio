import { lazy } from "react";
import Backdrop from "@/components/background/Backdrop";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/hero/Hero";
import LazySection from "@/components/ui/LazySection";
import { registerSections } from "@/lib/navigate";

/** [anchor, loader, measured height on phone / tablet / desktop, mood of the background] in page order. */
const SECTIONS = [
  ["about", () => import("@/components/sections/about/AboutSection"), [1008, 746, 733], "pearl"],
  ["skills", () => import("@/components/sections/skills/SkillsSection"), [1200, 1290, 978], "pearl"],
  ["projects", () => import("@/components/sections/projects/Projects"), [560, 610, 760], "dusk"],
  ["experience", () => import("@/components/sections/experience/ExperienceSection"), [950, 814, 774], "apricot"],
  ["certificates", () => import("@/components/sections/certificates/CertificatesSection"), [923, 958, 746], "ink"],
  ["github", () => import("@/components/sections/github/GithubSection"), [915, 760, 778], "ink"],
  ["resume", () => import("@/components/sections/resume/ResumeSection"), [689, 526, 564], "pearl"],
  ["contact", () => import("@/components/sections/contact/ContactSection"), [1290, 1202, 817], "pearl"],
].map(([id, load, heights, mood], i, all) => ({
  id,
  load,
  heights,
  mood,
  /* Neighbours with one mood share it without a break. */
  join: `${all[i - 1]?.[3] === mood ? "flow" : ""} ${all[i + 1]?.[3] === mood ? "" : "last"}`,
  View: lazy(load),
}));

registerSections(SECTIONS.map((s) => s.load));

const Home = () => {
  return (
    <>
      <Backdrop />
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        {SECTIONS.map(({ id, load, heights, mood, join, View }) => (
          <LazySection key={id} id={id} load={load} heights={heights} mood={mood} join={join}>
            <View />
          </LazySection>
        ))}
      </main>
      <Footer />
    </>
  );
};

export default Home;
