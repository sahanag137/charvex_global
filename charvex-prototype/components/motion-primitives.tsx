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
}

export function Reveal({ children, delay = 0, y = 24, className, style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

interface SectionIntroProps {
  eyebrow: string
  title: string
  description?: string
  rightSlot?: React.ReactNode
  dark?: boolean
  className?: string
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  rightSlot,
  dark = false,
  className,
}: SectionIntroProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })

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
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="eyebrow-mono"
          style={{ color: dark ? "#38BDF8" : "#2563EB" }}
        >
          {eyebrow}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="display-section"
          style={{ color: dark ? "#FFFFFF" : "#111318" }}
        >
          {title}
        </motion.h2>
      </div>

      <div className="lg:col-span-5 flex flex-col lg:items-end justify-end gap-4">
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.12 }}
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
