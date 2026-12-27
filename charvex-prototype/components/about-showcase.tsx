"use client"

import { useEffect, useRef } from "react"
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion"
import { CubeCluster } from "@/components/cube-cluster"
import { DrawPath, Stagger } from "@/components/about-motion"

export interface ShowcaseStat {
  value: string
  label: string
}

interface AboutShowcaseProps {
  headingLead: string
  headingEmphasis: string
  stats: ReadonlyArray<ShowcaseStat>
}

/** "25+" -> { target: 25, suffix: "+" } ; values without a leading number render as-is. */
function parseStat(value: string) {
  const match = value.match(/^(\d+)(.*)$/)
  if (!match) return { target: null as number | null, prefix: "", suffix: value }
  return { target: Number(match[1]), prefix: "", suffix: match[2] }
}

function Counter({ value, active, reduceMotion }: { value: string; active: boolean; reduceMotion: boolean }) {
  const { target, suffix } = parseStat(value)
  const motionValue = useMotionValue(reduceMotion || target === null ? (target ?? 0) : 0)
  const rounded = useTransform(motionValue, (v) => Math.round(v).toString())

  useEffect(() => {
    if (target === null || reduceMotion || !active) return
    const controls = animate(motionValue, target, { duration: 1.8, ease: [0.22, 1, 0.36, 1] })
    return () => controls.stop()
  }, [active, target, reduceMotion, motionValue])

  return (
    <>
      {/* Final value for assistive tech and no-JS; the animated digits are decorative. */}
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        {target === null ? (
          <span>{value}</span>
        ) : (
          <>
            <motion.span>{rounded}</motion.span>
            <span className="ml-1 text-[0.58em] font-medium text-[#9A9EAA]">{suffix}</span>
          </>
        )}
      </span>
    </>
  )
}

interface StatCardProps {
  stat: ShowcaseStat
  index: number
  progress: MotionValue<number>
  reduceMotion: boolean
}

function StatCard({ stat, index, progress, reduceMotion }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" })

  const start = index * 0.16
  const y = useTransform(progress, [start, start + 0.6], [48, 0])
  const opacity = useTransform(progress, [start, start + 0.45], [0, 1])

  return (
    <motion.div
      ref={ref}
      style={reduceMotion ? undefined : { y, opacity }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="rounded-[18px] bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(17,19,24,0.04),0_14px_34px_-14px_rgba(17,19,24,0.16)]"
    >
      <div className="font-display font-semibold tracking-[-0.04em] leading-none text-[#111318] text-[clamp(2.4rem,4.2vw,3.5rem)]">
        <Counter value={stat.value} active={inView} reduceMotion={reduceMotion} />
      </div>
      <div className="mt-3 sm:mt-4 text-[13px] sm:text-sm text-[#6B6F7B]">{stat.label}</div>
    </motion.div>
  )
}

export function AboutShowcase({ headingLead, headingEmphasis, stats }: AboutShowcaseProps) {
  const reduceMotion = !!useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  // Ambient loops run only while the visual is on screen.
  const ambient = useInView(visualRef) && !reduceMotion

  // Entrance: 0 when the panel's top edge is at the bottom of the viewport, 1 when it is at 35%.
  const { scrollYProgress: enter } = useScroll({ target: panelRef, offset: ["start end", "start 0.35"] })
  // Travel: full pass of the panel through the viewport (drives the cluster parallax).
  const { scrollYProgress: travel } = useScroll({ target: panelRef, offset: ["start end", "end start"] })
  // Cards: drives the staggered card entrance.
  const { scrollYProgress: cardsProgress } = useScroll({ target: cardsRef, offset: ["start 0.98", "start 0.55"] })

  const panelScale = useTransform(enter, [0, 1], [0.955, 1])
  const headingY = useTransform(enter, [0.25, 1], [36, 0])
  const headingOpacity = useTransform(enter, [0.25, 0.85], [0, 1])
  const clusterY = useTransform(travel, [0, 1], [70, -28])
  const clusterScale = useTransform(travel, [0, 0.5, 1], [0.92, 1, 1.05])
  // Cube columns assemble while the cluster is on screen, and disassemble when scrolling back up.
  const assemble = useTransform(travel, [0.1, 0.42], [0, 1])

  return (
    <div className="frame-full">
      <motion.div
        ref={panelRef}
        style={reduceMotion ? undefined : { scale: panelScale, transformOrigin: "50% 0%" }}
        className="relative overflow-hidden rounded-[28px] sm:rounded-[40px] bg-[var(--surface-primary)] px-4 sm:px-10 pt-12 sm:pt-20 pb-4 sm:pb-8"
      >
        <motion.h2
          style={reduceMotion ? undefined : { y: headingY, opacity: headingOpacity }}
          className="mx-auto text-center font-display tracking-[-0.03em] leading-[1.12] text-[clamp(1.75rem,3.6vw,3rem)]"
        >
          <span className="block font-normal text-[#6B6F7B]">{headingLead}</span>
          <span className="block font-medium text-[#111318]">{headingEmphasis}</span>
        </motion.h2>

        {/* The cluster sits behind the cards. The area is clipped at its bottom edge, which always
            lies inside the cards' vertical span, so no cube ever peeks out beneath them. */}
        <div ref={visualRef} className="relative mt-6 sm:mt-2 flex h-[19rem] items-end justify-center overflow-hidden sm:h-[25rem] md:h-[28rem] lg:h-[31rem]">
          {/* Decorative connectors either side of the visual (wide screens only). */}
          <Stagger className="pointer-events-none absolute inset-0 hidden md:block">
            <svg viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true" className="h-full w-full text-[#C9CAD0]">
              <DrawPath d="M20 110 H170 L245 165 H300" />
              <DrawPath d="M60 230 H190 L225 205 H285" />
              <DrawPath d="M980 110 H830 L755 165 H700" />
              <DrawPath d="M940 230 H810 L775 205 H715" />
            </svg>
          </Stagger>
          <motion.div
            style={reduceMotion ? undefined : { y: clusterY, scale: clusterScale, transformOrigin: "50% 100%" }}
            className="w-[min(78vw,22rem)] sm:w-[26rem] md:w-[28rem] lg:w-[31rem]"
          >
            <motion.div
              animate={ambient ? { y: [0, -7, 0] } : { y: 0 }}
              transition={ambient ? { duration: 8, ease: "easeInOut", repeat: Infinity } : { duration: 0.6 }}
            >
              <CubeCluster progress={reduceMotion ? null : assemble} sheen={ambient} className="block h-auto w-full" />
            </motion.div>
          </motion.div>
        </div>

        <div
          ref={cardsRef}
          className="relative z-10 -mt-14 sm:-mt-24 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4"
        >
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} progress={cardsProgress} reduceMotion={reduceMotion} />
          ))}
        </div>
      </motion.div>
    </div>
  )
}