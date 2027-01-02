"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Maximize2,
  Quote,
  Globe2,
  Database,
  Brain,
  Palette,
  Cpu,
  Workflow,
  CheckCircle2,
  X,
} from "lucide-react"
import {
  brandAssets,
  clientProjects,
  homepageContent,
  servicesList,
  testimonialsList,
  type ClientProject,
  type ServiceItem,
} from "@/lib/charvex-source"
import { ImageReveal, Reveal, SectionIntro, Stagger, StaggerItem } from "./motion-primitives"
import { ProjectPreviewFrame } from "./project-preview-frame"

/* ── SECTION 01: EDITORIAL COMPANY IDENTITY BAND ─────────────── */
export function IdentityBand() {
  return (
    <section className="w-full bg-[var(--surface-primary)] py-20 sm:py-28 border-b border-[#E4E4DF]">
      <div className="frame-full">
        <SectionIntro
          eyebrow="Identity & Purpose"
          title="Technology structured around clarity, control, and enterprise scale."
          description="Every engagement combines full-stack engineering, practical AI, and design discipline under Charvex Global."
          className="mb-14"
        />

        <div className="bg-[var(--surface-card)] border border-[#E4E4DF] rounded-2xl divide-y divide-[#E4E4DF] px-6 sm:px-8">
          {homepageContent.identityPillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.06}>
              <div className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start group">
                <div className="lg:col-span-5">
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#111318] group-hover:text-[#2563EB] transition-colors">
                    {pillar.title}
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-base sm:text-lg text-[#525866] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── SECTION 02: VERIFIED COMPANY STATISTICS BAND ────────────── */
export function StatsBand() {
  return (
    <section className="w-full bg-[#F6F5F1] py-16 sm:py-20 border-b border-[#E4E4DF]">
      <div className="frame-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 space-y-2">
            <div className="eyebrow-mono">Verified Figures</div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111318]">
              Proven delivery momentum across sectors.
            </h2>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {homepageContent.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="bg-[var(--surface-card)] border border-[#E4E4DF] rounded-2xl p-6 sm:p-7">
                  <div
                    className="font-display font-bold tracking-tight text-[#2563EB]"
                    style={{ fontSize: "clamp(2.5rem, 4.5vw, 3.75rem)", lineHeight: 1 }}
                  >
                    {stat.value}
                  </div>
                  <div className="font-display font-semibold text-base text-[#111318] mt-3">
                    {stat.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── SECTION 03: INTERACTIVE 6 SERVICES STAGE ────────────────── */
const serviceIcons = {
  web: Globe2,
  erp: Database,
  ml: Brain,
  design: Palette,
  ai: Cpu,
  devops: Workflow,
}

function ServiceVisualCard({ active }: { active: ServiceItem }) {
  const Icon = serviceIcons[active.visualKind]
  return (
    <div className="rounded-3xl border border-[#E4E4DF] bg-[var(--surface-card)] p-7 sm:p-9 space-y-7 relative overflow-hidden shadow-[0_14px_34px_rgba(17,19,24,0.05)]">
      <div className="flex items-center justify-between relative z-10 border-b border-[#E4E4DF] pb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#EEF3FB] border border-[#2563EB]/20 flex items-center justify-center text-[#2563EB]">
            <Icon size={20} />
          </div>
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#2563EB]">
              Discipline
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111318]">
              {active.title}
            </h3>
          </div>
        </div>
        <span className="font-mono-tech text-[11px] text-[#717786] hidden sm:inline">
          ACTIVE SPEC
        </span>
      </div>

      <div className="space-y-3 relative z-10">
        <div className="font-display font-semibold text-lg text-[#111318] leading-snug">
          {active.headline}
        </div>
        <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
          {active.description}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10">
        {active.deliverables.map((item) => (
          <div
            key={item}
            className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[var(--surface-primary)] border border-[#E4E4DF] text-xs sm:text-sm text-[#111318]"
          >
            <CheckCircle2 size={15} className="text-[#2563EB] shrink-0 mt-0.5" />
            <span>{item}</span>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-[#E4E4DF] flex flex-wrap items-center justify-between gap-4 relative z-10">
        <div className="flex flex-wrap gap-1.5">
          {active.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full border border-[#E4E4DF] bg-[var(--surface-primary)] text-[#525866]"
            >
              {tech}
            </span>
          ))}
        </div>

        <Link
          href={`/services/${active.id}`}
          className="link-underline inline-flex items-center gap-2 text-sm font-display font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
        >
          <span>Full Service Details</span>
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </div>
  )
}

export function ServicesBand({
  eyebrow = "Capabilities",
  title = "Six core capabilities built to work in concert.",
  description = "Hover over a service on desktop or tap the arrow on mobile to inspect how Charvex Global architects software, models, interfaces, and pipelines.",
  showExploreLink = true,
  className = "",
}: {
  eyebrow?: string
  title?: string
  description?: string
  showExploreLink?: boolean
  className?: string
} = {}) {
  const [activeId, setActiveId] = useState(servicesList[0].id)
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(servicesList[0].id)
  const reduceMotion = !!useReducedMotion()
  const activeService = servicesList.find((s) => s.id === activeId) ?? servicesList[0]

  return (
    <section
      className={`w-full bg-[var(--surface-primary)] text-[#111318] py-20 sm:py-28 border-b border-[#E4E4DF] relative overflow-hidden ${className}`}
    >
      <div className="frame-full relative z-10">
        <SectionIntro
          eyebrow={eyebrow}
          title={title}
          description={description}
          rightSlot={
            showExploreLink ? (
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--surface-card)] border border-[#E4E4DF] text-sm font-display font-semibold text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors w-fit"
              >
                Explore Services
                <ArrowUpRight size={15} />
              </Link>
            ) : undefined
          }
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Interactive Service List (hover on desktop, tap arrow accordion on mobile) */}
          <div className="lg:col-span-5 rounded-2xl bg-[var(--surface-card)] border border-[#E4E4DF] divide-y divide-[#E4E4DF] px-5">
            {servicesList.map((service) => {
              const selected = service.id === activeId
              const mobileOpen = service.id === mobileExpandedId
              const Icon = serviceIcons[service.visualKind]

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  className="py-4 sm:py-5"
                >
                  <div className="flex items-center justify-between gap-4 px-1">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveId(service.id)
                        setMobileExpandedId((prev) => (prev === service.id ? null : service.id))
                      }}
                      onFocus={() => setActiveId(service.id)}
                      aria-expanded={mobileOpen}
                      className="flex-1 min-w-0 text-left flex items-center justify-between gap-4 group"
                    >
                      <div className="min-w-0">
                        <div
                          className="font-display font-bold text-lg sm:text-xl transition-colors"
                          style={{ color: selected ? "#111318" : "#525866" }}
                        >
                          {service.title}
                        </div>
                        <div className="text-xs text-[#717786] mt-1 line-clamp-1">
                          {service.description}
                        </div>
                      </div>

                      {/* Desktop indicator arrow */}
                      <span
                        className="hidden lg:flex w-9 h-9 rounded-full border items-center justify-center shrink-0 transition-all"
                        style={{
                          borderColor: selected ? "#2563EB" : "#E4E4DF",
                          background: selected ? "#2563EB" : "#FFFFFF",
                          color: selected ? "#FFFFFF" : "#111318",
                        }}
                      >
                        <ArrowRight size={14} />
                      </span>

                      {/* Mobile touch-friendly expand/collapse arrow */}
                      <span
                        className="flex lg:hidden w-9 h-9 rounded-full border items-center justify-center shrink-0 transition-all"
                        style={{
                          borderColor: mobileOpen ? "#2563EB" : "#E4E4DF",
                          background: mobileOpen ? "#2563EB" : "#FFFFFF",
                          color: mobileOpen ? "#FFFFFF" : "#111318",
                        }}
                        aria-hidden="true"
                      >
                        <ChevronDown
                          size={16}
                          className="transition-transform duration-300"
                          style={{ transform: mobileOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                        />
                      </span>
                    </button>
                  </div>

                  {/* Mobile inline expandable explanation */}
                  <AnimatePresence initial={false}>
                    {mobileOpen && (
                      <motion.div
                        key={`mobile-${service.id}`}
                        initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:hidden overflow-hidden"
                      >
                        <div className="mt-4 mx-1 rounded-2xl border border-[#E4E4DF] bg-[#F6F5F1] p-5 space-y-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-[#EEF3FB] border border-[#2563EB]/20 flex items-center justify-center text-[#2563EB] shrink-0">
                              <Icon size={17} />
                            </div>
                            <div className="font-display font-semibold text-base text-[#111318] leading-snug">
                              {service.headline}
                            </div>
                          </div>
                          <p className="text-sm text-[#525866] leading-relaxed">
                            {service.description}
                          </p>
                          <div className="grid grid-cols-1 gap-2">
                            {service.deliverables.map((d) => (
                              <div key={d} className="flex items-start gap-2 text-xs sm:text-sm text-[#111318]">
                                <CheckCircle2 size={14} className="text-[#2563EB] shrink-0 mt-0.5" />
                                <span>{d}</span>
                              </div>
                            ))}
                          </div>
                          <div className="pt-3 border-t border-[#E4E4DF] flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap gap-1.5">
                              {service.stack.slice(0, 4).map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2 py-0.5 rounded bg-white border border-[#E4E4DF] font-mono-tech text-[10px] text-[#525866]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                            <Link
                              href={`/services/${service.id}`}
                              className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#2563EB]"
                            >
                              Service Details
                              <ArrowUpRight size={14} />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Right Animated Explanation Panel (Desktop) */}
          <div className="hidden lg:block lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: reduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <ServiceVisualCard active={activeService} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── SECTION 04: SELECTED CLIENT WORK & PLATFORMS ────────────── */
export function SelectedWorkBand() {
  const [activeSpotlight, setActiveSpotlight] = useState(0)
  const [inspectProject, setInspectProject] = useState<ClientProject | null>(null)
  const featuredList = clientProjects.slice(0, 4)

  useEffect(() => {
    if (!inspectProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspectProject(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [inspectProject])

  return (
    <>
      <section className="w-full bg-[#F6F5F1] py-20 sm:py-28 border-b border-[#E4E4DF]">
        <div className="frame-full">
          <SectionIntro
            eyebrow="Selected Work"
            title="Client systems and platforms live in production."
            description="Preserving every verified client deployment delivered by Charvex Global alongside our internal ecosystem portals."
            className="mb-14"
          />

          {/* MSH 4-column desktop showcase grid with direct official logos & Preview modal */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {featuredList.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.06}>
                <article
                  onMouseEnter={() => setActiveSpotlight(idx)}
                  onClick={() => setInspectProject(project)}
                  className="group bg-white border border-[#E4E4DF] rounded-2xl p-5 h-full flex flex-col justify-between transition-all duration-300 hover:border-[#2563EB]/60 hover:shadow-[0_18px_42px_rgba(17,19,24,0.08)] cursor-pointer"
                >
                  <div>
                    <ImageReveal delay={idx * 0.06}>
                      <div
                        className="relative flex w-full items-center justify-center overflow-hidden px-4 py-3"
                        style={{ aspectRatio: "16 / 10" }}
                      >
                        {project.logo ? (
                          <img
                            src={project.logo}
                            alt={project.logoAlt || `${project.name} official logo`}
                            loading="lazy"
                            decoding="async"
                            className="h-full max-h-[168px] w-auto max-w-[90%] object-contain object-center transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <span className="text-center font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#717786]">
                            Logo Unavailable
                          </span>
                        )}
                      </div>
                    </ImageReveal>

                    <div className="px-1 pt-4 space-y-2">
                      <div>
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#2563EB]">
                          {project.category}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-xl text-[#111318]">
                        {project.name}
                      </h3>
                      <p className="text-sm text-[#525866] leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-1 pt-4 mt-5 border-t border-[#E4E4DF] flex items-center justify-between gap-2">
                    {project.visitUrl ? (
                      <a
                        href={project.visitUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="link-underline inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 text-xs font-display font-semibold text-[#111318] hover:text-[#2563EB] transition-colors"
                      >
                        Visit the Project
                        <ArrowUpRight size={14} className="shrink-0" />
                      </a>
                    ) : (
                      <span className="font-mono-tech text-[11px] text-[#717786]">
                        Private Engagement
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        setInspectProject(project)
                      }}
                      aria-label={`Inspect ${project.name} project details`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F6F5F1] border border-[#E4E4DF] text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] font-mono-tech text-[10px] font-medium transition-colors"
                    >
                      <Maximize2 className="w-3 h-3" />
                      Preview
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible project website screenshot preview dialog */}
      <AnimatePresence>
        {inspectProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectProject(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="home-project-preview-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl space-y-5 overflow-y-auto rounded-2xl border border-[#E4E4DF] bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="eyebrow-mono mb-1">
                    {inspectProject.category}
                  </div>
                  <h3
                    id="home-project-preview-title"
                    className="font-display text-2xl font-bold text-[#111318] sm:text-3xl"
                  >
                    {inspectProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectProject(null)}
                  aria-label="Close project preview"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E4E4DF] text-[#111318] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <X size={16} />
                </button>
              </div>

              <ProjectPreviewFrame project={inspectProject} />

              <p className="text-sm leading-relaxed text-[#525866] sm:text-base">
                {inspectProject.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4DF] pt-4">
                <div className="flex flex-wrap gap-2">
                  {inspectProject.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-[#E4E4DF] bg-[#F6F5F1] px-3 py-1 font-mono-tech text-xs text-[#525866]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
                <a
                  href={inspectProject.visitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-pill-dark"
                >
                  Visit the Project
                  <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ── SECTION 05: CLIENT & PARTNER PERSPECTIVES (SAMPLE MARQUEE) ── */
const TESTIMONIAL_EASE = [0.22, 1, 0.36, 1] as const
const TESTIMONIAL_MARQUEE_SPEED_PX_PER_SEC = 40
const TESTIMONIAL_CARD_GAP_PX = 24
const TESTIMONIAL_RESUME_DELAY_MS = 1400

export function TestimonialsBand() {
  const [repeatCount, setRepeatCount] = useState(1)
  const sectionRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const primaryGroupRef = useRef<HTMLDivElement>(null)
  const scrollPosRef = useRef(0)
  const hoveredCardKeysRef = useRef<Set<string>>(new Set())
  const isFocusedRef = useRef(false)
  const isPointerDownRef = useRef(false)
  const resumeAtRef = useRef(0)
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 })
  const reduceMotion = !!useReducedMotion()
  const shouldShow = reduceMotion || isInView

  const cycleItems = useMemo(() => {
    const items: Array<{ item: (typeof testimonialsList)[number]; sourceIndex: number; cycleKey: string }> = []
    const copies = reduceMotion ? 1 : repeatCount
    for (let copy = 0; copy < copies; copy++) {
      for (let i = 0; i < testimonialsList.length; i++) {
        items.push({
          item: testimonialsList[i],
          sourceIndex: i,
          cycleKey: `${testimonialsList[i].name}-c${copy}`,
        })
      }
    }
    return items
  }, [repeatCount, reduceMotion])

  const measureRepeatCount = useCallback(() => {
    if (reduceMotion || !railRef.current || testimonialsList.length === 0) {
      setRepeatCount(1)
      return
    }
    const viewportWidth = railRef.current.clientWidth || window.innerWidth
    const sampleCard = railRef.current.querySelector<HTMLElement>("[data-testimonial-slot]")
    const cardWidth = sampleCard ? sampleCard.offsetWidth : 360
    const stride = Math.max(1, cardWidth + TESTIMONIAL_CARD_GAP_PX)
    const baseGroupWidth = testimonialsList.length * stride
    const needed = Math.max(1, Math.ceil((viewportWidth + stride) / baseGroupWidth))
    setRepeatCount((prev) => (prev === needed ? prev : needed))
  }, [reduceMotion])

  useEffect(() => {
    measureRepeatCount()
    if (!railRef.current || typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(() => measureRepeatCount())
    observer.observe(railRef.current)
    return () => observer.disconnect()
  }, [measureRepeatCount])

  useEffect(() => {
    if (reduceMotion || testimonialsList.length === 0) return

    let frameId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const rail = railRef.current
      const primaryGroup = primaryGroupRef.current
      const paused =
        !rail ||
        !primaryGroup ||
        document.hidden ||
        hoveredCardKeysRef.current.size > 0 ||
        isFocusedRef.current ||
        isPointerDownRef.current ||
        now < resumeAtRef.current

      if (!paused && rail && primaryGroup) {
        const halfWidth = primaryGroup.offsetWidth
        if (halfWidth > 0) {
          let nextPos = scrollPosRef.current + TESTIMONIAL_MARQUEE_SPEED_PX_PER_SEC * dt
          if (nextPos >= halfWidth) {
            nextPos -= halfWidth
          }
          scrollPosRef.current = nextPos
          rail.scrollLeft = nextPos
        }
      }

      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [reduceMotion, repeatCount])

  const syncScrollPosition = () => {
    const rail = railRef.current
    const primaryGroup = primaryGroupRef.current
    if (!rail || reduceMotion || !primaryGroup) return
    const halfWidth = primaryGroup.offsetWidth
    if (halfWidth <= 0) return
    if (rail.scrollLeft >= halfWidth) {
      const wrapped = rail.scrollLeft - halfWidth
      rail.scrollLeft = wrapped
      scrollPosRef.current = wrapped
    } else {
      scrollPosRef.current = rail.scrollLeft
    }
  }

  const handleCardHoverChange = (cardKey: string, hovering: boolean) => {
    if (hovering) {
      hoveredCardKeysRef.current.add(cardKey)
    } else {
      hoveredCardKeysRef.current.delete(cardKey)
      syncScrollPosition()
    }
  }

  const pauseBriefly = () => {
    resumeAtRef.current = performance.now() + TESTIMONIAL_RESUME_DELAY_MS
  }

  const renderCard = (
    t: (typeof testimonialsList)[number],
    cardKey: string,
    staggerIdx: number,
    isClone = false
  ) => {
    const staggerDelay = reduceMotion ? 0 : Math.min(staggerIdx * 0.06, 0.3)
    return (
      <div
        key={cardKey}
        data-testimonial-slot={!isClone ? "true" : undefined}
        className="w-[290px] shrink-0 sm:w-[340px] lg:w-[360px]"
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{
            duration: reduceMotion ? 0 : 0.48,
            delay: staggerDelay,
            ease: TESTIMONIAL_EASE,
          }}
          className="h-full"
        >
          <blockquote
            data-testid="testimonial-card"
            onMouseEnter={() => handleCardHoverChange(cardKey, true)}
            onMouseLeave={() => handleCardHoverChange(cardKey, false)}
            className="flex h-[290px] w-full flex-col justify-between rounded-2xl border border-[#E4E4DF] bg-[var(--surface-card)] p-7 shadow-[0_8px_24px_rgba(17,19,24,0.04)] transition-[translate,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-[7px] hover:shadow-[0_18px_40px_rgba(17,19,24,0.09)]"
          >
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <motion.span
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.78 }}
                  animate={shouldShow ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.78 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.42,
                    delay: staggerDelay + (reduceMotion ? 0 : 0.06),
                    ease: TESTIMONIAL_EASE,
                  }}
                  className="inline-block origin-center"
                >
                  <Quote size={20} className="text-[#2563EB]/60" />
                </motion.span>
                {t.theme && (
                  <span className="truncate rounded-full border border-[#E4E4DF] bg-[#F6F5F1] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[#525866]">
                    {t.theme}
                  </span>
                )}
              </div>
              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.46,
                  delay: staggerDelay + (reduceMotion ? 0 : 0.1),
                  ease: TESTIMONIAL_EASE,
                }}
                className="text-[0.95rem] font-medium leading-relaxed text-[#111318] sm:text-[1rem]"
              >
                &ldquo;{t.quote}&rdquo;
              </motion.p>
            </div>
            <footer className="mt-5 border-t border-[#E4E4DF] pt-4">
              <span className="block truncate font-display text-sm font-bold text-[#111318]">
                {t.name}
              </span>
            </footer>
          </blockquote>
        </motion.div>
      </div>
    )
  }

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-x-clip border-b border-[#E4E4DF] bg-[var(--surface-primary)] py-20 sm:py-28"
    >
      <div className="frame-full">
        <SectionIntro
          eyebrow="Client Perspectives"
          title="What Our Clients & Partners Say About Our Services and Partnerships"
          description="Building lasting relationships through meaningful solutions, trusted collaboration and shared success."
          className="mb-10"
        />
      </div>

      <div
        ref={railRef}
        data-testid="testimonials-marquee-rail"
        onFocusCapture={() => {
          isFocusedRef.current = true
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            isFocusedRef.current = false
            syncScrollPosition()
          }
        }}
        onPointerDown={() => {
          isPointerDownRef.current = true
          pauseBriefly()
        }}
        onPointerUp={() => {
          isPointerDownRef.current = false
          syncScrollPosition()
          pauseBriefly()
        }}
        onPointerCancel={() => {
          isPointerDownRef.current = false
          syncScrollPosition()
          pauseBriefly()
        }}
        onTouchStart={() => {
          isPointerDownRef.current = true
          pauseBriefly()
        }}
        onTouchEnd={() => {
          isPointerDownRef.current = false
          syncScrollPosition()
          pauseBriefly()
        }}
        onWheel={() => {
          pauseBriefly()
        }}
        onScroll={() => {
          if (
            hoveredCardKeysRef.current.size > 0 ||
            isPointerDownRef.current ||
            performance.now() < resumeAtRef.current
          ) {
            syncScrollPosition()
          }
        }}
        className={`flex w-full items-stretch overflow-x-auto overflow-y-visible scroll-auto py-4 ${
          reduceMotion
            ? "snap-x snap-mandatory gap-6 px-6 [scrollbar-color:#C8D0DD_transparent] [scrollbar-width:thin]"
            : "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        }`}
        aria-label="Client and partner perspectives marquee"
      >
        {reduceMotion ? (
          testimonialsList.map((t, idx) => renderCard(t, t.name, idx))
        ) : (
          <>
            <div
              ref={primaryGroupRef}
              data-testid="testimonials-primary-group"
              className="flex shrink-0 items-stretch gap-6 pr-6"
            >
              {cycleItems.map(({ item, sourceIndex, cycleKey }) =>
                renderCard(item, cycleKey, sourceIndex, false)
              )}
            </div>
            <div
              aria-hidden="true"
              data-testid="testimonials-clone-group"
              className="flex shrink-0 items-stretch gap-6 pr-6"
            >
              {cycleItems.map(({ item, sourceIndex, cycleKey }) =>
                renderCard(item, `clone-${cycleKey}`, sourceIndex, true)
              )}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

/* ── SECTION 06: FINAL CONTACT / START YOUR JOURNEY CTA ──────── */
export function FinalCtaBand({
  showGrid = false,
}: {
  tone?: "dark" | "page"
  showGrid?: boolean
}) {
  return (
    <section
      className={`w-full bg-[var(--surface-primary)] text-[#111318] py-20 sm:py-28 relative overflow-hidden ${showGrid ? "grid-blueprint" : ""}`}
    >
      <div className="frame-full relative z-10">
        <Stagger
          stagger={0.12}
          className="max-w-5xl mx-auto rounded-3xl bg-[#0F1F3D] border border-white/15 px-6 sm:px-12 py-12 sm:py-16 text-center space-y-6 shadow-[0_20px_50px_rgba(15,31,61,0.28)]"
        >
          <StaggerItem>
            <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#93C5FD]">
              Next Step · Collaboration
            </div>
          </StaggerItem>
          <StaggerItem>
            <h2
              className="font-display font-bold text-white tracking-tight"
              style={{ fontSize: "clamp(2.25rem, 5vw, 4.25rem)", lineHeight: 1.05 }}
            >
              {homepageContent.finalCta.heading}
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-base sm:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
              {homepageContent.finalCta.subtitle}
            </p>
          </StaggerItem>
          <StaggerItem>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={homepageContent.finalCta.href}
                className="cta-pill-blue"
                style={{ padding: "1rem 2rem", fontSize: "0.95rem" }}
              >
                <span>{homepageContent.finalCta.buttonLabel}</span>
                <ArrowUpRight size={16} />
              </Link>
              <a
                href={`mailto:${brandAssets.emails.info}`}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-white/25 bg-white/10 text-sm font-display font-semibold text-white hover:bg-white hover:text-[#0F1F3D] hover:border-white transition-colors"
              >
                <span>{brandAssets.emails.info}</span>
              </a>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
