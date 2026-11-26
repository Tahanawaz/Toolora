"use client";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll(); const reduce = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: .3 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary/70" style={{ scaleX: reduce ? scrollYProgress : scaleX }} />;
}
