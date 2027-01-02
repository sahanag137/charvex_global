"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink, Layers, X } from "lucide-react"
import {
  charvexPlatforms,
  clientProjects,
  type ClientProject,
  type PlatformItem,
} from "@/lib/charvex-source"
import { PortraitProjectCard } from "./portrait-project-card"
import { ProjectPreviewFrame } from "./project-preview-frame"
import { ScrollRule } from "./motion-primitives"

const EASE = [0.22, 1, 0.36, 1] as const

const categories = [
  "All",
  "School Management System",
  "Education",
  "Corporate",
  "Business",
  "Manufacturing",
] as const

function PlatformCard({
  platform,
  index,
  reduceMotion,
}: {
  platform: PlatformItem
  index: number
  reduceMotion: boolean
}) {
  const cardInner = (
    <>
      <div className="space-y-4">
        <div className="flex items-center justify-end">
          <ArrowUpRight
            size={16}
            className="text-[#717786] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]"
          />
        </div>

        {platform.screenshot && (
          <div className="aspect-[16/10] overflow-hidden rounded-xl border border-[#E4E4DF] bg-[#F8F9FB]">
            <motion.img
              src={platform.screenshot}
              alt={`${platform.name} platform screenshot`}
              loading="lazy"
              initial={reduceMotion ? false : { opacity: 0.85, scale: 1.03 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ duration: 0.65, delay: index * 0.08, ease: EASE }}
              className="h-full w-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        )}

        <div>
          <h3 className="font-display text-2xl font-bold text-[#111318] transition-colors duration-200 group-hover:text-[#2563EB]">
            {platform.name}
          </h3>
          <div className="mb-2.5 mt-1 font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#2563EB]">
            {platform.tag}
          </div>
          <p className="text-sm leading-relaxed text-[#525866]">{platform.description}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#E4E4DF] pt-4 font-mono-tech text-[10px] font-medium text-[#2563EB]">
        <span className="truncate">
          {platform.external ? platform.url : "Explore within Charvex website"}
        </span>
        <ExternalLink
          size={13}
          className="shrink-0 transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
        />
      </div>
    </>
  )

  const className =
    "group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-[#E4E4DF] bg-white p-6 shadow-[0_1px_2px_rgba(17,19,24,0.04),0_14px_34px_-18px_rgba(17,19,24,0.12)] transition-[border-color,box-shadow] duration-300 hover:border-[#2563EB]/55 hover:shadow-[0_2px_4px_rgba(17,19,24,0.04),0_24px_48px_-18px_rgba(37,99,235,0.22)]"

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 26, rotateX: 5 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: false, amount: "some" }}
      whileHover={reduceMotion ? undefined : { y: -6, rotateX: 1.5, scale: 1.01 }}
      transition={{ duration: 0.56, delay: index * 0.08, ease: EASE }}
      style={reduceMotion ? undefined : { transformPerspective: 1100 }}
      className="cx-reveal h-full"
    >
      {platform.external ? (
        <a
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {cardInner}
        </a>
      ) : (
        <Link href={platform.url} className={className}>
          {cardInner}
        </Link>
      )}
    </motion.div>
  )
}

const AUTO_SCROLL_SPEED_PX_PER_SEC = 52
const ESTIMATED_CARD_STRIDE_PX = 364
const INTERACTION_RESUME_DELAY_MS = 1400

