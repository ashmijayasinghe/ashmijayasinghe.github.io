"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";

const scrollLocks = "dialog[open], [data-page-transition]";

export default function useSmoothScroll() {
  const scroller = useRef<Lenis | null>(null);

  useEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;

    const updateScrollLock = () => {
      if (root.hasAttribute("data-portfolio-opening") || document.querySelector(scrollLocks)) {
        scroller.current?.stop();
      } else {
        scroller.current?.start();
      }
    };

    const updatePreference = () => {
      if (reducedMotion.matches) {
        scroller.current?.destroy();
        scroller.current = null;
      } else if (!scroller.current) {
        scroller.current = new Lenis({ autoRaf: true, prevent: (element) => element.matches("dialog[open]") });
        updateScrollLock();
      }
    };

    const observer = new MutationObserver(updateScrollLock);
    observer.observe(root, {
      subtree: true,
      attributeFilter: ["open", "data-portfolio-opening", "data-page-transition"],
    });
    reducedMotion.addEventListener("change", updatePreference);
    updatePreference();

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", updatePreference);
      scroller.current?.destroy();
      scroller.current = null;
    };
  }, []);

  return scroller;
}
