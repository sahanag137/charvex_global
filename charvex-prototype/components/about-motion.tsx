"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion"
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

/** Small SVG node dot that fades/scales in along a drawn connector path. */
export function DrawNode({ cx, cy, r = 3, className }: { cx: number; cy: number; r?: number; className?: string }) {
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      fill="currentColor"
      className={cn("cx-reveal", className)}
      variants={{
        hidden: { opacity: 0, scale: 0 },
        show: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE, delay: 0.45 } },
      }}
      style={{ transformOrigin: `${cx}px ${cy}px` }}
    />
  )
}

/** Scroll-scrubbed vertical progress rail that extends cleanly down a section and reverses on scroll up. */
export function ScrollProgressRail({
  children,
  className,
  railClassName,
  fillClassName,
}: MotionProps & { railClassName?: string; fillClassName?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.5"],
  })
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div ref={ref} className={cn("relative pl-6 sm:pl-8", className)}>
      <div
        aria-hidden="true"
        className={cn("absolute bottom-1 left-0 top-1 w-px bg-[#E4E4DF]", railClassName)}
      />
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { scaleY }}
        className={cn(
          "cx-draw absolute bottom-1 left-0 top-1 w-px origin-top bg-[#2563EB]",
          fillClassName
        )}
      />
      {children}
    </div>
  )
}

/** Gentle GPU-only vertical scroll drift wrapper for cards or panels; disabled under prefers-reduced-motion. */
export function ScrollDrift({
  children,
  className,
  offset = 18,
}: MotionProps & { offset?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset * 0.55])

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduceMotion ? undefined : { y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  )
}
