"use client"

import { useRef, type ReactNode } from "react"
import Link from "next/link"
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import { ArrowLeft } from "lucide-react"

/**
 * Shared animation system for all six individual service detail pages.
 * Keeps timing, easing, entrance choreography, and hover physics uniform.
 */
export const SERVICE_MOTION_EASE = [0.22, 1, 0.36, 1] as const
export const SERVICE_MOTION_DURATION = 0.56

export function ServiceReadingProgress() {
  const reduceMotion = !!useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  if (reduceMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "left" }}
      className="fixed inset-x-0 top-0 z-[55] h-[2.5px] bg-[#2563EB] pointer-events-none"
    />
  )
}

export function ServiceBackLink() {
  const reduceMotion = !!useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.42, ease: SERVICE_MOTION_EASE }}
      className="inline-flex"
    >
      <Link
        href="/services#all-services"
        aria-label="Back to Services"
        title="Back to Services"
        className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D8D8D2] bg-white text-[#111318] shadow-[0_6px_18px_rgba(17,19,24,0.06)] transition-[border-color,color,box-shadow] duration-200 hover:border-[#2563EB] hover:text-[#2563EB] hover:shadow-[0_10px_24px_rgba(37,99,235,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5F1]"
      >
        <ArrowLeft
          size={18}
          className="transition-transform duration-200 group-hover:-translate-x-0.5"
        />
      </Link>
    </motion.div>
  )
}

export function ServiceHeroMotion({
  title,
  headline,
  description,
}: {
  title: string
  headline: string
  description: string
}) {
  const reduceMotion = !!useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 26])

  return (
    <motion.div
      ref={ref}
      style={reduceMotion ? undefined : { y: parallaxY }}
      className="max-w-4xl space-y-5"
    >
      <motion.h1
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : SERVICE_MOTION_DURATION,
          delay: reduceMotion ? 0 : 0.06,
          ease: SERVICE_MOTION_EASE,
        }}
        className="font-display font-bold text-[#111318] tracking-[-0.03em] leading-[1.06] text-4xl sm:text-5xl lg:text-6xl"
      >
        {title}
      </motion.h1>

      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 0.72,
          delay: reduceMotion ? 0 : 0.16,
          ease: SERVICE_MOTION_EASE,
        }}
        className="h-[2px] w-24 origin-left rounded-full bg-[#2563EB]"
      />

      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : SERVICE_MOTION_DURATION,
          delay: reduceMotion ? 0 : 0.18,
          ease: SERVICE_MOTION_EASE,
        }}
        className="font-display text-xl sm:text-2xl font-semibold text-[#111318] leading-snug"
      >
        {headline}
      </motion.p>

      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : SERVICE_MOTION_DURATION,
          delay: reduceMotion ? 0 : 0.28,
          ease: SERVICE_MOTION_EASE,
        }}
        className="text-base sm:text-lg text-[#525866] leading-relaxed max-w-3xl"
      >
        {description}
      </motion.p>
    </motion.div>
  )
}

export function ServiceRevealCard({
  children,
  className = "",
  delay = 0,
  liftOnHover = false,
}: {
  children: ReactNode
  className?: string
  delay?: number
  liftOnHover?: boolean
}) {
  const reduceMotion = !!useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      whileHover={liftOnHover && !reduceMotion ? { y: -4 } : undefined}
      transition={{
        duration: reduceMotion ? 0 : SERVICE_MOTION_DURATION,
        delay: reduceMotion ? 0 : delay,
        ease: SERVICE_MOTION_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function ServiceStaggerList({
  children,
  className = "",
  stagger = 0.06,
  delay = 0.04,
}: {
  children: ReactNode
  className?: string
  stagger?: number
  delay?: number
}) {
  const reduceMotion = !!useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: reduceMotion ? 0 : stagger,
            delayChildren: reduceMotion ? 0 : delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function ServiceStaggerItem({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  const reduceMotion = !!useReducedMotion()

  return (
    <motion.div
      variants={
        reduceMotion
          ? undefined
          : {
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.48,
                  ease: SERVICE_MOTION_EASE,
                },
              },
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  )
}