export function ProjectsPortfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [inspectProject, setInspectProject] = useState<ClientProject | null>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const primaryGroupRef = useRef<HTMLDivElement>(null)
  const scrollPosRef = useRef(0)
  const hoveredCardKeysRef = useRef<Set<string>>(new Set())
  const isFocusedRef = useRef(false)
  const isPointerDownRef = useRef(false)
  const resumeAtRef = useRef(0)
  const reduceMotion = !!useReducedMotion()

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: clientProjects.length }
    for (const project of clientProjects) {
      counts[project.category] = (counts[project.category] ?? 0) + 1
    }
    return counts
  }, [])

  const filtered = useMemo(
    () =>
      selectedCategory === "All"
        ? clientProjects
        : clientProjects.filter((project) => project.category === selectedCategory),
    [selectedCategory]
  )

  // Marquee runs in "All" (9 unique projects) and "Education" (5 unique projects). Other filtered views show exact unique matches.
  const isMarqueeMode =
    !reduceMotion && (selectedCategory === "All" || selectedCategory === "Education")

  useEffect(() => {
    scrollPosRef.current = 0
    hoveredCardKeysRef.current.clear()
    isFocusedRef.current = false
    isPointerDownRef.current = false
    resumeAtRef.current = 0
    if (railRef.current) {
      railRef.current.scrollLeft = 0
    }
  }, [selectedCategory])

  useEffect(() => {
    if (!inspectProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspectProject(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [inspectProject])

  // Continuous seamless automatic horizontal scrolling with constant px/s speed ("All" mode only)
  useEffect(() => {
    if (!isMarqueeMode || filtered.length === 0) return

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
        inspectProject !== null ||
        now < resumeAtRef.current

      if (!paused && rail && primaryGroup) {
        const halfWidth = primaryGroup.offsetWidth
        if (halfWidth > 0) {
          let nextPos = scrollPosRef.current + AUTO_SCROLL_SPEED_PX_PER_SEC * dt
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
  }, [filtered.length, inspectProject, isMarqueeMode])

  const syncScrollPosition = () => {
    const rail = railRef.current
    const primaryGroup = primaryGroupRef.current
    if (!rail || !isMarqueeMode || !primaryGroup) return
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
    resumeAtRef.current = performance.now() + INTERACTION_RESUME_DELAY_MS
  }

  const moveRail = (direction: "previous" | "next") => {
    const rail = railRef.current
    const primaryGroup = primaryGroupRef.current
    if (!rail || !isMarqueeMode) return
    const card = rail.querySelector<HTMLElement>("[data-project-card]")
    const distance = card ? card.offsetWidth + 24 : ESTIMATED_CARD_STRIDE_PX
    const halfWidth = primaryGroup?.offsetWidth ?? 0

    if (halfWidth > 0) {
      pauseBriefly()
      let target = scrollPosRef.current + (direction === "next" ? distance : -distance)
      if (target < 0) {
        const jumped = scrollPosRef.current + halfWidth
        rail.scrollLeft = jumped
        scrollPosRef.current = jumped
        target = jumped - distance
      } else if (target >= halfWidth) {
        const jumped = scrollPosRef.current - halfWidth
        rail.scrollLeft = Math.max(0, jumped)
        scrollPosRef.current = Math.max(0, jumped)
        target = scrollPosRef.current + distance
      }
      scrollPosRef.current = target
      rail.scrollTo({ left: target, behavior: "smooth" })
      return
    }

    rail.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: reduceMotion ? "auto" : "smooth",
    })
  }

  return (
    <>
      <section className="w-full overflow-visible border-b border-[#E4E4DF] bg-white py-16 sm:py-20 lg:py-24">
        <div className="frame-full">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="cx-reveal mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-[#E4E4DF] pb-7"
          >
            <div className="space-y-4">
              <div className="eyebrow-mono">Client work</div>
              <div className="flex max-w-4xl flex-wrap gap-2">
                {categories.map((category) => {
                  const active = selectedCategory === category
                  const count = categoryCounts[category] ?? 0
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category)
                        scrollPosRef.current = 0
                        hoveredCardKeysRef.current.clear()
                        if (railRef.current) {
                          railRef.current.scrollLeft = 0
                        }
                      }}
                      aria-pressed={active}
                      className="relative inline-flex items-center gap-1.5 rounded-full border border-[#E4E4DF] bg-[#F6F5F1] px-3.5 py-2 text-xs font-semibold transition-colors duration-200 hover:border-[#2563EB]/45"
                      style={{ color: active ? "#FFFFFF" : "#111318" }}
                    >
                      {active && (
                        <motion.span
                          layoutId="projects-category-active"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#111318]"
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                      <span
                        className="relative z-10 font-mono-tech text-[10px]"
                        style={{ color: active ? "rgba(255,255,255,0.72)" : "#717786" }}
                      >
                        {count}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {isMarqueeMode && (
              <div className="flex items-center gap-3">
                <motion.button
                  type="button"
                  whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                  onClick={() => moveRail("previous")}
                  aria-label="Scroll projects left"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE0E8] text-[#111318] transition-colors duration-200 hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <ArrowLeft size={16} />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                  onClick={() => moveRail("next")}
                  aria-label="Scroll projects right"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE0E8] text-[#111318] transition-colors duration-200 hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <ArrowRight size={16} />
                </motion.button>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
            className="cx-reveal mb-5 flex items-center justify-between gap-4"
          >
            <p className="text-sm text-[#717786]">
              {selectedCategory === "All"
                ? "Selected client deployments"
                : `Showing ${filtered.length} ${filtered.length === 1 ? "project" : "projects"} in ${selectedCategory}`}
            </p>
            {isMarqueeMode ? (
              <p className="hidden font-mono-tech text-[10px] uppercase tracking-wider text-[#9AA0AA] sm:block">
                Hover a card to pause · Swipe to explore
              </p>
            ) : (
              selectedCategory !== "All" && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All")}
                  className="font-mono-tech text-[11px] uppercase tracking-wider text-[#2563EB] hover:underline"
                >
                  View all projects
                </button>
              )
            )}
          </motion.div>

          {isMarqueeMode ? (
            <div
              ref={railRef}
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
              data-testid="projects-auto-rail"
              style={{ perspective: "1400px" }}
              className="flex w-full items-stretch overflow-x-auto overflow-y-visible scroll-auto pb-8 pt-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              aria-label="Client project showcase"
            >
              <div
                ref={primaryGroupRef}
                data-testid="projects-primary-group"
                className="flex shrink-0 items-stretch gap-6 pr-6"
              >
                {filtered.map((project, sourceIndex) => (
                  <div
                    key={project.slug}
                    data-project-card
                    className="w-[290px] shrink-0 sm:w-[320px] lg:w-[340px]"
                  >
                    <PortraitProjectCard
                      project={project}
                      index={sourceIndex}
                      onInspect={setInspectProject}
                      onHoverChange={(hovering) => handleCardHoverChange(project.slug, hovering)}
                    />
                  </div>
                ))}
              </div>

              <div
                aria-hidden="true"
                inert={true}
                data-testid="projects-clone-group"
                className="flex shrink-0 items-stretch gap-6 pr-6"
              >
                {filtered.map((project, sourceIndex) => (
                  <div
                    key={`clone-${project.slug}`}
                    className="w-[290px] shrink-0 sm:w-[320px] lg:w-[340px]"
                  >
                    <PortraitProjectCard
                      project={project}
                      index={sourceIndex}
                      onInspect={setInspectProject}
                      onHoverChange={(hovering) =>
                        handleCardHoverChange(`clone-${project.slug}`, hovering)
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EASE }}
                data-testid="projects-filtered-grid"
                style={{ perspective: "1400px" }}
                className="grid grid-cols-1 gap-8 pb-8 pt-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filtered.map((project, index) => (
                  <div key={project.slug} data-project-card className="w-full max-w-[380px] mx-auto sm:mx-0">
                    <PortraitProjectCard
                      project={project}
                      index={index}
                      onInspect={setInspectProject}
                    />
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}

          <div className="mt-2 flex items-center gap-3">
            <ScrollRule origin="right" className="flex-1" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8A909B]">
              {filtered.length} {filtered.length === 1 ? "project" : "projects"}
            </span>
            <ScrollRule origin="left" className="flex-1" />
          </div>
        </div>
      </section>

      {/* Internal ecosystem platforms — light theme matching the Charvex design system */}
      <section
        id="platforms"
        className="w-full scroll-mt-24 border-t border-[#E4E4DF] bg-[#F6F5F1] py-20 text-[#111318] sm:py-24 lg:py-28 grid-blueprint"
      >
        <div className="frame-full">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="cx-reveal mb-12 flex flex-wrap items-end justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="eyebrow-mono">Existing platforms</div>
              <h2 className="display-section text-[#111318]">The Charvex ecosystem.</h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[#525866] sm:text-base">
                Internal platforms and portals supporting the Charvex digital ecosystem.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E4DF] bg-white px-3.5 py-2 font-mono-tech text-xs text-[#525866] shadow-[0_1px_2px_rgba(17,19,24,0.03)]">
              <Layers size={14} className="text-[#2563EB]" />
              <span>3 platforms</span>
            </div>
          </motion.div>

          <ScrollRule className="mb-10" />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {charvexPlatforms.map((platform, index) => (
              <PlatformCard
                key={platform.slug}
                platform={platform}
                index={index}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Accessible project preview dialog */}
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
              aria-labelledby="project-preview-title"
              initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.96, rotateX: 4 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.34, ease: EASE }}
              style={reduceMotion ? undefined : { transformPerspective: 1200 }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E4E4DF] bg-white p-6 shadow-[0_32px_80px_rgba(17,19,24,0.28)] sm:p-8"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#E4E4DF] pb-4 mb-6">
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                    <span className="eyebrow-mono">{inspectProject.category}</span>
                  </div>
                  <h3
                    id="project-preview-title"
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

              {/* Balanced Two-Column Composition: Compact Screenshot + Project Narrative */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5 space-y-4">
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0.85, y: 8, rotateY: -4 }}
                    animate={{ opacity: 1, y: 0, rotateY: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    style={reduceMotion ? undefined : { transformPerspective: 1000 }}
                    className="group rounded-2xl ring-1 ring-[#2563EB]/15 shadow-[0_18px_40px_-20px_rgba(37,99,235,0.24)]"
                  >
                    <ProjectPreviewFrame project={inspectProject} compact />
                  </motion.div>

                  <div className="flex flex-wrap gap-1.5">
                    {inspectProject.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-[#E4E4DF] bg-[#F6F5F1] px-2.5 py-1 font-mono-tech text-[11px] text-[#525866]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-4">
                  <div className="space-y-1.5">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#717786]">
                      Project Purpose
                    </div>
                    <p className="text-sm leading-relaxed text-[#111318] sm:text-[0.95rem]">
                      {inspectProject.description}
                    </p>
                  </div>

                  {(inspectProject.challenge || inspectProject.solution) && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                      {inspectProject.challenge && (
                        <div className="rounded-xl border border-[#E4E4DF] bg-[#F6F5F1] p-4 space-y-1">
                          <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#717786]">
                            Problem Addressed
                          </div>
                          <p className="text-xs leading-relaxed text-[#111318] sm:text-sm">
                            {inspectProject.challenge}
                          </p>
                        </div>
                      )}
                      {inspectProject.solution && (
                        <div className="rounded-xl border border-[#2563EB]/25 bg-[#EEF3FB]/55 p-4 space-y-1">
                          <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#2563EB]">
                            Solution Delivered
                          </div>
                          <p className="text-xs leading-relaxed text-[#111318] sm:text-sm">
                            {inspectProject.solution}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {inspectProject.capabilities && inspectProject.capabilities.length > 0 && (
                    <div className="space-y-2">
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#717786]">
                        Key Focus Areas
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {inspectProject.capabilities.map((cap) => (
                          <span
                            key={cap}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111318]"
                          >
                            <CheckCircle2 size={13} className="text-[#2563EB] shrink-0" />
                            {cap}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-2 flex flex-wrap items-center justify-end gap-3 border-t border-[#E4E4DF] pt-4">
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
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}