"use client";

import { useAnimate } from "motion/react";
import { Poppins } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { portfolio, portfolioLabels } from "@/data/portfolio";
import useSmoothScroll from "./useSmoothScroll";
import styles from "./PageTransition.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  preload: false,
});

export default function PageTransition() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const scroller = useSmoothScroll();
  const busy = useRef(false);
  const [label, setLabel] = useState<string>();

  useEffect(() => {
    async function transitionTo(target: HTMLElement, sectionName: string) {
      const scrollToSection = (behavior: ScrollBehavior) => {
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        if (behavior === "instant" && scroller.current) {
          scroller.current.scrollTo(target, { immediate: true, force: true });
        } else {
          target.scrollIntoView({ block: "start", behavior });
        }
      };

      if (matchMedia("(prefers-reduced-motion: reduce)").matches || !scope.current) {
        scrollToSection("smooth");
        return;
      }

      busy.current = true;
      setLabel(sectionName);

      try {
        await animate(scope.current, { y: ["115%", "0%"] }, { duration: 0.5, ease: "easeInOut" });
        scrollToSection("instant");
        await animate(scope.current, { y: ["0%", "-115%"] }, { duration: 0.5, ease: "easeInOut" });
      } catch {
        scrollToSection("instant");
      } finally {
        setLabel(undefined);
        busy.current = false;
      }
    }

    function handleClick(event: MouseEvent) {
      if (busy.current) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element)) return;

      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

      const url = new URL(link.href);
      if (!url.hash || url.origin !== location.origin || url.pathname !== location.pathname ||
          url.search !== location.search) return;

      let id: string;
      try {
        id = decodeURIComponent(url.hash.slice(1));
      } catch {
        return;
      }

      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
      link.closest<HTMLDialogElement>("dialog[data-mobile-menu][open]")?.close();

      const sectionLabel = portfolioLabels[id as keyof typeof portfolioLabels];
      const heading = target.querySelector("h1, h2, h3")?.textContent?.trim();
      const sectionName = id === "top" ? portfolio.heroTitle :
        (typeof sectionLabel === "string" ? sectionLabel : heading || link.textContent?.trim() || id);

      void transitionTo(target, sectionName);
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [animate, scope, scroller]);

  return (
    <div aria-hidden="true" className={styles.overlay} data-page-transition={label ? "" : undefined}>
      <div ref={scope} className={styles.panel}>
        <span className={`${styles.label} ${poppins.className}`}>{label}<span className={styles.dot} /></span>
      </div>
    </div>
  );
}
