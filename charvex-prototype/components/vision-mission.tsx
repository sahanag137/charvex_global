"use client"

import { motion, useReducedMotion, type Variants } from "framer-motion"
import { Eye, Target, type LucideIcon } from "lucide-react"

interface DirectionContent {
  heading: string
  statement: string
  points: ReadonlyArray<string>
}

interface VisionMissionProps {
  vision: DirectionContent
  mission: DirectionContent
}

type Tone = "light" | "dark"

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
      delay,
      staggerChildren: 0.07,
      delayChildren: delay + 0.18,
    },
  }),
}

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -14 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
}

const toneStyles = {
  light: {
    card: "bg-white border-[#E4E4DF] text-[#111318] shadow-[0_1px_2px_rgba(17,19,24,0.04),0_24px_48px_-28px_rgba(17,19,24,0.18)] hover:border-[#2563EB]/40 hover:shadow-[0_2px_4px_rgba(17,19,24,0.04),0_32px_60px_-26px_rgba(37,99,235,0.28)]",
    tag: "text-[#2563EB]",
    iconTile: "bg-[#2563EB] text-white shadow-[0_10px_24px_-10px_rgba(37,99,235,0.7)]",
    statement: "text-[#525866]",
    divider: "border-[#E4E4DF]",
    index: "bg-[#EEF3FE] text-[#2563EB] border-[#D5E2FC]",
    point: "text-[#111318]",
    rowHover: "hover:bg-[#F6F5F1]",
    watermark: "text-[#2563EB]/[0.06]",
    bar: "from-[#2563EB] to-[#0EA5E9]",
  },
  dark: {
    card: "bg-[#0D1017] border-white/10 text-white shadow-[0_1px_2px_rgba(0,0,0,0.2),0_24px_48px_-28px_rgba(13,16,23,0.7)] hover:border-sky-400/40 hover:shadow-[0_2px_4px_rgba(0,0,0,0.2),0_32px_60px_-26px_rgba(14,165,233,0.35)]",
    tag: "text-sky-300",
    iconTile: "bg-sky-400/15 text-sky-300 border border-sky-400/30",
    statement: "text-white/70",
    divider: "border-white/12",
    index: "bg-white/[0.06] text-sky-300 border-white/12",
    point: "text-white",
    rowHover: "hover:bg-white/[0.05]",
    watermark: "text-sky-300/[0.07]",
    bar: "from-sky-400 to-[#2563EB]",
  },
} as const

interface DirectionCardProps {
  content: DirectionContent
  tag: string
  Icon: LucideIcon
  Watermark: LucideIcon
  tone: Tone
  delay: number
}

const barVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0.4 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
}

function DirectionCard({ content, tag, Icon, Watermark, tone, delay }: DirectionCardProps) {
  const t = toneStyles[tone]
  const reduceMotion = !!useReducedMotion()

  return (
    <motion.article
      variants={cardVariants}
      custom={delay}
      initial={reduceMotion ? false : "hidden"}
      // once:false so the card eases out when leaving the viewport and back in when returning.
      whileInView="visible"
      viewport={{ once: false, amount: "some" }}
      whileHover={reduceMotion ? undefined : { y: -5, transition: { type: "spring", stiffness: 320, damping: 26 } }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] border p-7 sm:p-10 transition-[border-color,box-shadow] duration-300 ${t.card}`}
    >
      <motion.div
        aria-hidden="true"
        variants={barVariants}
        className={`cx-draw absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r ${t.bar}`}
      />
      <Watermark
        aria-hidden="true"
        strokeWidth={1}
        className={`pointer-events-none absolute -bottom-10 -right-8 h-56 w-56 sm:h-72 sm:w-72 transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03] ${t.watermark}`}
      />

      <div className="relative flex items-center gap-4">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 ease-out group-hover:-rotate-3 group-hover:scale-105 ${t.iconTile}`}
        >
          <Icon size={26} strokeWidth={1.75} />
        </div>
        <div>
          <div className={`font-mono-tech text-[0.7rem] font-medium uppercase tracking-[0.16em] ${t.tag}`}>{tag}</div>
          <h3 className="mt-1 font-display text-[1.75rem] sm:text-[2.1rem] font-bold leading-[1.05] tracking-[-0.03em]" style={{ color: "inherit" }}>
            {content.heading}
          </h3>
        </div>
      </div>

      <p className={`relative mt-7 text-[0.95rem] sm:text-base leading-[1.75] ${t.statement}`}>{content.statement}</p>

      <ul className={`relative mt-8 border-t pt-3 ${t.divider}`}>
        {content.points.map((point, i) => (
          <motion.li
            key={point}
            variants={itemVariants}
            className={`group/row flex items-start gap-4 rounded-xl px-2 py-3.5 transition-[background-color,transform] duration-200 ease-out hover:translate-x-1 ${t.rowHover}`}
          >
            <span
              className={`mt-0.5 inline-flex h-7 min-w-7 items-center justify-center rounded-full border px-1.5 font-mono-tech text-[0.68rem] font-medium transition-transform duration-200 group-hover/row:scale-105 ${t.index}`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className={`text-sm sm:text-[0.95rem] font-medium leading-snug ${t.point}`}>{point}</span>
          </motion.li>
        ))}
      </ul>
    </motion.article>
  )
}

export function VisionMission({ vision, mission }: VisionMissionProps) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
      <DirectionCard content={vision} tag="01 / Vision" Icon={Eye} Watermark={Eye} tone="light" delay={0} />
      <DirectionCard content={mission} tag="02 / Mission" Icon={Target} Watermark={Target} tone="dark" delay={0.1} />
    </div>
  )
}