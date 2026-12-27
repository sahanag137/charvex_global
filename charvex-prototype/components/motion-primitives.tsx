"use client"

import { Fragment, useRef } from "react"
import { motion, useInView, useReducedMotion, MotionConfig, type Variants } from "framer-motion"
import { cn } from "@/lib/utils"

const EASE = [0.22, 1, 0.36, 1] as const

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

/* ------------------------------------------------------------------
   Reveal: fade-up on entering the viewport (unchanged)
   ------------------------------------------------------------------ */

interface RevealProps {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
  style?: React.CSSProperties
}

export function Reveal({ children, delay = 0, y = 24, className, style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: EASE }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

/* ------------------------------------------------------------------
   MaskHeading: editorial masked reveal, word by word.
   Each word rises out of its own mask. The text stays real text, so
   screen readers, search engines and copy/paste are unaffected.
   ------------------------------------------------------------------ */

interface MaskHeadingProps {
  children: string
  as?: "h1" | "h2" | "h3" | "p"
  className?: string
  style?: React.CSSProperties
  delay?: number
  stagger?: number
}

export function MaskHeading({
  children,
  as: Tag = "h2",
  className,
  style,
  delay = 0,
  stagger = 0.055,
}: MaskHeadingProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const words = children.split(" ")

  return (
    <Tag ref={ref as React.RefObject<never>} className={className} style={style}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {/* The mask is padded and pulled back with negative margins so descenders and accents are never cut off. */}
          <span className="-mb-[0.18em] -mt-[0.08em] inline-block overflow-hidden pb-[0.18em] pt-[0.08em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "112%" }}
              animate={inView ? { y: "0%" } : {}}
              transition={{ duration: 0.75, delay: delay + i * stagger, ease: EASE }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  )
}

/* ------------------------------------------------------------------
   Stagger / StaggerItem: coordinated reveals for paragraphs, lists, cards
   ------------------------------------------------------------------ */

interface StaggerProps {
  children: React.ReactNode
  className?: string
  stagger?: number
  delay?: number
}

export function Stagger({ children, className, stagger = 0.1, delay = 0 }: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const variants: Variants = {
    hide: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }

  return (
    <motion.div
      ref={ref}
      initial="hide"
      animate={inView ? "show" : "hide"}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
  y = 18,
}: {
  children: React.ReactNode
  className?: string
  y?: number
}) {
  const variants: Variants = {
    hide: { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  }
  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  )
}

/* ------------------------------------------------------------------
   ImageReveal: mask wipe with a slight settle-in zoom.
   The mask extends 10% past the edges so shadows are never clipped.
   ------------------------------------------------------------------ */

export function ImageReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  const reduce = useReducedMotion()

  if (reduce) return <div className={className}>{children}</div>

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
        animate={inView ? { clipPath: "inset(-10% -10% -10% -10%)" } : {}}
        transition={{ duration: 0.95, delay, ease: EASE }}
      >
        <motion.div
          initial={{ scale: 1.06 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 1.3, delay, ease: EASE }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  )
}

/* ------------------------------------------------------------------
   DrawLine: a thin line that draws itself once when it enters view
   ------------------------------------------------------------------ */

export function DrawLine({
  className,
  delay = 0,
  duration = 0.9,
  vertical = false,
}: {
  className?: string
  delay?: number
  duration?: number
  vertical?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
      animate={inView ? (vertical ? { scaleY: 1 } : { scaleX: 1 }) : {}}
      transition={{ duration, delay, ease: EASE }}
      className={cn(vertical ? "origin-top" : "origin-left", "bg-[#2563EB]", className)}
    />
  )
}

/* ------------------------------------------------------------------
   MarkerDot: location marker that scales in, then pulses once
   ------------------------------------------------------------------ */

export function MarkerDot({ delay = 0, className }: { delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })

  return (
    <span ref={ref} aria-hidden="true" className={cn("relative inline-flex h-2.5 w-2.5", className)}>
      {inView && (
        <span
          className="marker-pulse absolute inset-0 rounded-full bg-[#2563EB]/45"
          style={{ animationDelay: `${delay + 0.45}s` }}
        />
      )}
      <motion.span
        className="relative h-2.5 w-2.5 rounded-full bg-[#2563EB] ring-2 ring-white"
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay, ease: EASE }}
      />
    </span>
  )
}

/* ------------------------------------------------------------------
   ScrollRule: thin divider rule drawn smoothly on scroll (used by About)
   ------------------------------------------------------------------ */

interface ScrollRuleProps {
  className?: string
  origin?: "left" | "center" | "right"
  delay?: number
}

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

/* ------------------------------------------------------------------
   SectionIntro: eyebrow + masked heading + description (props unchanged)
   ------------------------------------------------------------------ */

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
          className="eyebrow-mono"
          style={{ color: dark ? "#38BDF8" : "#2563EB" }}
        >
          {eyebrow}
        </motion.div>

        <MaskHeading
          as="h2"
          delay={0.06}
          className="display-section"
          style={{ color: dark ? "#FFFFFF" : "#111318" }}
        >
          {title}
        </MaskHeading>
      </div>

      <div className="lg:col-span-5 flex flex-col lg:items-end justify-end gap-4">
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : out(14)}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-[1.0625rem] leading-relaxed lg:text-right max-w-md"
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
