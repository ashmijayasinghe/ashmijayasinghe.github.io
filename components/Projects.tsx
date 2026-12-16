import { portfolioLabels } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-[#f8f5f1] font-sans text-black">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 id="projects-title" className="text-2xl font-bold tracking-tight">
          {portfolioLabels.projectsComingSoon}
        </h2>
      </div>
    </section>
  );
}
