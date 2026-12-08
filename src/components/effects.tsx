"use client";
import { useEffect } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll(); const reduce = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: .3 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary/70" style={{ scaleX: reduce ? scrollYProgress : scaleX }} />;
}

/** Feeds the pointer position to whichever `.card` is hovered, for its highlight. */
export function CardSpotlight() {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element).closest?.<HTMLElement>(".card");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - box.left}px`);
      card.style.setProperty("--my", `${event.clientY - box.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
