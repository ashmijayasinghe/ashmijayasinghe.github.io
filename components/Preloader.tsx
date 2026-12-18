"use client";

import { Noto_Sans_Sinhala, Noto_Sans_Tamil } from "next/font/google";
import { motion } from "motion/react";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { portfolio, portfolioLabels } from "@/data/portfolio";
import styles from "./Preloader.module.css";

const sinhala = Noto_Sans_Sinhala({ weight: "700", subsets: ["sinhala"], display: "swap" });
const tamil = Noto_Sans_Tamil({ weight: "700", subsets: ["tamil"], display: "swap" });
const greetingDuration = 200;
const exitAt = 1600;

export default function Preloader({ fontClassName, onComplete }: { fontClassName: string; onComplete: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const complete = useCallback(() => {
    delete document.documentElement.dataset.portfolioOpening;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const start = document.documentElement.dataset.portfolioOpening;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (!start || preference.matches) {
      complete();
      return;
    }

    const elapsed = performance.now() - Number(start);
    const exit = setTimeout(() => setLeaving(true), Math.max(0, exitAt - elapsed));
    const deadline = setTimeout(complete, Math.max(0, 2350 - elapsed));
    const skipIfReduced = () => {
      if (preference.matches) complete();
    };

    preference.addEventListener("change", skipIfReduced);
    return () => {
      clearTimeout(exit);
      clearTimeout(deadline);
      preference.removeEventListener("change", skipIfReduced);
    };
  }, [complete]);

  return (
    <motion.div
      data-preloader-screen=""
      aria-hidden="true"
      className={`${styles.screen} ${fontClassName}`}
      initial={false}
      animate={{ y: leaving ? "-115%" : "0%" }}
      transition={{ duration: 0.53, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => { if (leaving) complete(); }}
    >
      <div className={styles.messages}>
        {portfolioLabels.openingGreetings.map(({ text, lang }, index) => (
          <span
            key={lang}
            lang={lang}
            className={`${styles.greeting} ${lang === "si" ? sinhala.className : lang === "ta" ? tamil.className : ""}`}
            style={{ "--greeting-delay": `${index * greetingDuration}ms` } as CSSProperties}
          >
            {text}
          </span>
        ))}
        <span className={styles.name}>{portfolio.name}</span>
      </div>
    </motion.div>
  );
}
