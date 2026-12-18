"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { portfolio, portfolioLabels, visibleCertifications, visibleLeadership } from "@/data/portfolio";

const hasCertifications = visibleCertifications.length > 0;
const sections = (["about", "skills", "projects", "education", "leadership", "certifications", "contact"] as const)
  .filter((section) => section !== "certifications" || hasCertifications)
  .filter((section) => section !== "leadership" || visibleLeadership.length > 0);
const compactNav = sections.length > 4;

export default function PortfolioNav() {
  const [activeSection, setActiveSection] = useState<(typeof sections)[number] | "top">("top");
  const linkRow = useRef<HTMLUListElement>(null);
  const { scrollY, scrollYProgress } = useScroll({ trackContentSize: true });

  function updateActiveSection() {
    const readingLine = Math.min(window.innerHeight * 0.25, 160);
    const current = sections.findLast((section) => {
      const target = document.getElementById(section);
      return target && target.getBoundingClientRect().top <= readingLine;
    });
    setActiveSection(current ?? "top");
  }

  useMotionValueEvent(scrollY, "change", updateActiveSection);

  useEffect(() => {
    const frame = requestAnimationFrame(updateActiveSection);
    window.addEventListener("resize", updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    const row = linkRow.current;
    const current = row?.querySelector('[aria-current="location"]');
    if (!row || !current || row.scrollWidth <= row.clientWidth) return;

    const rowBounds = row.getBoundingClientRect();
    const linkBounds = current.getBoundingClientRect();
    if (linkBounds.right > rowBounds.right) row.scrollLeft += linkBounds.right - rowBounds.right;
    if (linkBounds.left < rowBounds.left) row.scrollLeft -= rowBounds.left - linkBounds.left;
  }, [activeSection]);

  return (
    <nav
      aria-label={portfolioLabels.navigation}
      className="sticky top-0 z-10 h-[var(--nav-height)] border-b border-[#cdb9a3] bg-white font-sans text-black"
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-1 px-3 sm:gap-2 sm:px-8">
        <a
          href="#top"
          aria-label={compactNav ? portfolio.name : undefined}
          aria-current={activeSection === "top" ? "location" : undefined}
          className="inline-flex min-h-11 items-center rounded-sm text-xs font-extrabold tracking-wide uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-[#8a6f52] aria-[current=location]:text-[#8a6f52] sm:text-sm"
        >
          {compactNav ? (
            <>
              <span className="sm:hidden">{portfolio.name.split(" ")[0]}</span>
              <span className="hidden sm:inline">{portfolio.name}</span>
            </>
          ) : portfolio.name}
        </a>
        <ul ref={linkRow} className={compactNav
          ? "flex min-w-0 overflow-x-auto px-1 py-1 whitespace-nowrap [scrollbar-width:none] sm:gap-3"
          : "flex shrink-0 sm:gap-3"}
        >
          {sections.map((section) => (
            <li key={section}>
              <a
                href={`#${section}`}
                aria-current={activeSection === section ? "location" : undefined}
                className={`inline-flex min-h-11 items-center rounded-sm text-xs font-semibold hover:text-[#8a6f52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-[#8a6f52] aria-[current=location]:text-[#8a6f52] aria-[current=location]:underline aria-[current=location]:underline-offset-4 sm:px-2 sm:text-sm ${compactNav ? "px-1 max-[359px]:text-[11px]" : "px-1.5"}`}
              >
                {portfolioLabels[section]}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left bg-[#8a6f52]"
        style={{ scaleX: scrollYProgress }}
      />
    </nav>
  );
}
