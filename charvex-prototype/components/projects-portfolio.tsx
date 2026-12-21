"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Layers, X } from "lucide-react"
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
        <div className="flex items-center justify-between">
          <span className="font-mono-tech text-xs font-medium text-[#2563EB]">
            {platform.index}
          </span>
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
    "group flex h-full flex-col justify-between gap-6 rounded-2xl border border-[#E4E4DF] bg-white p-6 shadow-[0_1px_2px_rgba(17,19,24,0.04),0_14px_34px_-18px_rgba(17,19,24,0.12)] transition-[border-color,box-shadow] duration-300 hover:border-[#2563EB]/55 hover:shadow-[0_2px_4px_rgba(17,19,24,0.04),0_22px_44px_-18px_rgba(37,99,235,0.2)]"

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: "some" }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.52, delay: index * 0.08, ease: EASE }}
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

export function ProjectsPortfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [focusedIndex, setFocusedIndex] = useState(0)
  const [inspectProject, setInspectProject] = useState<ClientProject | null>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const reduceMotion = !!useReducedMotion()

  const filtered =
    selectedCategory === "All"
      ? clientProjects
      : clientProjects.filter((project) => project.category === selectedCategory)

  useEffect(() => {
    if (!inspectProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspectProject(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [inspectProject])

  const moveRail = (direction: "previous" | "next") => {
    if (!railRef.current) return
    const card = railRef.current.querySelector<HTMLElement>("[data-project-card]")
    const distance = card ? card.offsetWidth + 24 : 320
    railRef.current.scrollBy({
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
              <div className="eyebrow-mono">Client work / 01—09</div>
              <div className="flex max-w-4xl flex-wrap gap-2">
                {categories.map((category) => {
                  const active = selectedCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category)
                        setFocusedIndex(0)
                        if (railRef.current) {
                          railRef.current.scrollTo({
                            left: 0,
                            behavior: reduceMotion ? "auto" : "smooth",
                          })
                        }
                      }}
                      aria-pressed={active}
                      className="relative rounded-full border border-[#E4E4DF] bg-[#F6F5F1] px-3.5 py-2 text-xs font-semibold transition-colors duration-200 hover:border-[#2563EB]/45"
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
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="whitespace-nowrap font-mono-tech text-xs text-[#2563EB]">
                {String(Math.min(focusedIndex + 1, filtered.length)).padStart(2, "0")} /{" "}
                {String(filtered.length).padStart(2, "0")}
              </span>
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
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
            className="cx-reveal mb-5 flex items-center justify-between gap-4"
          >
            <p className="text-sm text-[#717786]">Selected client deployments</p>
            <p className="hidden font-mono-tech text-[10px] uppercase tracking-wider text-[#9AA0AA] sm:block">
              Swipe or scroll to explore
            </p>
          </motion.div>

          <div
            ref={railRef}
            className="flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto overflow-y-visible px-3 pb-8 pt-4 scroll-px-3 [scrollbar-color:#C8D0DD_transparent] [scrollbar-width:thin]"
            aria-label="Client project showcase"
          >
            {filtered.map((project, index) => (
              <div key={project.slug} data-project-card className="shrink-0">
                <PortraitProjectCard
                  project={project}
                  index={index}
                  onInspect={setInspectProject}
                  onFocusIndex={setFocusedIndex}
                />
              </div>
            ))}
          </div>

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
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl space-y-5 overflow-y-auto rounded-2xl border border-[#E4E4DF] bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="eyebrow-mono mb-1">
                    {inspectProject.index} · {inspectProject.category}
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
                  Visit Website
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
