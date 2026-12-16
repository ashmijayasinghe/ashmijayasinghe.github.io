import { portfolio, portfolioLabels } from "@/data/portfolio";

export default function Skills() {
  const categories = Object.keys(portfolioLabels.skillCategories) as (keyof typeof portfolio.skills)[];

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-t border-[#cdb9a3] bg-white font-sans text-black"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 id="skills-title" className="text-[clamp(2.5rem,8vw,5.5rem)] leading-none font-extrabold tracking-tight">
          {portfolioLabels.skills}
        </h2>
        <div className="mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {categories.map((category) => {
            const skills = portfolio.skills[category].filter((skill) => skill !== "TODO");
            if (skills.length === 0) return null;

            return (
              <div key={category} className="border-t border-[#cdb9a3] pt-4">
                <h3 className="text-sm font-bold text-[#8a6f52]">
                  {portfolioLabels.skillCategories[category]}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-[#cdb9a3] bg-[#f6f0e9] px-3 py-1.5 text-sm font-medium"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
