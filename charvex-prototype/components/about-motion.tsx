"use client"

import { motion, type Variants } from "framer-motion"
import { cn } from "@/lib/utils"

const EASE = [0.22, 1, 0.36, 1] as const

interface MotionProps {
  children?: React.ReactNode
  className?: string
}

/**
 * Static trigger wrapper. It never moves itself, so the viewport observer cannot flicker.
 * Replays when the block has fully left the screen and comes back (either direction).
 */
export function Stagger({ children, className, delay = 0 }: MotionProps & { delay?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: "some" }}
      variants={{ hidden: {}, show: { transition: { delayChildren: delay, staggerChildren: 0.09 } } }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** A child of <Stagger>. "rise" fades upward; "icon" is a small fade and scale. */
export function Item({ children, className, kind = "rise" }: MotionProps & { kind?: "rise" | "icon" }) {
  const hidden = kind === "icon" ? { opacity: 0, scale: 0.9 } : { opacity: 0, y: 16 }
  const variants: Variants = {
    hidden: { ...hidden, transition: { duration: 0.25 } },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: EASE, staggerChildren: 0.08, delayChildren: 0.12 } },
  }
  return (
    <motion.div variants={variants} className={cn("cx-reveal", className)}>
      {children}
    </motion.div>
  )
}

/** Thin path that draws itself. Must sit inside an <svg>, under a <Stagger>. */
export function DrawPath({ d, className }: { d: string; className?: string }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      className={cn("cx-draw", className)}
      variants={{
        hidden: { pathLength: 0, opacity: 0 },
        show: { pathLength: 1, opacity: 1, transition: { duration: 1.3, ease: EASE } },
      }}
    />
  )
}
