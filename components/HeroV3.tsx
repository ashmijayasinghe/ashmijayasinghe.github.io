"use client";

import Image from "next/image";
import { Poppins } from "next/font/google";
import { LuArrowDownRight, LuGlobe } from "react-icons/lu";
import { animate, motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { Fragment, useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { portfolio, portfolioLabels as labels } from "@/data/portfolio";
import Preloader from "./Preloader";
import { heroV3Font } from "./heroV3Font";
import coverStyles from "./Hero.module.css";
import styles from "./HeroV3.module.css";

const words = portfolio.name.split(" ");
const openingFont = Poppins({ subsets: ["latin"], weight: "800", display: "swap" });
const wordStagger = 0.525;
const entrance = { duration: 0.52, ease: [0.22, 1, 0.36, 1] } as const;
const nameDuration = (words.length - 1) * wordStagger + entrance.duration;
const photoDelay = nameDuration;
const pillDelay = photoDelay + 0.52;

function NameMarquee({ ready, reducedMotion }: { ready: boolean; reducedMotion: boolean }) {
  const [entered, setEntered] = useState(false);
  const name = useRef<HTMLDivElement>(null);
  const unit = useRef<HTMLSpanElement>(null);
  const baseline = useRef<HTMLSpanElement>(null);
  const width = useRef(0);
  const direction = useRef(1);
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (position) => `max(-6vh, ${-Math.max(0, position) * 0.12}px)`);
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 240, damping: 41 });

  useEffect(() => {
    const element = unit.current;
    const marker = baseline.current;
    const viewport = name.current;
    if (!element || !marker || !viewport) return;

    function measure() {
      if (!element || !marker || !viewport) return;
      const bounds = element.getBoundingClientRect();
      width.current = bounds.width;
      const baselineOffset = bounds.bottom - marker.getBoundingClientRect().top;
      viewport.style.setProperty("--name-baseline-offset", `${baselineOffset}px`);
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    const period = width.current;
    if (!ready || !entered || reducedMotion || !period) return;

    const speed = velocity.get();
    if (Math.abs(speed) > 15) direction.current = Math.sign(speed);
    const travel = (25 + Math.min(Math.abs(speed) * 0.28, 460)) * Math.min(delta, 50) / 1000;
    const next = x.get() - direction.current * travel;
    x.set(-(((-next % period) + period) % period));
  });

  return (
    <motion.div ref={name} className={styles.name} aria-hidden="true" style={reducedMotion ? undefined : { y }}>
      <motion.div className={styles.nameTrack} style={reducedMotion ? undefined : { x }}>
        {[0, 1, 2].map((copy) => (
          <span key={copy} ref={copy === 0 ? unit : undefined} className={styles.nameUnit}>
            {entered ? <span className={styles.wordMask}>{portfolio.name}</span> : words.map((word, index) => (
              <Fragment key={index}>
                {index > 0 && " "}
                <span className={styles.wordMask}>
                  <motion.span
                    data-motion-entry=""
                    initial={{ y: "108%" }}
                    animate={ready || reducedMotion ? { y: "0%" } : undefined}
                    transition={reducedMotion ? { duration: 0 } : { ...entrance, delay: index * wordStagger }}
                    onAnimationComplete={copy === 0 && index === words.length - 1 ? () => setEntered(true) : undefined}
                  >
                    {word}
                  </motion.span>
                </span>
              </Fragment>
            ))}
            <span ref={copy === 0 ? baseline : undefined} className={styles.baselineMarker} />
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function HeroV3({ children }: { children: ReactNode }) {
  const reducedMotion = Boolean(useReducedMotion());
  const [ready, setReady] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const startCover = useCallback(() => setReady(true), []);
  const pointerX = useSpring(0, { stiffness: 150, damping: 25 });
  const pointerY = useSpring(0, { stiffness: 150, damping: 25 });
  const globe = useMotionValue(0);

  function movePortrait(event: PointerEvent<HTMLElement>) {
    if (!ready || reducedMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
    const limit = Math.max(1, Math.hypot(x, y));
    pointerX.set(-8 * x / limit);
    pointerY.set(-8 * y / limit);
  }

  function resetPortrait() {
    pointerX.set(0);
    pointerY.set(0);
  }

  function spinGlobe() {
    if (reducedMotion) return;
    globe.jump(0);
    animate(globe, 360, { duration: 0.68, ease: "easeInOut" });
  }

  const start = ready || reducedMotion;

  return (
    <>
      <Preloader fontClassName={openingFont.className} onComplete={startCover} />
      <div className={styles.sequence}>
        <section
          data-hero-v3=""
          data-hero-nav-ready={showNav ? "" : undefined}
          aria-labelledby="hero-title"
          className={`${styles.cover} ${styles.theme} ${heroV3Font.variable}`}
          onPointerMove={movePortrait}
          onPointerLeave={resetPortrait}
        >
          <h1 className="sr-only" id="hero-title">{portfolio.name}, {labels.editorialRoleAccessible}</h1>
          <div className={coverStyles.grain} aria-hidden="true" />
          <motion.div className={styles.portraitPosition} style={reducedMotion ? undefined : { x: pointerX, y: pointerY }}>
            <motion.div
              className={styles.portrait}
              data-motion-entry=""
              initial={{ opacity: 0, y: 22 }}
              animate={start ? { opacity: 1, y: 0 } : undefined}
              transition={reducedMotion ? { duration: 0 } : { ...entrance, delay: photoDelay }}
            >
              <Image src="/me.webp" width={864} height={1152} alt={portfolio.name} preload />
            </motion.div>
          </motion.div>
          <NameMarquee ready={ready} reducedMotion={reducedMotion} />
          <div className={styles.details}>
            <motion.div
              className={styles.location}
              data-motion-entry=""
              initial={{ x: "-100%", opacity: 0 }}
              animate={start ? { x: "0%", opacity: 1 } : undefined}
              transition={reducedMotion ? { duration: 0 } : { ...entrance, delay: pillDelay }}
              onAnimationComplete={() => { if (start) setShowNav(true); }}
              onHoverStart={spinGlobe}
            >
              <span>{labels.editorialLocation.map((line) => <span className={styles.line} key={line}>{line}</span>)}</span>
              <motion.span aria-hidden="true" className={styles.globe} style={{ rotate: globe }}>
                <LuGlobe />
              </motion.span>
            </motion.div>
            <motion.p
              className={styles.role}
              data-motion-entry=""
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={showNav || reducedMotion ? { opacity: 1 } : undefined}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.4 }}
            >
              <LuArrowDownRight />
              {labels.editorialRole.map((line) => <span className={styles.line} key={line}>{line}</span>)}
            </motion.p>
          </div>
        </section>
        <div data-hero-v3-end="" className={coverStyles.overlap}>{children}</div>
      </div>
    </>
  );
}
