"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const elements = { div: motion.div, li: motion.li, h2: motion.h2, p: motion.p };

type RevealProps = {
  as?: keyof typeof elements;
  id?: string;
  className?: string;
  children: ReactNode;
  delay?: number;
  lift?: boolean;
  tilt?: boolean;
};

export default function Reveal({ as = "div", id, className, children, delay = 0, lift, tilt }: RevealProps) {
  const reducedMotion = useReducedMotion();
  const Element = elements[as];

  return (
    <Element
      id={id}
      className={className}
      data-motion-entry=""
      data-pointer-card={tilt ? "" : undefined}
      transformTemplate={tilt ? (_, transform) =>
        `${transform === "none" ? "" : transform} perspective(850px) var(--pointer-tilt, rotateX(0deg))` : undefined}
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : delay, ease: "easeOut" }}
      whileHover={lift && !reducedMotion ? { y: -4, transition: { duration: 0.18, delay: 0 } } : undefined}
    >
      {children}
    </Element>
  );
}
