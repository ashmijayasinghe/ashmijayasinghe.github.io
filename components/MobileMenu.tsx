"use client";

import { motion, useReducedMotion } from "motion/react";
import { Poppins } from "next/font/google";
import { useEffect, useId, useRef, useState } from "react";
import { portfolio, portfolioLabels } from "@/data/portfolio";
import styles from "./MobileMenu.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  preload: false,
});

const buttonClass = "inline-grid size-11 shrink-0 place-items-center rounded-full border border-[#8a6f52] text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8a6f52]";
const linkClass = "rounded-sm hover:text-[#8a6f52] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a6f52]";

type MobileMenuProps = {
  sections: ReadonlyArray<{ id: string; label: string }>;
  activeSection: string;
  brand?: string;
};

export default function MobileMenu({ sections, activeSection, brand }: MobileMenuProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialogId = useId();
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const desktop = matchMedia("(min-width: 48rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function openMenu() {
    dialog.current?.showModal();
    setOpen(true);
    closeButton.current?.focus();
  }

  const { email, linkedin, github } = portfolio.contact;

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={dialogId}
        className={`${buttonClass} md:hidden`}
        onClick={openMenu}
      >
        {open ? portfolioLabels.navClose : portfolioLabels.navMenu}
      </button>
      <dialog
        ref={dialog}
        id={dialogId}
        data-mobile-menu
        aria-label={portfolioLabels.navigation}
        className={`${styles.menu} ${poppins.className}`}
        onClose={() => setOpen(false)}
      >
        <div className="flex h-[var(--nav-height)] shrink-0 items-center justify-between px-3 sm:px-8">
          <a href="#top" className={`${linkClass} text-xs ${brand ? "font-medium" : "font-bold tracking-wide uppercase"}`}>{brand ?? portfolio.name}</a>
          <button ref={closeButton} type="button" className={buttonClass} onClick={() => dialog.current?.close()}>
            {portfolioLabels.navClose}
          </button>
        </div>
        <ul className={styles.links}>
          {open && sections.map(({ id, label }, index) => (
            <motion.li
              key={id}
              initial={reducedMotion ? false : { opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.3, delay: index * 0.055 }}
            >
              <a
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                className={`${linkClass} inline-block aria-[current=location]:text-[#8a6f52]`}
              >
                {label}
              </a>
            </motion.li>
          ))}
        </ul>
        <div className={styles.contact}>
          <a href={`mailto:${email}`} className={linkClass}>{email}</a>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-block`} data-magnetic>{portfolioLabels.contactLinkedIn}</a>
            <a href={github} target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-block`} data-magnetic>{portfolioLabels.contactGitHub}</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
