import About from "@/components/About";
import Hero from "@/components/Hero";
import PortfolioNav from "@/components/PortfolioNav";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <PortfolioNav />
      <main id="top">
        <Hero />
        <About />
        <Skills />
        <Projects />
      </main>
    </>
  );
}
