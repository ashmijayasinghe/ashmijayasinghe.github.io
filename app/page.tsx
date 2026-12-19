import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Contact, { ContactFooter } from "@/components/Contact";
import Education from "@/components/Education";
import HeroV3 from "@/components/HeroV3";
import Leadership from "@/components/Leadership";
import Marquee from "@/components/Marquee";
import PageTransition from "@/components/PageTransition";
import PointerInteractions from "@/components/PointerInteractions";
import PortfolioNav from "@/components/PortfolioNav";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <PortfolioNav editorial />
      <PageTransition />
      <PointerInteractions />
      <main id="top">
        <HeroV3>
          <About />
        </HeroV3>
        <Skills />
        <Projects />
        <Marquee />
        <Education />
        <Leadership />
        <Certifications />
        <Contact />
      </main>
      <ContactFooter />
    </>
  );
}
