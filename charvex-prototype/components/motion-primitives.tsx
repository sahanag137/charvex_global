"use client"

import { useRef } from "react"
import { motion, useInView, MotionConfig } from "framer-motion"
import { cn } from "@/lib/utils"

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

interface RevealProps {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
  style?: React.CSSProperties
  /** Replay the reveal each time the block re-enters the viewport. */
  replay?: boolean
}

export function Reveal({ children, delay = 0, y = 24, className, style, replay = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: !replay, margin: replay ? "0px" : "-40px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : replay ? { opacity: 0, y } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn("cx-reveal", className)}
      style={style}
    >
      {children}
    </motion.div>
  )
}

interface ScrollRuleProps {
  className?: string
  origin?: "left" | "center" | "right"
  delay?: number
}

/** Thin divider rule that draws smoothly on scroll and reverses naturally when leaving view. */
export function ScrollRule({ className, origin = "left", delay = 0 }: ScrollRuleProps) {
  const originClass =
    origin === "center" ? "origin-center" : origin === "right" ? "origin-right" : "origin-left"

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.35 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: false, amount: "some" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn("cx-draw h-px w-full bg-[#E4E4DF]", originClass, className)}
    />
  )
}

interface SectionIntroProps {
  eyebrow: string
  title: string
  description?: string
  rightSlot?: React.ReactNode
  dark?: boolean
  className?: string
  /** Replay the reveal each time the block re-enters the viewport. */
  replay?: boolean
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  rightSlot,
  dark = false,
  className,
  replay = false,
}: SectionIntroProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: !replay, margin: replay ? "0px" : "-40px" })
  // Hidden state used when a replaying block leaves the screen.
  const out = (y: number) => (replay ? { opacity: 0, y } : {})

  return (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-12",
        className
      )}
    >
      <div className="lg:col-span-7 space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : out(8)}
          transition={{ duration: 0.4 }}
          className="cx-reveal eyebrow-mono"
          style={{ color: dark ? "#38BDF8" : "#2563EB" }}
        >
          {eyebrow}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : out(18)}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="cx-reveal display-section"
          style={{ color: dark ? "#FFFFFF" : "#111318" }}
        >
          {title}
        </motion.h2>
      </div>

      <div className="lg:col-span-5 flex flex-col lg:items-end justify-end gap-4">
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : out(14)}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="cx-reveal text-base sm:text-[1.0625rem] leading-relaxed lg:text-right max-w-md"
            style={{ color: dark ? "rgba(255,255,255,0.68)" : "#525866" }}
          >
            {description}
          </motion.p>
        )}
        {rightSlot}
      </div>
    </div>
  )
}
