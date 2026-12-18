"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { portfolio, portfolioLabels, visibleCertifications, visibleLeadership } from "@/data/portfolio";
import MobileMenu from "./MobileMenu";

const hasCertifications = visibleCertifications.length > 0;
const sections = (["about", "skills", "projects", "education", "leadership", "certifications", "contact"] as const)
  .filter((section) => section !== "certifications" || hasCertifications)
  .filter((section) => section !== "leadership" || visibleLeadership.length > 0);
const menuSections = sections.map((id) => ({ id, label: portfolioLabels[id] }));

export default function PortfolioNav() {
  const [activeSection, setActiveSection] = useState<(typeof sections)[number] | "top">("top");
  const reducedMotion = useReducedMotion();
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

  const activeUnderline = (
    <motion.span
      aria-hidden="true"
      layoutId={reducedMotion ? undefined : "portfolio-nav-underline"}
      transition={{ layout: { duration: 0.28, ease: "easeOut" } }}
      className="pointer-events-none absolute inset-x-0 bottom-1 hidden h-px bg-[#8a6f52] md:block"
    />
  );

  return (
    <nav
      aria-label={portfolioLabels.navigation}
      className="sticky top-0 z-10 h-[var(--nav-height)] border-b border-[#cdb9a3] bg-white font-sans text-black"
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-1 px-3 sm:gap-2 sm:px-8">
        <a
          href="#top"
          aria-current={activeSection === "top" ? "location" : undefined}
          className="relative inline-flex min-h-11 shrink-0 items-center rounded-sm text-xs font-extrabold tracking-wide uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-[#8a6f52] aria-[current=location]:text-[#8a6f52] sm:text-sm"
        >
          {portfolio.name}
          {activeSection === "top" && activeUnderline}
        </a>
        <ul className="hidden shrink-0 items-center gap-3 whitespace-nowrap md:flex lg:gap-6">
          {sections.map((section) => (
            <li key={section}>
              <a
                href={`#${section}`}
                aria-current={activeSection === section ? "location" : undefined}
                className="relative inline-flex min-h-11 items-center rounded-sm text-xs font-semibold hover:text-[#8a6f52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-[#8a6f52] aria-[current=location]:text-[#8a6f52] lg:text-sm"
              >
                {portfolioLabels[section]}
                {activeSection === section && activeUnderline}
              </a>
            </li>
          ))}
        </ul>
        <MobileMenu sections={menuSections} activeSection={activeSection} />
      </div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left bg-[#8a6f52]"
        style={{ scaleX: scrollYProgress }}
      />
    </nav>
  );
}
