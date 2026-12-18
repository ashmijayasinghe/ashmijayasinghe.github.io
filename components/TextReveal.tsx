"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import useDesktopMotion from "./useDesktopMotion";
import styles from "./Interactions.module.css";

type Line = { top: number; text: string };

function getLines(source: HTMLSpanElement): Line[] {
  const node = source.firstChild;
  if (!(node instanceof Text)) return [];

  const range = document.createRange();
  const breaks: { start: number; top: number }[] = [];
  for (const word of node.data.matchAll(/\S+/g)) {
    range.setStart(node, word.index);
    range.setEnd(node, word.index + word[0].length);
    const rect = range.getClientRects()[0];
    if (rect && rect.top !== breaks.at(-1)?.top) {
      breaks.push({ start: word.index, top: rect.top });
    }
  }

  return breaks.map(({ start, top }, index) => ({
    top: top - breaks[0].top,
    text: node.data.slice(start, breaks[index + 1]?.start).trimEnd(),
  }));
}

type TextRevealProps = {
  as: "h2" | "p";
  id?: string;
  className?: string;
  children: string;
};

export default function TextReveal({ as: Tag, id, className, children }: TextRevealProps) {
  const source = useRef<HTMLSpanElement>(null);
  const enabled = useDesktopMotion();
  const [lines, setLines] = useState<Line[] | null>();
  const played = useRef(false);

  useEffect(() => {
    if (!enabled || played.current || !source.current) return;

    const element = source.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const measured = getLines(element);
      played.current = true;
      setLines(measured.length ? measured : null);
      observer.disconnect();
    }, { threshold: 0.2 });

    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled]);

  const pending = enabled && lines !== null;

  return (
    <Tag id={id} className={`${className ?? ""} ${styles.text}`} data-text-reveal>
      <span ref={source} className={`${styles.source} ${pending ? styles.pending : ""}`}>{children}</span>
      {lines?.map(({ top, text }, index) => (
        <span key={top} aria-hidden="true" className={styles.line} style={{ top }}>
          <motion.span
            className={styles.lineText}
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.48, delay: index * 0.075, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={index === lines.length - 1 ? () => setLines(null) : undefined}
          >
            {text}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
