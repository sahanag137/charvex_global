"use client"

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react"
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  FileText,
  Users,
} from "lucide-react"
import {
  brandAssets,
  homepageContent,
  visionaryJourneyMilestones,
  type JourneyMilestone,
} from "@/lib/charvex-source"
import { JourneyCertificateShowcase } from "./journey-certificate"

const EASE = [0.22, 1, 0.36, 1] as const
const COUNT = visionaryJourneyMilestones.length
const TRACK_VH = 100 + (COUNT - 1) * 74
const DESKTOP_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"

function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}
const getDesktop = () => window.matchMedia(DESKTOP_QUERY).matches
const getDesktopServer = () => false

interface MilestoneVisual {
  logo?: string
  logoAlt?: string
  screenshot?: string
  statValue?: number
  statLabel?: string
}

const milestoneVisuals: Record<string, MilestoneVisual> = {
  "founded-may-2025": {
    logo: brandAssets.logoPath,
    logoAlt: "Charvex Global official logo",
  },
  "interns-july-2025": {
    screenshot: "/projects/platform-internship.png",
    statValue: 50,
    statLabel: "Interns Joined",
  },
  "parishrama-nov-2025": {
    logo: "/projects/logos/parishrama-patashala.jpeg",
    logoAlt: "Parishrama Patashala official logo",
    screenshot: "/projects/parishrama-patashala.png",
  },
  "dolphin-nov-2025": {
    logo: "/projects/logos/dolphin-tutorials.jpeg",
    logoAlt: "Dolphin Tutorials official logo",
    screenshot: "/projects/dolphin-tutorials.png",
  },
  "interns-dec-2025": {
    screenshot: "/projects/platform-internship.png",
    statValue: 100,
    statLabel: "Interns Joined",
  },
  "vikas-jan-2026": {
    logo: "/projects/logos/vikas-centre-for-learning.png",
    logoAlt: "Vikas Centre for Learning official logo",
    screenshot: "/projects/vikas-centre.png",
  },
  "banashree-feb-2026": {
    logo: "/projects/logos/banashree-tutorials.png",
    logoAlt: "Banashree Tutorials official logo",
    screenshot: "/projects/banashree-tutorials.png",
  },
  "interns-mar-2026": {
    screenshot: "/projects/platform-internship.png",
    statValue: 50,
    statLabel: "Interns Added",
  },
  "llp-incorporated": {
    logo: brandAssets.logoPath,
    logoAlt: "Charvex Global official logo",
  },
}

function getYearFromDate(date: string): string {
  const match = date.match(/\b(20\d{2})\b/)
  return match ? match[1] : "2025"
}

/** Smooth count-up number triggered once active or in view. */
function CountUpStat({
  target,
  suffix = "+",
  active = true,
  className = "",
}: {
  target: number
  suffix?: string
  active?: boolean
  className?: string
}) {
  const reduceMotion = !!useReducedMotion()
  const [display, setDisplay] = useState(reduceMotion ? target : 0)

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(target)
      return
    }
    if (!active) return

    let frame = 0
    const duration = 900
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(Math.round(target * eased))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, reduceMotion, target])

  return (
    <span className={className}>
      {display}
      {suffix}
    </span>
  )
}

/** Generates a smooth sinusoidal SVG path connecting all milestone stations horizontally. */
function buildHorizontalSplinePath(count: number, stride: number, startX: number, centerY: number, amp: number) {
  if (count <= 0) return ""
  const points = Array.from({ length: count }, (_, i) => ({
    x: startX + i * stride,
    y: centerY + (i % 2 === 0 ? -amp : amp),
  }))

  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1]
    const curr = points[i]
    const cx = (prev.x + curr.x) / 2
    d += ` C ${cx} ${prev.y}, ${cx} ${curr.y}, ${curr.x} ${curr.y}`
  }
  return d
}

interface StageLayout {
  cardWidth: number
  stride: number
  splineAmp: number
  stemH: number
  isCompact: boolean
  stageScale: number
}

function getStageLayout(w: number, h: number): StageLayout {
  const cardWidth = w >= 1440 ? 418 : w >= 1200 ? 388 : 352
  const stride = w >= 1440 ? 488 : w >= 1200 ? 452 : 412
  const isCompact = h <= 820
  const splineAmp = h <= 740 ? 22 : h <= 920 ? 26 : 44
  const stemH = h <= 740 ? 10 : h <= 920 ? 10 : 18
  const availH = Math.max(240, h - 186)
  const stageScale = h < 760 ? Math.max(0.62, Math.min(1, availH / 560)) : 1
  return { cardWidth, stride, splineAmp, stemH, isCompact, stageScale }
}

