import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Contact, { ContactFooter } from "@/components/Contact";
import Education from "@/components/Education";
import Hero from "@/components/Hero";
import Leadership from "@/components/Leadership";
import PageTransition from "@/components/PageTransition";
import PointerInteractions from "@/components/PointerInteractions";
import PortfolioNav from "@/components/PortfolioNav";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <PortfolioNav />
      <PageTransition />
      <PointerInteractions />
      <main id="top">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Leadership />
        <Certifications />
        <Contact />
      </main>
      <ContactFooter />
    </>
  );
}
