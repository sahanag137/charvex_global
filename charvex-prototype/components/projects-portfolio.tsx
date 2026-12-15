"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, ExternalLink, Layers, X } from "lucide-react"
import {
  charvexPlatforms,
  clientProjects,
  type ClientProject,
} from "@/lib/charvex-source"
import { Reveal } from "./motion-primitives"
import { ProjectPreviewFrame } from "./project-preview-frame"

const categories = [
  "All",
  "School Management System",
  "Education",
  "Corporate",
  "Business",
  "Manufacturing",
] as const

export function ProjectsPortfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [hoveredIdx, setHoveredIdx] = useState(0)
  const [inspectProject, setInspectProject] = useState<ClientProject | null>(null)

  const filtered =
    selectedCategory === "All"
      ? clientProjects
      : clientProjects.filter((p) => p.category === selectedCategory)

  return (
    <>
      <section className="w-full bg-white py-16 sm:py-24 border-b border-[#E4E4DF]">
        <div className="frame-full">
          {/* Header + Filter Bar + Nexvia Counter */}
          <div className="flex flex-wrap items-end justify-between gap-6 pb-8 mb-12 border-b border-[#E4E4DF]">
            <div className="space-y-4">
              <div className="eyebrow-mono">Our Clients</div>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = selectedCategory === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat)
                        setHoveredIdx(0)
                      }}
                      className="px-4 py-2 rounded-full text-xs sm:text-sm font-display font-semibold transition-all"
                      style={{
                        background: active ? "#111318" : "#F6F5F1",
                        color: active ? "#FFFFFF" : "#111318",
                        border: active ? "1px solid #111318" : "1px solid #E4E4DF",
                      }}
                    >
                      {cat}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="font-mono-tech text-sm text-[#2563EB]">
              {String(Math.min(hoveredIdx + 1, filtered.length)).padStart(2, "0")} /{" "}
              {String(filtered.length).padStart(2, "0")} SHOWCASE
            </div>
          </div>

          {/* Alternating Large Editorial Showcases (Nexvia showcase transitions + MSH browser framing) */}
          <div className="space-y-10">
            {filtered.map((project, idx) => {
              const reversed = idx % 2 === 1
              return (
                <Reveal key={project.slug}>
                  <article
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onClick={() => setInspectProject(project)}
                    className="group cursor-pointer rounded-3xl bg-[#F6F5F1] border border-[#E4E4DF] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center transition-all duration-300 hover:border-[#2563EB]/65 hover:shadow-[0_24px_54px_rgba(17,19,24,0.08)]"
                  >
                    <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : "lg:order-1"}`}>
                      <ProjectPreviewFrame project={project} />
                    </div>

                    <div className={`lg:col-span-5 space-y-5 ${reversed ? "lg:order-1" : "lg:order-2"}`}>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono-tech text-xs px-3 py-1 rounded-full bg-white border border-[#E4E4DF] text-[#2563EB]">
                          {project.index} · {project.category}
                        </span>
                      </div>

                      <h2 className="display-section text-[#111318] group-hover:text-[#2563EB] transition-colors">
                        {project.name}
                      </h2>

                      <p className="text-base sm:text-lg text-[#525866] leading-relaxed">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech text-xs px-3 py-1 rounded-full bg-white border border-[#E4E4DF] text-[#525866]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-[#E4E4DF]">
                        <a
                          href={project.visitUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="cta-pill-dark"
                          style={{ padding: "0.75rem 1.45rem", fontSize: "0.86rem" }}
                        >
                          <span>Visit Website</span>
                          <ExternalLink size={14} />
                        </a>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setInspectProject(project)
                          }}
                          className="font-display text-sm font-semibold text-[#111318] hover:text-[#2563EB] inline-flex items-center gap-1"
                        >
                          Quick View <ArrowUpRight size={14} />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Dedicated Charvex Ecosystem Platforms Section */}
      <section id="platforms" className="w-full bg-[#0D1017] text-white py-20 sm:py-28 grid-blueprint-dark scroll-mt-24">
        <div className="frame-full">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-sky-400">
                Existing Platforms
              </div>
              <h2 className="display-section text-white">
                Charvex Platforms &amp; Portals
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-white/65">
              <Layers size={14} className="text-sky-400" />
              <span>Helpdesk · Internships &amp; Courses · Visionary Journey</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {charvexPlatforms.map((platform) => (
              <a
                key={platform.slug}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-white/15 bg-white/[0.04] p-7 hover:border-sky-400/60 transition-all flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs text-sky-400">
                      {platform.index}
                    </span>
                    <ExternalLink
                      size={15}
                      className="text-white/55 group-hover:text-sky-300 transition-colors"
                    />
                  </div>

                  {platform.screenshot && (
                    <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/10 bg-black/40">
                      <img
                        src={platform.screenshot}
                        alt={`${platform.name} preview`}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  <div>
                    <h3 className="font-display font-bold text-2xl text-white">
                      {platform.name}
                    </h3>
                    <div className="font-mono-tech text-[11px] uppercase tracking-wider text-sky-300 mt-1 mb-2.5">
                      {platform.tag}
                    </div>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {platform.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono-tech text-sky-300">
                  <span className="truncate">{platform.url}</span>
                  <ArrowUpRight size={14} className="shrink-0" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Project Inspect Modal */}
      <AnimatePresence>
        {inspectProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectProject(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-white border border-[#E4E4DF] rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="eyebrow-mono mb-1">
                    {inspectProject.index} · {inspectProject.category}
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#111318]">
                    {inspectProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectProject(null)}
                  aria-label="Close project preview"
                  className="w-9 h-9 rounded-full border border-[#E4E4DF] flex items-center justify-center text-[#111318]"
                >
                  <X size={16} />
                </button>
              </div>

              <ProjectPreviewFrame project={inspectProject} />

              <p className="text-base text-[#525866] leading-relaxed">
                {inspectProject.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E4E4DF]">
                <div className="flex flex-wrap gap-2">
                  {inspectProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-xs px-3 py-1 rounded-full bg-[#F6F5F1] border border-[#E4E4DF] text-[#525866]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={inspectProject.visitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-pill-dark"
                >
                  <span>Visit Website</span>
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
