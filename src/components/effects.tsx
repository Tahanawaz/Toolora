"use client";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect } from "react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll(); const reduce = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: .3 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-linear-to-r from-blue-500 via-indigo-500 to-fuchsia-500" style={{ scaleX: reduce ? scrollYProgress : scaleX }} />;
}

/** Feeds the cursor position to `.premium-card` elements so their spotlight follows the pointer. */
export function PointerSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    function move(event: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const card = (event.target as Element | null)?.closest?.<HTMLElement>(".premium-card"); if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`); card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    }
    document.addEventListener("pointermove", move, { passive: true });
    return () => { document.removeEventListener("pointermove", move); cancelAnimationFrame(frame); };
  }, []);
  return null;
}
