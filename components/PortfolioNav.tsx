import { portfolio, portfolioLabels } from "@/data/portfolio";

const sections = ["about", "skills", "projects", "contact"] as const;

export default function PortfolioNav() {
  return (
    <nav
      aria-label={portfolioLabels.navigation}
      className="sticky top-0 z-10 h-[var(--nav-height)] border-b border-[#cdb9a3] bg-white font-sans text-black"
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-1 px-3 sm:gap-2 sm:px-8">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center rounded-sm text-xs font-extrabold tracking-wide uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-[#8a6f52] sm:text-sm"
        >
          {portfolio.name}
        </a>
        <ul className="flex shrink-0 sm:gap-3">
          {sections.map((section) => (
            <li key={section}>
              <a
                href={`#${section}`}
                className="inline-flex min-h-11 items-center rounded-sm px-1.5 text-xs font-semibold hover:text-[#8a6f52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-[#8a6f52] sm:px-2 sm:text-sm"
              >
                {portfolioLabels[section]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
