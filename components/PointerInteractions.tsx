"use client";

import { animate, motion, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { portfolioLabels } from "@/data/portfolio";
import useDesktopMotion from "./useDesktopMotion";
import styles from "./Interactions.module.css";

const spring = { stiffness: 320, damping: 30 };
const targetSelector = "[data-magnetic]:not(:disabled), [data-pointer-card]";
const hiddenSelector = "input, textarea, select, [contenteditable]:not([contenteditable='false']), dialog[open], [data-page-transition], [data-preloader-screen]";

type HoverTarget = {
  element: HTMLElement;
  bounds: DOMRect;
  card: boolean;
  x: number;
  y: number;
};

function applyEffect({ element, card, x, y }: HoverTarget, strength = 1) {
  if (card) {
    const distance = Math.hypot(x, y);
    element.style.setProperty("--pointer-tilt", distance
      ? `rotate3d(${y / distance}, ${-x / distance}, 0, ${distance * 6 * strength}deg)`
      : "rotateX(0deg)");
  } else {
    element.style.translate = `${x * 10 * strength}px ${y * 10 * strength}px`;
  }
}

function clearEffect({ element, card }: HoverTarget) {
  element.style.removeProperty(card ? "--pointer-tilt" : "translate");
}

export default function PointerInteractions() {
  const enabled = useDesktopMotion();
  return enabled ? <PointerEffects /> : null;
}

function PointerEffects() {
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const [mode, setMode] = useState<"hidden" | "dot" | "view">("hidden");
  const isView = mode === "view";

  useEffect(() => {
    let active: HoverTarget | undefined;
    let position: { x: number; y: number } | undefined;
    const returning = new Map<HTMLElement, () => void>();

    function release() {
      if (!active) return;
      const target = active;
      active = undefined;
      const animation = animate(1, 0, {
        ...spring,
        type: "spring",
        onUpdate: (strength) => applyEffect(target, Math.min(1, Math.max(0, strength))),
        onComplete: () => {
          clearEffect(target);
          returning.delete(target.element);
        },
      });
      returning.set(target.element, () => {
        animation.stop();
        clearEffect(target);
      });
    }

    function updateTarget(underPointer: Element | null, clientX: number, clientY: number) {
      const element = underPointer?.closest<HTMLElement>(targetSelector);
      if (element !== active?.element) {
        release();
        if (element) {
          returning.get(element)?.();
          returning.delete(element);
          active = {
            element,
            bounds: element.getBoundingClientRect(),
            card: element.hasAttribute("data-pointer-card"),
            x: 0,
            y: 0,
          };
        }
      }

      if (active) {
        const { bounds } = active;
        const dx = (clientX - bounds.left - bounds.width / 2) / Math.max(1, bounds.width / 2);
        const dy = (clientY - bounds.top - bounds.height / 2) / Math.max(1, bounds.height / 2);
        const limit = Math.max(1, Math.hypot(dx, dy));
        active.x = dx / limit;
        active.y = dy / limit;
        applyEffect(active);
      }

      setMode(!underPointer || underPointer.closest(hiddenSelector) ? "hidden" : active?.card ? "view" : "dot");
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      const { clientX, clientY } = event;
      if (!position) {
        x.jump(clientX);
        y.jump(clientY);
      } else {
        x.set(clientX);
        y.set(clientY);
      }
      position = { x: clientX, y: clientY };
      updateTarget(event.target instanceof Element ? event.target : null, clientX, clientY);
    }

    function reset() {
      position = undefined;
      release();
      setMode("hidden");
    }

    function onScroll() {
      if (!position) return;
      if (active) {
        clearEffect(active);
        active.bounds = active.element.getBoundingClientRect();
      }
      updateTarget(document.elementFromPoint(position.x, position.y), position.x, position.y);
    }

    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    document.addEventListener("pointercancel", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", reset);

    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      document.removeEventListener("pointercancel", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", reset);
      if (active) clearEffect(active);
      returning.forEach((stop) => stop());
    };
  }, [x, y]);

  return (
    <motion.div aria-hidden="true" className={styles.cursor} style={{ x, y }} data-pointer-indicator={mode}>
      <motion.div
        className={styles.circle}
        initial={false}
        animate={{ scale: isView ? 1 : 0.1125, backgroundColor: isView ? "#000" : "#8a6f52" }}
        transition={{ scale: { ...spring, type: "spring" }, backgroundColor: { duration: 0.18 } }}
      >
        <motion.span initial={false} animate={{ opacity: isView ? 1 : 0 }} transition={{ duration: 0.14 }}>
          {portfolioLabels.pointerView}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
