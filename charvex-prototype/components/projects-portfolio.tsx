"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Layers, X } from "lucide-react"
import {
  charvexPlatforms,
  clientProjects,
  type ClientProject,
  type PlatformItem,
} from "@/lib/charvex-source"
import { PortraitProjectCard } from "./portrait-project-card"
import { ProjectPreviewFrame } from "./project-preview-frame"

const categories = [
  "All",
  "School Management System",
  "Education",
  "Corporate",
  "Business",
  "Manufacturing",
] as const

function PlatformCard({ platform }: { platform: PlatformItem }) {
  const content = (
    <>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-mono-tech text-xs text-sky-400">{platform.index}</span>
          <ArrowUpRight size={16} className="text-white/55 transition-colors group-hover:text-sky-300" />
        </div>

        {platform.screenshot && (
          <div className="aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-black/40">
            <img
              src={platform.screenshot}
              alt={`${platform.name} platform screenshot`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.035]"
            />
          </div>
        )}

        <div>
          <h3 className="font-display text-2xl font-bold text-white">{platform.name}</h3>
          <div className="mb-2.5 mt-1 font-mono-tech text-[10px] uppercase tracking-wider text-sky-300">
            {platform.tag}
          </div>
          <p className="text-sm leading-relaxed text-white/70">{platform.description}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono-tech text-[10px] text-sky-300">
        <span className="truncate">{platform.external ? platform.url : "Explore within Charvex website"}</span>
        <ExternalLink size={13} className="shrink-0" />
      </div>
    </>
  )

  const className =
    "group flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/15 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-sky-400/60 hover:bg-white/[0.065]"

  if (platform.external) {
    return (
      <a href={platform.url} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    )
  }

  return (
    <Link href={platform.url} className={className}>
      {content}
    </Link>
  )
}

export function ProjectsPortfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [focusedIndex, setFocusedIndex] = useState(0)
  const [inspectProject, setInspectProject] = useState<ClientProject | null>(null)
  const railRef = useRef<HTMLDivElement>(null)

  const filtered =
    selectedCategory === "All"
      ? clientProjects
      : clientProjects.filter((project) => project.category === selectedCategory)

  const moveRail = (direction: "previous" | "next") => {
    if (!railRef.current) return
    const card = railRef.current.querySelector<HTMLElement>("[data-project-card]")
    const distance = card ? card.offsetWidth + 24 : 320
    railRef.current.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    })
  }

  return (
    <>
      <section className="w-full overflow-visible border-b border-[#E4E4DF] bg-white py-16 sm:py-20 lg:py-24">
        <div className="frame-full">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-[#E4E4DF] pb-7">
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
                        if (railRef.current) railRef.current.scrollTo({ left: 0, behavior: "smooth" })
                      }}
                      aria-pressed={active}
                      className="rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors"
                      style={{
                        background: active ? "#111318" : "#F6F5F1",
                        color: active ? "#FFFFFF" : "#111318",
                        borderColor: active ? "#111318" : "#E4E4DF",
                      }}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="whitespace-nowrap font-mono-tech text-xs text-[#2563EB]">
                {String(Math.min(focusedIndex + 1, filtered.length)).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => moveRail("previous")}
                aria-label="Scroll projects left"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE0E8] text-[#111318] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => moveRail("next")}
                aria-label="Scroll projects right"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE0E8] text-[#111318] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="text-sm text-[#717786]">Selected client deployments</p>
            <p className="hidden font-mono-tech text-[10px] uppercase tracking-wider text-[#9AA0AA] sm:block">
              Swipe or scroll to explore
            </p>
          </div>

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
            <div className="h-px flex-1 bg-[#E4E4DF]" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8A909B]">
              {filtered.length} {filtered.length === 1 ? "project" : "projects"}
            </span>
            <div className="h-px flex-1 bg-[#E4E4DF]" />
          </div>
        </div>
      </section>

      {/* Internal ecosystem platforms */}
      <section id="platforms" className="w-full scroll-mt-24 bg-[#0D1017] py-20 text-white sm:py-24 lg:py-28 grid-blueprint-dark">
        <div className="frame-full">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-sky-400">
                Existing platforms
              </div>
              <h2 className="display-section text-white">The Charvex ecosystem.</h2>
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-white/65">
                Internal platforms and portals supporting the Charvex digital ecosystem.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-white/65">
              <Layers size={14} className="text-sky-400" />
              <span>3 platforms</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {charvexPlatforms.map((platform) => (
              <PlatformCard key={platform.slug} platform={platform} />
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
              onClick={(event) => event.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl space-y-5 overflow-y-auto rounded-2xl border border-[#E4E4DF] bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="eyebrow-mono mb-1">{inspectProject.index} · {inspectProject.category}</div>
                  <h3 id="project-preview-title" className="font-display text-2xl font-bold text-[#111318] sm:text-3xl">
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

              <p className="text-sm sm:text-base leading-relaxed text-[#525866]">
                {inspectProject.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4DF] pt-4">
                <div className="flex flex-wrap gap-2">
                  {inspectProject.technologies.map((technology) => (
                    <span key={technology} className="rounded-full border border-[#E4E4DF] bg-[#F6F5F1] px-3 py-1 font-mono-tech text-xs text-[#525866]">
                      {technology}
                    </span>
                  ))}
                </div>
                <a href={inspectProject.visitUrl} target="_blank" rel="noopener noreferrer" className="cta-pill-dark">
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
