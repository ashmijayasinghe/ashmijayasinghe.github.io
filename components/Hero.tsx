"use client";

import Image from "next/image";
import { Poppins } from "next/font/google";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useCallback, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { portfolio, portfolioLabels } from "@/data/portfolio";
import Preloader from "./Preloader";
import styles from "./Hero.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: "800",
  display: "swap",
});

const MotionImage = motion.create(Image);
const letterStagger = 0.065;
const letterDuration = 0.46;
const photoDuration = 0.45;
const parallaxSpring = { stiffness: 125, damping: 24 };
const blobs = [
  { className: styles.creamBlob, x: [0, 70, -20, 0], y: [0, -38, 25, 0], duration: 22 },
  { className: styles.tanBlob, x: [0, -60, 30, 0], y: [0, 48, -25, 0], duration: 27 },
  { className: styles.whiteBlob, x: [0, -54, 34, 0], y: [0, -36, 30, 0], duration: 24 },
];

// Positions and type sizes use the reference image's 512 by 302 canvas.
const referenceWidth = 512;
const referenceHeight = 302;
const letterPositions = [
  { x: 112, y: 91, size: 119, rotation: -7 },
  { x: 160, y: 126, size: 85, rotation: -11 },
  { x: 193, y: 86, size: 89, rotation: 36 },
  { x: 260, y: 52, size: 139, rotation: 3, lowercase: true },
  { x: 322, y: 61, size: 76, rotation: 27, lowercase: true },
  { x: 343, y: 116, size: 74, rotation: -10 },
  { x: 392, y: 111, size: 81, rotation: -8 },
  { x: 412, y: 89, size: 85, rotation: 18, lowercase: true },
  { x: 445, y: 116, size: 72, rotation: 7, lowercase: true },
];

export default function Hero({ children }: { children: ReactNode }) {
  const { heroTitle, name, year } = portfolio;
  const reducedMotion = useReducedMotion();
  const [ready, setReady] = useState(false);
  const startCover = useCallback(() => setReady(true), []);
  const overlap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: overlap, offset: ["start end", "start start"] });
  const coverScale = useTransform(scrollYProgress, [0, 0.93], [1, 0.94]);
  const coverDim = useTransform(scrollYProgress, [0, 0.93], [0, 0.28]);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, parallaxSpring);
  const smoothY = useSpring(pointerY, parallaxSpring);
  const lettersX = useTransform(smoothX, [-1, 1], [14, -14]);
  const lettersY = useTransform(smoothY, [-1, 1], [14, -14]);
  const photoX = useTransform(smoothX, [-1, 1], [6, -6]);
  const photoY = useTransform(smoothY, [-1, 1], [6, -6]);
  const portraitDelay = (heroTitle.length - 1) * letterStagger + letterDuration;
  const detailsDelay = portraitDelay + photoDuration;

  function fadeUp(delay: number, distance: number, duration: number) {
    return {
      initial: reducedMotion ? false as const : { opacity: 0, y: distance },
      animate: ready || reducedMotion ? { opacity: 1, y: 0 } : undefined,
      transition: { duration: reducedMotion ? 0 : duration, delay: reducedMotion ? 0 : delay, ease: "easeOut" as const },
    };
  }

  function moveParallax(event: PointerEvent<HTMLElement>) {
    if (!ready || reducedMotion || event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
    const y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
    const length = Math.max(1, Math.hypot(x, y));
    pointerX.set(x / length);
    pointerY.set(y / length);
  }

  function resetParallax() {
    pointerX.set(0);
    pointerY.set(0);
  }

  const cover = (
    <motion.section
      className={`${styles.hero} ${poppins.className}`}
      style={reducedMotion ? undefined : { scale: coverScale }}
      aria-labelledby="hero-title"
      onPointerMove={moveParallax}
      onPointerLeave={resetParallax}
    >
      <div className={styles.background} aria-hidden="true">
        {blobs.map(({ className, x, y, duration }) => (
          <motion.span
            key={className}
            className={`${styles.blob} ${className}`}
            animate={ready && !reducedMotion ? { x, y, scale: [1, 1.13, 0.98, 1] } : { x: 0, y: 0, scale: 1 }}
            transition={ready && !reducedMotion ? { duration, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
          />
        ))}
        <span className={styles.grain} />
      </div>
      <div className={styles.stage}>
        <div className={styles.artwork}>
          <h1 id="hero-title" className={styles.title}>
            <span className="sr-only">{heroTitle}</span>
            <motion.span
              className={styles.letters}
              aria-hidden="true"
              style={reducedMotion ? undefined : { x: lettersX, y: lettersY }}
            >
              {Array.from(heroTitle, (letter, index) => {
                const position = letterPositions[index];

                return (
                  <span
                    key={`${letter}-${index}`}
                    className={styles.letter}
                    style={{
                      left: `${(position.x / referenceWidth) * 100}%`,
                      top: `${(position.y / referenceHeight) * 100}%`,
                      fontSize: `${(position.size / referenceWidth) * 100}cqw`,
                      rotate: `${position.rotation}deg`,
                    }}
                  >
                    <motion.span
                      className="block"
                      data-motion-entry=""
                      initial={reducedMotion ? false : { opacity: 0, y: -30 }}
                      animate={reducedMotion ? { opacity: 1, y: 0 } : ready ? { opacity: [0, 1, 1], y: [-30, 4, 0] } : undefined}
                      transition={reducedMotion ? { duration: 0 } : {
                        duration: letterDuration,
                        delay: index * letterStagger,
                        times: [0, 0.75, 1],
                        ease: "easeOut",
                      }}
                    >
                      {position.lowercase ? letter.toLowerCase() : letter.toUpperCase()}
                    </motion.span>
                  </span>
                );
              })}
            </motion.span>
          </h1>
          <motion.p className={styles.year} data-motion-entry="" {...fadeUp(detailsDelay, 10, 0.4)}>{year}</motion.p>
          <motion.p className={styles.name} data-motion-entry="" {...fadeUp(detailsDelay, 10, 0.4)}>{name}</motion.p>
        </div>

        <motion.div className={styles.portrait} style={reducedMotion ? undefined : { x: photoX, y: photoY }}>
          <MotionImage
            className={styles.portraitImage}
            data-motion-entry=""
            {...fadeUp(portraitDelay, 24, photoDuration)}
            src="/me.png"
            alt={name}
            width={864}
            height={1152}
            preload
          />
        </motion.div>
      </div>
      <a className={styles.scrollCue} href="#about">
        {portfolioLabels.coverScroll}
        <motion.span
          aria-hidden="true"
          className={styles.scrollLine}
          animate={ready && !reducedMotion ? { scaleY: [0.45, 1, 0.45] } : { scaleY: 1 }}
          transition={ready && !reducedMotion ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
        />
      </a>
      <motion.div aria-hidden="true" className={styles.dim} style={{ opacity: reducedMotion ? 0 : coverDim }} />
    </motion.section>
  );

  return (
    <>
      <Preloader fontClassName={poppins.className} onComplete={startCover} />
      <div className={styles.sequence}>
        {cover}
        <div ref={overlap} className={styles.overlap}>
          {children}
        </div>
      </div>
    </>
  );
}
