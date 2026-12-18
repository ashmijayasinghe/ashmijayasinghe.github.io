"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";
import { Poppins } from "next/font/google";
import { useRef } from "react";
import { portfolio, portfolioLabels } from "@/data/portfolio";
import Reveal from "./Reveal";
import TextReveal from "./TextReveal";
import styles from "./Education.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  preload: false,
});

export default function Education() {
  const timeline = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timeline,
    offset: ["start 90%", "end 60%"],
  });

  return (
    <section id="education" aria-labelledby="education-title" className={`${styles.section} ${poppins.className}`}>
      <div className={styles.container}>
        <TextReveal as="h2" id="education-title" className={styles.heading}>
          {portfolioLabels.educationHeading}
        </TextReveal>

        <div ref={timeline} className={styles.timeline}>
          <motion.div
            className={styles.line}
            style={{ scaleY: reducedMotion ? 1 : scrollYProgress }}
            aria-hidden="true"
            data-motion-entry=""
          />
          <ol className={styles.entries}>
            {portfolio.education.map(({ institution, qualification, period, status, subjectsLabel, subjects }, index) => (
              <li key={institution} className={styles.entry}>
                <Reveal className={styles.card} delay={index * 0.08}>
                  <div className={styles.meta}>
                    <span className={styles.period}>{period}</span>
                    {status && <span className={styles.status}>{status}</span>}
                  </div>
                  <h3>{institution}</h3>
                  <p className={styles.qualification}>{qualification}</p>
                  <p className={styles.subjectsLabel}>{subjectsLabel}</p>
                  <ul className={styles.subjects} aria-label={subjectsLabel}>
                    {subjects.map(({ name, grade }) => (
                      <li key={name}>
                        {name}
                        {grade && <> <span className={styles.grade}>{grade}</span></>}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
