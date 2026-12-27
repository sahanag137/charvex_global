"use client"

import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react"
import Link from "next/link"
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion"
import { ArrowUpRight, Globe2, Database, Brain, Palette, Cpu, Workflow } from "lucide-react"
import { servicesList, type ServiceItem } from "@/lib/charvex-source"

const iconMap = {
  web: Globe2,
  erp: Database,
  ml: Brain,
  design: Palette,
  ai: Cpu,
  devops: Workflow,
}

function DistinctServiceVisual({ service }: { service: ServiceItem }) {
  switch (service.visualKind) {
    case "web":
      return (
        <div className="rounded-2xl border border-[#D8D8D2] bg-[#F6F5F1] p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#E4E4DF]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#D8D8D2]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#D8D8D2]" />
            </div>
            <span className="font-mono-tech text-[11px] text-[#717786]">SCALABLE WEB ARCHITECTURE</span>
          </div>
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-7 bg-white border border-[#E4E4DF] rounded-xl p-4 space-y-3">
              <div className="font-mono-tech text-[10px] text-[#2563EB]">FRONTEND // SSR &amp; EDGE</div>
              <div className="h-3 w-4/5 rounded bg-[#111318]" />
              <div className="h-2.5 w-full rounded bg-[#D8D8D2]" />
              <div className="h-2.5 w-2/3 rounded bg-[#E4E4DF]" />
            </div>
            <div className="col-span-5 space-y-3">
              <div className="bg-[#EEF3FB] border border-[#2563EB]/25 rounded-xl p-3">
                <div className="font-mono-tech text-[10px] text-[#2563EB]">RESPONSIVE</div>
                <div className="font-display font-bold text-sm text-[#111318] mt-1">All Breakpoints</div>
              </div>
              <div className="bg-white border border-[#E4E4DF] rounded-xl p-3">
                <div className="font-mono-tech text-[10px] text-[#717786]">API</div>
                <div className="font-display font-bold text-sm text-[#111318] mt-1">Clean Integration</div>
              </div>
            </div>
          </div>
        </div>
      )

    case "erp":
      return (
        <div className="rounded-2xl border border-[#D8D8D2] bg-[#F6F5F1] text-[#111318] p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[11px] text-[#2563EB]">ENTERPRISE RESOURCE MATRIX</span>
            <span className="font-mono-tech text-[10px] px-2.5 py-0.5 rounded-full bg-white border border-[#E4E4DF] text-[#111318]">UNIFIED</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {["Admissions", "Academics", "Operations", "Scheduling", "Records", "Reporting"].map((m) => (
              <div
                key={m}
                className="p-3.5 rounded-xl bg-white border border-[#E4E4DF]"
              >
                <div className="w-2 h-2 rounded-full mb-2 bg-[#2563EB]" />
                <div className="font-display font-bold text-sm text-[#111318]">{m}</div>
                <div className="font-mono-tech text-[10px] text-[#717786] mt-0.5">Synced Module</div>
              </div>
            ))}
          </div>
        </div>
      )

    case "ml":
      return (
        <div className="rounded-2xl border border-[#D8D8D2] bg-white p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <span className="eyebrow-mono">Adaptive ML Pipeline</span>
            <span className="font-mono-tech text-xs text-[#717786]">Learn → Predict → Automate</span>
          </div>
          {[
            { num: "01", title: "Structured Data Ingestion & Feature Engineering", pct: "92%" },
            { num: "02", title: "Model Training, Evaluation & Optimization", pct: "84%" },
            { num: "03", title: "Automated Prediction Serving in Production", pct: "90%" },
          ].map((row) => (
            <div key={row.num} className="p-3.5 rounded-xl bg-[#F6F5F1] border border-[#E4E4DF]">
              <div className="text-xs font-display font-semibold text-[#111318] mb-2">
                <span className="font-mono-tech text-[#2563EB] mr-2">{row.num}</span>
                {row.title}
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#E4E4DF] overflow-hidden">
                <div className="h-full rounded-full bg-[#2563EB]" style={{ width: row.pct }} />
              </div>
            </div>
          ))}
        </div>
      )

    case "design":
      return (
        <div className="rounded-2xl border border-[#D8D8D2] bg-[#F6F5F1] p-6 sm:p-8 space-y-5">
          <div className="eyebrow-mono">Brand &amp; Interface System</div>
          <div className="grid grid-cols-5 gap-2">
            {["#F6F5F1", "#FFFFFF", "#2563EB", "#0EA5E9", "#111318"].map((hex) => (
              <div key={hex} className="space-y-1.5">
                <div className="h-12 rounded-lg border border-[#D8D8D2]" style={{ background: hex }} />
                <div className="font-mono-tech text-[10px] text-center text-[#717786]">{hex}</div>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-xl bg-white border border-[#E4E4DF] flex items-center justify-between">
            <div>
              <div className="font-display font-bold text-2xl text-[#111318] leading-none">Aa Bb Cc</div>
              <div className="font-mono-tech text-[11px] text-[#717786] mt-1">
                Typography · Hierarchy · Identity
              </div>
            </div>
            <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[#EEF3FB] text-[#2563EB]">
              Design System
            </span>
          </div>
        </div>
      )

    case "ai":
      return (
        <div className="rounded-2xl border border-[#D8D8D2] bg-[#F6F5F1] text-[#111318] p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[11px] text-[#2563EB]">AI &amp; DATA INTELLIGENCE</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
          <div className="space-y-2.5">
            <div className="p-3 rounded-xl bg-white border border-[#E4E4DF] text-xs text-[#111318]">
              <span className="font-mono-tech text-[#2563EB]">INPUT //</span> Enterprise datasets &amp; analytics queries
            </div>
            <div className="p-3 rounded-xl bg-[#EEF3FB] border border-[#2563EB]/25 text-xs text-[#111318]">
              <span className="font-mono-tech text-[#2563EB]">SYNTHESIS //</span> Actionable reporting &amp; intelligent workflows
            </div>
          </div>
          <div className="flex items-end gap-2 h-16 px-2 pt-2">
            {[42, 65, 52, 84, 70, 96, 80].map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-t"
                style={{
                  height: `${v}%`,
                  background: i === 5 ? "#1D4ED8" : i >= 3 ? "#2563EB" : "#D8DCE3",
                }}
              />
            ))}
          </div>
        </div>
      )

    case "devops":
    default:
      return (
        <div className="rounded-2xl border border-[#D8D8D2] bg-white p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <span className="eyebrow-mono">Automated Release Flow</span>
            <span className="font-mono-tech text-[11px] text-[#717786]">CI / CD</span>
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {["Commit", "Build", "Verify", "Deploy"].map((stage, i) => (
              <div
                key={stage}
                className="p-3.5 rounded-xl border text-center"
                style={{
                  background: i === 3 ? "#111318" : "#F6F5F1",
                  color: i === 3 ? "#FFFFFF" : "#111318",
                  borderColor: i === 3 ? "#111318" : "#E4E4DF",
                }}
              >
                <div className="font-mono-tech text-[10px] opacity-60 mb-1">0{i + 1}</div>
                <div className="font-display font-bold text-xs">{stage}</div>
              </div>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-[#F6F5F1] border border-[#E4E4DF] flex items-center justify-between text-xs">
            <span className="text-[#525866]">Streamlined pipelines &amp; automated workflows</span>
            <span className="font-mono-tech text-[#2563EB]">ACTIVE</span>
          </div>
        </div>
      )
  }
}

/* ==================================================================
   Scroll-pinned card stack
   ------------------------------------------------------------------
   Large screens: the six cards are stacked inside one pinned stage.
   Scroll progress (not time) moves them, in both directions.
   Smaller or reduced-motion screens: the normal list, same content.
   The layout switch is pure CSS (the `services-stack` variant in
   globals.css), so nothing jumps after hydration.
   ================================================================== */

const COUNT = servicesList.length
const STEP_VH = 80 // scroll distance per card transition, in vh
const HOLD = 0.4 // extra dwell on the last card, in steps
const TRACK_VH = 100 + (COUNT - 1 + HOLD) * STEP_VH
const PEEK_PX = 16 // how far each covered card peeks above the front card
const EASE = [0.22, 1, 0.36, 1] as const
// Keep in sync with the @custom-variant in app/globals.css
const STACK_QUERY =
  "(min-width: 1280px) and (min-height: 768px) and (prefers-reduced-motion: no-preference)"

function subscribeStack(onChange: () => void) {
  const mq = window.matchMedia(STACK_QUERY)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}
const getStack = () => window.matchMedia(STACK_QUERY).matches
const getStackServer = () => false

/* ---------- content animation variants (opacity / transform only: no layout shift) ---------- */

const group = (stagger: number, delay = 0): Variants => ({
  hide: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
})

const rise: Variants = {
  hide: { opacity: 0, y: 14, transition: { duration: 0.2 } },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

const word: Variants = {
  hide: { opacity: 0, y: "0.45em", transition: { duration: 0.18 } },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

const chip: Variants = {
  hide: { opacity: 0, y: 8, scale: 0.96, transition: { duration: 0.15 } },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: EASE } },
}

const iconIn: Variants = {
  hide: { opacity: 0, scale: 0.72, transition: { duration: 0.15 } },
  show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: EASE } },
}

const draw: Variants = {
  hide: { pathLength: 0, opacity: 0, transition: { duration: 0.15 } },
  show: { pathLength: 1, opacity: 1, transition: { duration: 0.9, ease: EASE } },
}

const panelIn: Variants = {
  hide: { opacity: 0, y: 18, scale: 0.985, transition: { duration: 0.2 } },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, delay: 0.15, ease: EASE } },
}

/** Small circle-and-tick icon whose strokes draw themselves in. */
function DrawCheck() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="15"
      height="15"
      fill="none"
      aria-hidden="true"
      className="mt-1 shrink-0 text-[#2563EB]"
    >
      <motion.circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" variants={draw} />
      <motion.path
        d="M5 8.2l2.1 2.1L11 6.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={draw}
      />
    </svg>
  )
}

/** Thin decorative corner bracket that draws itself around the visual panel. */
function Bracket({ className, d }: { className: string; d: string }) {
  return (
    <svg
      viewBox="0 0 22 22"
      width="22"
      height="22"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
    >
      <motion.path
        d={d}
        stroke="#2563EB"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={draw}
      />
    </svg>
  )
}

/* ---------- one service card ---------- */

interface ServiceCardProps {
  service: ServiceItem
  index: number
  stackMode: boolean
  stackReveal: boolean
  isFront: boolean
  registerRef: (el: HTMLLIElement | null) => void
  onFocusCard: (index: number) => void
}

function ServiceCard({
  service,
  index,
  stackMode,
  stackReveal,
  isFront,
  registerRef,
  onFocusCard,
}: ServiceCardProps) {
  const Icon = iconMap[service.visualKind]
  const isReversed = index % 2 === 1
  const reduced = useReducedMotion()

  // In the normal list each card reveals once as it scrolls into view.
  const cardRef = useRef<HTMLElement>(null)
  const seen = useInView(cardRef, { once: true, margin: "0px 0px -12% 0px" })
  const show = reduced ? true : stackMode ? stackReveal : seen
  const state = show ? "show" : "hide"

  const words = service.title.split(" ")

  return (
    <li
      ref={registerRef}
      data-front={isFront}
      style={
        {
          "--card-y": index === 0 ? "0px" : "110vh",
          "--card-s": 1,
          "--card-o": 1,
        } as CSSProperties
      }
      className="list-none services-stack:absolute services-stack:inset-0 services-stack:origin-top services-stack:will-change-transform services-stack:[transform:translate3d(0,var(--card-y),0)_scale(var(--card-s))] services-stack:opacity-[var(--card-o)] services-stack:data-[front=false]:pointer-events-none"
      onFocusCapture={() => onFocusCard(index)}
    >
      <article
        ref={cardRef}
        id={service.id}
        className="group/card relative grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#E4E4DF] bg-[var(--surface-card)] p-7 transition-[box-shadow,border-color,background-color,translate] duration-300 ease-out hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-[0_28px_60px_-34px_rgba(37,99,235,0.4)] focus-within:border-[#2563EB]/50 sm:p-11 lg:grid-cols-12 lg:gap-12 services-stack:h-full services-stack:p-9 services-stack:shadow-[0_30px_60px_-42px_rgba(17,19,24,0.35)]"
      >
        {/* Left column: copy */}
        <motion.div
          initial="hide"
          animate={state}
          variants={group(0.07, 0.05)}
          className={`space-y-5 lg:col-span-6 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
        >
          <div className="flex items-center gap-3.5">
            <motion.div
              variants={iconIn}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/20 bg-[#EEF3FB] text-[#2563EB] transition-[translate,background-color] duration-300 group-hover/card:-translate-y-0.5 group-hover/card:bg-[#E3ECFB]"
            >
              <Icon size={22} />
            </motion.div>
            <div>
              <motion.div variants={rise} className="eyebrow-mono">
                Service {service.index}
              </motion.div>
              <motion.h2
                variants={group(0.06)}
                className="font-display text-2xl font-bold text-[#111318] sm:text-3xl"
              >
                {words.map((w, i) => (
                  <Fragment key={`${w}-${i}`}>
                    <motion.span variants={word} className="inline-block">
                      {w}
                    </motion.span>
                    {i < words.length - 1 && " "}
                  </Fragment>
                ))}
              </motion.h2>
            </div>
          </div>

          {/* Decorative line that draws itself under the title */}
          <div className="h-[2px] w-full bg-[#E4E4DF]" aria-hidden="true">
            <motion.div
              className="h-full origin-left bg-[#2563EB]"
              variants={{
                hide: { scaleX: 0, transition: { duration: 0.15 } },
                show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } },
              }}
            />
          </div>

          <motion.div variants={rise} className="font-display text-lg font-semibold text-[#111318]">
            {service.headline}
          </motion.div>
          <motion.p variants={rise} className="text-base leading-relaxed text-[#525866]">
            {service.description}
          </motion.p>

          <motion.ul variants={group(0.07)} className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <motion.li
                key={item}
                variants={rise}
                className="flex items-start gap-2.5 text-sm text-[#111318]"
              >
                <DrawCheck />
                <span>{item}</span>
              </motion.li>
            ))}
          </motion.ul>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4DF] pt-4">
            <motion.ul variants={group(0.05)} className="flex flex-wrap gap-1.5">
              {service.stack.map((tech) => (
                <motion.li
                  key={tech}
                  variants={chip}
                  className="rounded-full border border-[#E4E4DF] bg-white px-2.5 py-1 font-mono-tech text-[11px] text-[#525866] transition-colors duration-300 group-hover/card:border-[#2563EB]/25"
                >
                  {tech}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div variants={rise} className="flex flex-wrap items-center gap-3">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="cta-pill-dark group/cta"
                style={{ padding: "0.7rem 1.35rem", fontSize: "0.84rem" }}
              >
                Inquire
                <span className="inline-flex transition-[translate] duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5">
                  <ArrowUpRight size={14} />
                </span>
              </Link>
              <Link
                href={`/services/${service.id}`}
                className="cta-pill-outline"
                style={{ padding: "0.7rem 1.25rem", fontSize: "0.84rem" }}
              >
                Service Details
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Right column: the existing visual panel, unchanged, with drawing brackets */}
        <motion.div
          initial="hide"
          animate={state}
          variants={panelIn}
          className={`relative lg:col-span-6 ${isReversed ? "lg:order-1" : "lg:order-2"}`}
        >
          <Bracket className="-right-2 -top-2" d="M2 2H20V20" />
          <Bracket className="-bottom-2 -left-2" d="M20 20H2V2" />
          <DistinctServiceVisual service={service} />
        </motion.div>
      </article>
    </li>
  )
}

/* ---------- progress line ---------- */

type FillValue = ReturnType<typeof useTransform<number, number>>

/** Pinned stack: the full line with six stops, living inside the pinned stage. */
function ServicesProgressStack({
  fill,
  reached,
  onJump,
}: {
  fill: FillValue
  reached: number
  onJump: (index: number) => void
}) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden services-stack:block">
      <div className="frame-full">
        {/* Right gutter keeps the line clear of the site's floating action buttons */}
        <div className="relative h-14 pr-[4.5rem]">
          <div className="relative h-full">
            <div className="absolute inset-x-0 bottom-[7px] h-px bg-[#D8D8D2]" aria-hidden="true" />
            <motion.div
              className="absolute inset-x-0 bottom-[6px] h-[2px] origin-left bg-[#2563EB]"
              style={{ scaleX: fill }}
              aria-hidden="true"
            />
            {servicesList.map((service, i) => {
              const pos = (i / (COUNT - 1)) * 100
              const align = i === 0 ? "items-start" : i === COUNT - 1 ? "items-end" : "items-center"
              const shift =
                i === 0 ? "translate-x-0" : i === COUNT - 1 ? "-translate-x-full" : "-translate-x-1/2"
              const on = i <= reached
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onJump(i)}
                  aria-label={`Go to service ${service.index}: ${service.title}`}
                  style={{ left: `${pos}%` }}
                  className={`group/tick pointer-events-auto absolute bottom-0 flex flex-col gap-2 ${align} ${shift}`}
                >
                  <span
                    className={`whitespace-nowrap font-mono-tech text-[11px] transition-colors duration-300 group-hover/tick:text-[#2563EB] ${
                      on ? "text-[#111318]" : "text-[#717786]"
                    }`}
                  >
                    {service.index} {service.title}
                  </span>
                  <span
                    className={`h-[9px] w-[9px] rounded-full border-2 transition-colors duration-300 ${
                      on ? "border-[#2563EB] bg-[#2563EB]" : "border-[#D8D8D2] bg-white"
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Normal list: a hairline pinned to the bottom edge of the screen while the list is in view. */
function ServicesProgressLine({ fill }: { fill: FillValue }) {
  return (
    <div className="pointer-events-none sticky bottom-0 z-30 h-0 services-stack:hidden" aria-hidden="true">
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#E4E4DF]/70">
        <motion.div className="h-full origin-left bg-[#2563EB]" style={{ scaleX: fill }} />
      </div>
    </div>
  )
}

/* ---------- the section ---------- */

export function ServicesShowcase() {
  const stackMode = useSyncExternalStore(subscribeStack, getStack, getStackServer)
  const stackRef = useRef(stackMode)
  stackRef.current = stackMode

  const trackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLLIElement | null)[]>([])
  const trackVisible = useInView(trackRef, { margin: "0px 0px -15% 0px" })

  const [front, setFront] = useState(0)
  const [reached, setReached] = useState(0)
  const [revealed, setRevealed] = useState<boolean[]>(() => servicesList.map((_, i) => i === 0))

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  })

  // Position along the stack, from 0 (first card) to COUNT - 1 (last card)
  const position = useTransform(scrollYProgress, (p) =>
    Math.min(COUNT - 1, Math.max(0, p * (COUNT - 1 + HOLD)))
  )
  // Progress line: complete when the last card is in front (stack) or the list is finished (normal)
  const fill = useTransform(scrollYProgress, (p) =>
    stackRef.current ? Math.min(1, (p * (COUNT - 1 + HOLD)) / (COUNT - 1)) : p
  )

  /** Writes each card's depth state as CSS variables: no React re-render per scroll frame. */
  const apply = useCallback((pos: number) => {
    const vh = window.innerHeight
    cardRefs.current.forEach((el, i) => {
      if (!el) return
      const d = pos - i
      let y = 0
      let scale = 1
      let opacity = 1
      if (d <= -1) {
        y = vh // waiting below the screen
      } else if (d < 0) {
        const t = 1 + d // 0 -> 1 while rising into place
        y = (1 - (1 - Math.pow(1 - t, 3))) * vh
      } else {
        const depth = Math.min(d, 3)
        y = -PEEK_PX * depth // covered cards drift up and recede
        scale = 1 - 0.035 * depth
        opacity = d < 1 ? 1 - 0.5 * d : Math.max(0.2, 0.5 - 0.15 * (d - 1))
      }
      el.style.setProperty("--card-y", `${y.toFixed(1)}px`)
      el.style.setProperty("--card-s", scale.toFixed(4))
      el.style.setProperty("--card-o", opacity.toFixed(3))
    })
  }, [])

  const sync = useCallback(
    (pos: number) => {
      if (!stackRef.current) return
      apply(pos)
      const nextFront = Math.min(COUNT - 1, Math.max(0, Math.floor(pos + 0.5)))
      setFront((prev) => (prev === nextFront ? prev : nextFront))
      const nextReached = Math.min(COUNT - 1, Math.max(0, Math.floor(pos + 0.02)))
      setReached((prev) => (prev === nextReached ? prev : nextReached))
      setRevealed((prev) => {
        const next = servicesList.map((_, i) => pos - i > -0.55)
        return next.every((v, i) => v === prev[i]) ? prev : next
      })
    },
    [apply]
  )

  useMotionValueEvent(position, "change", sync)

  // Initial placement, and again when the stack switches on or the window is resized.
  useEffect(() => {
    if (!stackMode) return
    sync(position.get())
    const onResize = () => sync(position.get())
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [stackMode, sync, position])

  const scrollToIndex = useCallback((index: number, behavior: ScrollBehavior = "smooth") => {
    const track = trackRef.current
    if (!track) return
    const top = track.getBoundingClientRect().top + window.scrollY
    const step = (window.innerHeight * STEP_VH) / 100
    window.scrollTo({ top: top + index * step + 1, behavior })
  }, [])

  // Links like #erp-systems must land on the right card, not on a hidden stage position.
  useEffect(() => {
    if (!stackMode) return

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const anchor = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null
      if (!anchor) return
      const url = new URL(anchor.href, window.location.href)
      if (url.pathname !== window.location.pathname) return
      const index = servicesList.findIndex((s) => `#${s.id}` === url.hash)
      if (index < 0) return
      e.preventDefault()
      scrollToIndex(index)
    }
    document.addEventListener("click", onClick, true)

    // Arriving from another page (for example /services#ai-and-data-science)
    const index = servicesList.findIndex((s) => `#${s.id}` === window.location.hash)
    const timers: number[] = []
    if (index >= 0) {
      timers.push(window.setTimeout(() => scrollToIndex(index, "auto"), 60))
      timers.push(window.setTimeout(() => scrollToIndex(index, "auto"), 450))
    }

    return () => {
      document.removeEventListener("click", onClick, true)
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [stackMode, scrollToIndex])

  // Keyboard users tabbing into a covered card bring it to the front.
  const onFocusCard = useCallback(
    (index: number) => {
      if (stackRef.current && index !== front) scrollToIndex(index, "auto")
    },
    [front, scrollToIndex]
  )

  return (
    <section
      aria-label="Charvex Global services"
      className="w-full border-b border-[#E4E4DF] bg-[var(--surface-primary)] py-16 sm:py-24 services-stack:py-0"
    >
      <div
        ref={trackRef}
        style={{ "--svc-track": `${TRACK_VH}vh` } as CSSProperties}
        className="relative services-stack:h-[var(--svc-track)] services-stack:overflow-clip"
      >
        <div className="services-stack:sticky services-stack:top-0 services-stack:flex services-stack:h-screen services-stack:items-center services-stack:py-24">
          <div className="frame-full services-stack:w-full">
            <ol className="grid gap-12 services-stack:relative services-stack:block services-stack:h-[min(37rem,calc(100vh-12.5rem))] services-stack:2xl:h-[min(33rem,calc(100vh-12.5rem))]">
              {servicesList.map((service, i) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={i}
                  stackMode={stackMode}
                  stackReveal={revealed[i] && trackVisible}
                  isFront={front === i}
                  registerRef={(el) => {
                    cardRefs.current[i] = el
                  }}
                  onFocusCard={onFocusCard}
                />
              ))}
            </ol>
          </div>

          <ServicesProgressStack fill={fill} reached={reached} onJump={(i) => scrollToIndex(i)} />
        </div>

        <ServicesProgressLine fill={fill} />
      </div>
    </section>
  )
}
