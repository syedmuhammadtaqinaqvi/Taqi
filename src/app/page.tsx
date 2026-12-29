import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Finale } from "@/components/Finale";
import { Hero } from "@/components/Hero";
import { MotionRoot } from "@/components/MotionRoot";
import { SectionTone } from "@/components/SectionTone";
import { SelectedWork } from "@/components/SelectedWork";
import { SiteHeader } from "@/components/SiteHeader";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <MotionRoot>
      <SectionTone />
      <SiteHeader />
      <main id="content" className="site-main">
        <Hero />
        <About />
        <SelectedWork />
        <Skills />
        <Experience />
        <Contact />
        <Finale />
      </main>
    </MotionRoot>
  );
}