/** Individual floating 3D milestone card inside the desktop horizontal exhibition stage. */
function DesktopMilestoneCard({
  milestone,
  index,
  activeIndex,
  progress,
  layout,
  onSelect,
}: {
  milestone: JourneyMilestone
  index: number
  activeIndex: number
  progress: MotionValue<number>
  layout: StageLayout
  onSelect: () => void
}) {
  const visual = milestoneVisuals[milestone.id]
  const isUpper = index % 2 === 0
  const isFocused = index === activeIndex
  const isNearStage = Math.abs(index - activeIndex) <= 1
  const centerRatio = COUNT > 1 ? index / (COUNT - 1) : 0
  const span = 1 / (COUNT - 1)
  const cardOffset = layout.splineAmp + layout.stemH

  // Continuous 3D perspective choreography keyed to vertical scroll progress
  const rotateY = useTransform(
    progress,
    [centerRatio - span * 1.4, centerRatio, centerRatio + span * 1.4],
    [16, 0, -16]
  )
  const rotateX = useTransform(
    progress,
    [centerRatio - span * 1.2, centerRatio, centerRatio + span * 1.2],
    [isUpper ? -4 : 4, 0, isUpper ? 3 : -3]
  )
  const zDepth = useTransform(
    progress,
    [centerRatio - span * 1.3, centerRatio, centerRatio + span * 1.3],
    [-40, 26, -40]
  )
  const opacity = useTransform(
    progress,
    [centerRatio - span * 2.1, centerRatio - span * 0.9, centerRatio, centerRatio + span * 0.9, centerRatio + span * 2.1],
    [0.24, 0.85, 1, 0.85, 0.24]
  )
  const scale = useTransform(
    progress,
    [centerRatio - span * 1.4, centerRatio, centerRatio + span * 1.4],
    [0.9, 1.02, 0.9]
  )

  return (
    <motion.div
      style={{
        left: `${index * layout.stride}px`,
        width: `${layout.cardWidth}px`,
        ...(isUpper
          ? { bottom: `calc(50% + ${cardOffset}px)` }
          : { top: `calc(50% + ${cardOffset}px)` }),
        rotateY,
        rotateX,
        z: zDepth,
        scale,
        opacity,
        transformStyle: "preserve-3d",
      }}
      data-journey-card={milestone.id}
      className="absolute -translate-x-1/2 origin-center will-change-transform"
    >
      {/* Connector stem anchoring card flush to the 3D sinusoidal path node */}
      <div
        aria-hidden="true"
        style={{
          height: `${layout.stemH}px`,
          ...(isUpper
            ? { bottom: `-${layout.stemH}px` }
            : { top: `-${layout.stemH}px` }),
        }}
        className={`absolute left-1/2 -translate-x-1/2 w-[1.5px] transition-colors duration-300 ${
          isFocused ? "bg-[#2563EB]" : "bg-[#CBD5E1]"
        }`}
      />

      <article
        onClick={onSelect}
        className={`group relative cursor-pointer overflow-hidden rounded-[22px] border bg-white ${
          layout.isCompact ? "p-3.5" : "p-5"
        } transition-[border-color,box-shadow] duration-300 ${
          isFocused
            ? "border-[#2563EB]/65 shadow-[0_24px_56px_-18px_rgba(37,99,235,0.28),0_12px_26px_-14px_rgba(17,19,24,0.16)]"
            : "border-[#E4E4DF] shadow-[0_14px_34px_-18px_rgba(17,19,24,0.16)] hover:border-[#2563EB]/40"
        }`}
      >
        {/* Top blue accent sweep */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-[#2563EB] transition-transform duration-300 ${
            isFocused ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
          }`}
        />

        {/* Header row: Date + optional real client logo or cohort stat */}
        <div className={`flex items-start justify-between gap-2.5 ${layout.isCompact ? "mb-2" : "mb-3"}`}>
          <div className="min-w-0 space-y-0.5">
            <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] sm:text-[12px] font-medium text-[#2563EB]">
              <CalendarDays size={12} />
              <span>{milestone.date}</span>
            </div>
            <h3
              className={`font-display font-bold leading-snug tracking-[-0.02em] text-[#111318] ${
                layout.isCompact ? "text-[1.05rem]" : "text-[1.22rem]"
              }`}
            >
              {milestone.title}
            </h3>
          </div>

          {visual?.logo ? (
            <img
              src={visual.logo}
              alt={visual.logoAlt || milestone.title}
              loading="lazy"
              className={`${layout.isCompact ? "h-9 w-9" : "h-10 w-10"} shrink-0 rounded-lg object-contain`}
            />
          ) : visual?.statValue ? (
            <div className="shrink-0 rounded-xl border border-[#2563EB]/25 bg-[#EEF3FB] px-2.5 py-1 text-center">
              <div className="flex items-center justify-center gap-1 font-display text-xs sm:text-sm font-bold leading-none text-[#2563EB]">
                <Users size={12} />
                <CountUpStat target={visual.statValue} active={isNearStage} />
              </div>
              <div className="mt-0.5 font-mono-tech text-[8.5px] uppercase tracking-wider text-[#525866]">
                {visual.statLabel}
              </div>
            </div>
          ) : null}
        </div>

        {/* Authentic visual preview when available */}
        {visual?.screenshot && (
          <div
            className={`w-full overflow-hidden rounded-xl border border-[#E4E4DF] bg-[#F8F9FB] ${
              layout.isCompact ? "mb-2 h-[54px]" : "mb-3 h-[78px]"
            }`}
          >
            <img
              src={visual.screenshot}
              alt={`${milestone.title} visual`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </div>
        )}

        <p
          className={`leading-relaxed text-[#525866] ${
            layout.isCompact ? "text-[0.82rem] leading-[1.45]" : "text-[0.89rem]"
          }`}
        >
          {milestone.description}
        </p>

        {milestone.linkUrl && (
          <div
            className={`flex items-center justify-between border-t border-[#E4E4DF] ${
              layout.isCompact ? "mt-2 pt-1.5" : "mt-3 pt-2.5"
            }`}
          >
            <a
              href={milestone.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-[#2563EB] transition-colors hover:text-[#111318]"
            >
              {milestone.linkLabel?.toLowerCase().includes("certificate") ? (
                <FileText size={13} />
              ) : null}
              <span>{milestone.linkLabel}</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        )}
      </article>
    </motion.div>
  )
}

/** Desktop Horizontal 3D Journey Stage driven by vertical scroll. */
function DesktopHorizontalJourney() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [viewport, setViewport] = useState({ w: 1440, h: 900 })

  useEffect(() => {
    const update = () => setViewport({ w: window.innerWidth, h: window.innerHeight })
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  const layout = useMemo(() => getStageLayout(viewport.w, viewport.h), [viewport.w, viewport.h])

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.0005,
  })

  const totalTravel = (COUNT - 1) * layout.stride
  const trackX = useTransform(smoothProgress, [0, 1], [0, -totalTravel])
  const parallaxBgX = useTransform(smoothProgress, [0, 1], [0, -totalTravel * 0.16])
  const year2025Opacity = useTransform(smoothProgress, [0, 0.36, 0.50], [0.09, 0.09, 0])
  const year2026Opacity = useTransform(smoothProgress, [0.40, 0.54, 1], [0, 0.09, 0.09])
  const year2025Scale = useTransform(smoothProgress, [0, 0.5], [1, 1.08])
  const year2026Scale = useTransform(smoothProgress, [0.4, 1], [0.92, 1.04])
  const pathLength = useTransform(smoothProgress, [0, 1], [0.015, 1])

  const svgWidth = totalTravel + 240
  const svgHeight = (layout.splineAmp + 24) * 2
  const centerY = svgHeight / 2
  const splinePath = useMemo(
    () => buildHorizontalSplinePath(COUNT, layout.stride, 120, centerY, layout.splineAmp),
    [layout.stride, centerY, layout.splineAmp]
  )

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const idx = Math.min(COUNT - 1, Math.max(0, Math.round(latest * (COUNT - 1))))
    setActiveIdx((prev) => (prev === idx ? prev : idx))
  })

  const scrollToMilestone = useCallback((index: number) => {
    const track = trackRef.current
    if (!track) return
    const clamped = Math.min(COUNT - 1, Math.max(0, index))
    const top = track.getBoundingClientRect().top + window.scrollY
    const scrollable = track.offsetHeight - window.innerHeight
    const targetY = top + (scrollable * clamped) / (COUNT - 1)
    window.scrollTo({ top: targetY, behavior: "smooth" })
  }, [])

  const activeMilestone = visionaryJourneyMilestones[activeIdx]
  const activeYear = getYearFromDate(activeMilestone.date)
  const progressPct = Math.round(((activeIdx + 1) / COUNT) * 100)

  return (
    <section
      aria-label="Interactive 3D horizontal company journey"
      className="relative w-full overflow-x-clip border-b border-[#E4E4DF] bg-[#F6F5F1]"
    >
      <div
        ref={trackRef}
        style={{ height: `${TRACK_VH}vh` }}
        className="relative overflow-clip"
      >
        <div
          className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#F6F5F1] grid-blueprint"
          style={{ perspective: "1400px" }}
        >
          {/* Ambient radial blue illumination following journey progress */}
          <motion.div
            aria-hidden="true"
            style={{ x: parallaxBgX }}
            className="pointer-events-none absolute -top-24 left-[18%] h-[32rem] w-[48rem] rounded-full bg-[#2563EB]/[0.06] blur-3xl"
          />

          {/* Monumental Animated Background Year Typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
          >
            <motion.span
              style={{ opacity: year2025Opacity, scale: year2025Scale }}
              className="absolute font-display text-[clamp(11rem,26vw,26rem)] font-bold leading-none tracking-[-0.06em] text-[#111318]"
            >
              2025
            </motion.span>
            <motion.span
              style={{ opacity: year2026Opacity, scale: year2026Scale }}
              className="absolute font-display text-[clamp(11rem,26vw,26rem)] font-bold leading-none tracking-[-0.06em] text-[#2563EB]"
            >
              2026
            </motion.span>
          </div>

          {/* Subtle top stage status (scroll instruction removed) */}
          <div
            className={`relative z-20 flex items-center justify-between gap-4 px-6 lg:px-10 ${
              layout.isCompact ? "pt-[88px]" : "pt-[92px]"
            }`}
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E4E4DF] bg-white/92 px-4 py-1.5 backdrop-blur-sm shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#111318]">
                {activeYear} · {activeMilestone.date}
              </span>
            </div>

            <a
              href="#incorporation-certificate"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4DF] bg-white/92 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#111318] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              <FileText size={12} />
              Certificate
            </a>
          </div>

          {/* Main 3D Horizontal Exhibition Track — strictly centered inside the safe stage area */}
          <div
            className="relative z-10 flex-1 min-h-0 w-full overflow-hidden"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Soft lens-edge fades so entering/exiting neighbor cards do not hard-clip */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-[#F6F5F1] to-transparent sm:w-12"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-[#F6F5F1] to-transparent sm:w-12"
            />

            <div
              className="relative h-full w-full"
              style={{
                transform: layout.stageScale < 1 ? `scale(${layout.stageScale})` : undefined,
                transformOrigin: "center center",
                transformStyle: "preserve-3d",
              }}
            >
              <motion.div
                style={{
                  x: trackX,
                  left: "50%",
                  transformStyle: "preserve-3d",
                }}
                className="absolute inset-y-0"
              >
              {/* Continuous Animated 3D Journey Spline Path */}
              <svg
                width={svgWidth}
                height={svgHeight}
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -left-[120px] top-1/2 -translate-y-1/2 overflow-visible"
              >
                {/* Soft depth glow */}
                <motion.path
                  d={splinePath}
                  stroke="#2563EB"
                  strokeOpacity={0.18}
                  strokeWidth={10}
                  strokeLinecap="round"
                  style={{ pathLength }}
                />
                {/* Base architectural rail */}
                <path
                  d={splinePath}
                  stroke="#D8DCE3"
                  strokeWidth={2}
                  strokeDasharray="6 6"
                />
                {/* Progressive illuminated journey path */}
                <motion.path
                  d={splinePath}
                  stroke="#2563EB"
                  strokeWidth={3}
                  strokeLinecap="round"
                  style={{ pathLength }}
                />

                {/* Milestone anchor nodes along the curve */}
                {visionaryJourneyMilestones.map((m, i) => {
                  const nx = 120 + i * layout.stride
                  const ny = centerY + (i % 2 === 0 ? -layout.splineAmp : layout.splineAmp)
                  const reached = i <= activeIdx
                  const current = i === activeIdx
                  return (
                    <g key={m.id}>
                      {current && (
                        <circle cx={nx} cy={ny} r={14} fill="#2563EB" fillOpacity={0.18} />
                      )}
                      <circle
                        cx={nx}
                        cy={ny}
                        r={current ? 7 : 5}
                        fill={reached ? "#2563EB" : "#FFFFFF"}
                        stroke={reached ? "#FFFFFF" : "#A8AFBC"}
                        strokeWidth={2.5}
                      />
                    </g>
                  )
                })}
              </svg>

              {/* Floating 3D Milestone Cards */}
              {visionaryJourneyMilestones.map((milestone, index) => (
                <DesktopMilestoneCard
                  key={milestone.id}
                  milestone={milestone}
                  index={index}
                  activeIndex={activeIdx}
                  progress={smoothProgress}
                  layout={layout}
                  onSelect={() => scrollToMilestone(index)}
                />
              ))}
              </motion.div>
            </div>
          </div>

          {/* Bottom Dynamic Progress Indicator Dock (strictly clear of right-hand floating actions) */}
          <div
            className={`relative z-20 pl-6 pr-20 lg:pl-10 lg:pr-24 ${
              layout.isCompact ? "pb-3" : "pb-5"
            }`}
          >
            <div className="mx-auto flex max-w-4xl items-center gap-4 rounded-2xl border border-[#E4E4DF] bg-white/92 px-4 py-2.5 sm:px-5 sm:py-3 shadow-[0_14px_34px_rgba(17,19,24,0.08)] backdrop-blur-md">
              <button
                type="button"
                onClick={() => scrollToMilestone(activeIdx - 1)}
                disabled={activeIdx === 0}
                aria-label="Previous milestone"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E4E4DF] text-[#111318] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <ArrowLeft size={14} />
              </button>

              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="truncate font-display font-semibold text-[#111318]">
                    {activeMilestone.title}
                  </span>
                  <span className="shrink-0 font-mono-tech text-[10px] text-[#2563EB]">
                    {activeIdx + 1} / {COUNT} · {progressPct}%
                  </span>
                </div>

                {/* Interactive progress rail with 11 milestone nodes */}
                <div className="relative flex h-4 items-center">
                  <div className="h-[2px] w-full rounded-full bg-[#E4E4DF]" />
                  <motion.div
                    className="absolute left-0 h-[2px] origin-left rounded-full bg-[#2563EB]"
                    style={{ width: "100%", scaleX: smoothProgress }}
                  />
                  <div className="absolute inset-x-0 flex items-center justify-between">
                    {visionaryJourneyMilestones.map((m, i) => {
                      const reached = i <= activeIdx
                      const current = i === activeIdx
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => scrollToMilestone(i)}
                          aria-label={`Jump to ${m.date}: ${m.title}`}
                          title={`${m.date} — ${m.title}`}
                          className={`h-2.5 w-2.5 rounded-full border transition-transform ${
                            current
                              ? "scale-125 border-[#2563EB] bg-[#2563EB] ring-4 ring-[#2563EB]/20"
                              : reached
                                ? "border-[#2563EB] bg-[#2563EB]"
                                : "border-[#CBD5E1] bg-white hover:border-[#2563EB]"
                          }`}
                        />
                      )
                    })}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollToMilestone(activeIdx + 1)}
                disabled={activeIdx === COUNT - 1}
                aria-label="Next milestone"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E4E4DF] text-[#111318] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Mobile, Tablet & Reduced-Motion Vertical 3D Timeline Experience. */
function MobileVerticalJourney() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduceMotion = !!useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.7", "end 0.35"],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      aria-label="Charvex Global company timeline"
      className="relative w-full overflow-x-clip border-b border-[#E4E4DF] bg-[#F6F5F1] py-14 sm:py-20 grid-blueprint"
    >
      <div className="frame-full">
        <div ref={containerRef} className="relative mx-auto max-w-2xl">
          {/* Continuous vertical path */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[13px] top-4 w-[2px] bg-[#DCE0E8]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reduceMotion ? 1 : lineScale }}
            className="absolute bottom-4 left-[13px] top-4 w-[2px] origin-top bg-[#2563EB]"
          />

          <div className="space-y-7 sm:space-y-9">
            {visionaryJourneyMilestones.map((milestone, index) => {
              const visual = milestoneVisuals[milestone.id]
              const prevYear = index > 0 ? getYearFromDate(visionaryJourneyMilestones[index - 1].date) : null
              const year = getYearFromDate(milestone.date)
              const showYearBanner = year !== prevYear

              return (
                <div key={milestone.id} className="space-y-4">
                  {showYearBanner && (
                    <div className="relative z-10 pl-10">
                      <span className="inline-flex rounded-full border border-[#2563EB]/25 bg-white px-4 py-1 font-display text-lg font-bold tracking-tight text-[#2563EB] shadow-2xs">
                        {year}
                      </span>
                    </div>
                  )}

                  <motion.div
                    initial={reduceMotion || index < 2 ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: 0.42, ease: EASE }}
                    className="relative grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 items-start"
                  >
                    <div className="relative z-10 flex justify-center pt-6">
                      <span className="h-3.5 w-3.5 rounded-full border-[3px] border-white bg-[#2563EB] ring-1 ring-[#2563EB]" />
                    </div>

                    <article className="overflow-hidden rounded-2xl border border-[#E4E4DF] bg-white p-5 shadow-[0_14px_32px_-16px_rgba(17,19,24,0.12)] sm:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                          <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium text-[#2563EB]">
                            <CalendarDays size={12} />
                            <span>{milestone.date}</span>
                          </div>
                          <h3 className="font-display text-lg font-bold leading-snug text-[#111318] sm:text-xl">
                            {milestone.title}
                          </h3>
                        </div>

                        {visual?.logo ? (
                          <img
                            src={visual.logo}
                            alt={visual.logoAlt || milestone.title}
                            loading="lazy"
                            className="h-10 w-10 shrink-0 rounded-lg object-contain"
                          />
                        ) : visual?.statValue ? (
                          <div className="shrink-0 rounded-lg border border-[#2563EB]/25 bg-[#EEF3FB] px-2.5 py-1 text-center">
                            <div className="font-display text-sm font-bold leading-none text-[#2563EB]">
                              <CountUpStat target={visual.statValue} active />
                            </div>
                          </div>
                        ) : null}
                      </div>

                      {visual?.screenshot && (
                        <div className="mt-3 h-28 w-full overflow-hidden rounded-xl border border-[#E4E4DF] bg-[#F8F9FB]">
                          <img
                            src={visual.screenshot}
                            alt={`${milestone.title} visual`}
                            loading="lazy"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      )}

                      <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                        {milestone.description}
                      </p>

                      {milestone.linkUrl && (
                        <div className="mt-4 border-t border-[#E4E4DF] pt-3">
                          <a
                            href={milestone.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-[#2563EB] hover:text-[#111318]"
                          >
                            {milestone.linkLabel?.toLowerCase().includes("certificate") ? (
                              <FileText size={13} />
                            ) : null}
                            <span>{milestone.linkLabel}</span>
                            <ArrowUpRight size={13} />
                          </a>
                        </div>
                      )}
                    </article>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Verified Company Statistics Band with scroll-synced count-up animations. */
function JourneyStatsBand() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: "some" })
  const reduceMotion = !!useReducedMotion()

  return (
    <section
      aria-label="Verified company figures"
      className="w-full border-b border-[#E4E4DF] bg-white py-16 sm:py-20"
    >
      <div ref={ref} className="frame-full">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="eyebrow-mono">Verified Growth Figures</div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111318] sm:text-3xl">
              Momentum captured across real engagements.
            </h2>
          </div>
      
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {homepageContent.stats.map((stat, i) => {
            const numeric = parseInt(stat.value.replace(/\D/g, ""), 10) || 0
            const suffix = stat.value.replace(/\d/g, "")
            return (
              <motion.div
                key={stat.label}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                className="rounded-2xl border border-[#E4E4DF] bg-[#F6F5F1] p-6 sm:p-8"
              >
                <div className="font-display text-4xl font-bold tracking-tight text-[#2563EB] sm:text-5xl">
                  <CountUpStat target={numeric} suffix={suffix} active={inView} />
                </div>
                <div className="mt-2 font-display text-base font-semibold text-[#111318]">
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function JourneyShowcase() {
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktop, getDesktopServer)

  return (
    <>
      {isDesktop ? <DesktopHorizontalJourney /> : <MobileVerticalJourney />}
      <JourneyStatsBand />
      <JourneyCertificateShowcase />
    </>
  )
}
