"use client";
import { Children, isValidElement } from "react";
import { motion, useReducedMotion } from "motion/react";

const ease = [.22, 1, .36, 1] as const;

/** Fades content in when scrolled into view. With `stagger`, each direct child animates in sequence. */
export function Reveal({ children, delay = 0, className, stagger = false }: { children: React.ReactNode; delay?: number; className?: string; stagger?: boolean }) {
  const reduce = useReducedMotion();
  if (!stagger) return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .55, delay, ease }}>{children}</motion.div>;
  return <motion.div className={className} initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: .08 }} variants={{ hidden: {}, show: { transition: { staggerChildren: .06, delayChildren: delay } } }}>
    {Children.toArray(children).map((child, index) => <motion.div key={isValidElement(child) && child.key != null ? child.key : index} className="h-full" variants={{ hidden: { opacity: 0, y: 26, scale: .98 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: .55, ease } } }}>{child}</motion.div>)}
  </motion.div>;
}
