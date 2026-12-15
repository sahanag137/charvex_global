"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, ExternalLink, CheckCircle2 } from "lucide-react"
import { SectionContainer, ScrollReveal, ImageMaskReveal } from "./ui-primitives"
import { projectsData, type ProjectItem } from "@/lib/company-data"
import { ProjectDetailModal, ProjectVisualPreview } from "./projects-carousel"
import { AfravexSpotlight } from "./brand-sections"

type FilterOption = "All" | "Education & EdTech" | "Business & Enterprise"

export function ProjectsPageClient() {
  const [filter, setFilter] = useState<FilterOption>("All")
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const filtered =
    filter === "All" ? projectsData : projectsData.filter((p) => p.category === filter)

  return (
    <>
      <SectionContainer bg="secondary">
        <div className="container-main">
          {/* Category Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {(["All", "Education & EdTech", "Business & Enterprise"] as FilterOption[]).map(
                (cat) => {
                  const active = filter === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFilter(cat)}
                      className="px-4 py-2 rounded-lg text-xs sm:text-sm font-heading font-semibold transition-all"
                      style={{
                        background: active ? "#252421" : "#FFFFFF",
                        color: active ? "#FFFFFF" : "#252421",
                        border: active ? "1px solid #252421" : "1px solid #E3DED5",
                      }}
                      data-cursor="button"
                    >
                      {cat}
                    </button>
                  )
                }
              )}
            </div>

            <div className="text-xs font-medium text-[#74716B]">
              Showing {filtered.length} of {projectsData.length} projects
            </div>
          </div>

          {/* Alternating Large Portfolio Showcases */}
          <div className="space-y-10">
            {filtered.map((project, idx) => {
              const reversed = idx % 2 === 1
              return (
                <ScrollReveal key={project.slug}>
                  <article
                    id={project.slug}
                    onClick={() => setSelectedProject(project)}
                    data-cursor="project"
                    className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 items-center bg-white border border-[#E3DED5] rounded-2xl p-5 sm:p-8 hover:border-[#C87549]/60 hover:shadow-lg transition-all cursor-pointer"
                    style={{ gap: "clamp(1.5rem, 4vw, 3.5rem)" }}
                  >
                    <div className={`lg:col-span-6 ${reversed ? "lg:order-2" : "lg:order-1"}`}>
                      <ImageMaskReveal>
                        <ProjectVisualPreview project={project} />
                      </ImageMaskReveal>
                    </div>

                    <div className={`lg:col-span-6 space-y-4 ${reversed ? "lg:order-1" : "lg:order-2"}`}>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="tech-tag-accent">{project.category}</span>
                        <span className="text-xs text-[#74716B]">{project.subCategory}</span>
                      </div>

                      <h2 className="text-section-heading text-[#252421]">{project.name}</h2>

                      <p className="text-sm sm:text-base text-[#74716B] leading-relaxed">
                        {project.description}
                      </p>

                      <div className="space-y-1.5">
                        {project.deliverables.map((item) => (
                          <div key={item} className="flex items-center gap-2 text-xs sm:text-sm text-[#252421]">
                            <CheckCircle2 size={14} style={{ color: "#C87549", flexShrink: 0 }} />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-3 flex flex-wrap items-center gap-4">
                        {project.href ? (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="btn-primary"
                            style={{ padding: "0.7rem 1.35rem", fontSize: "0.85rem" }}
                            data-cursor="link"
                          >
                            {project.destinationLabel}
                            <ExternalLink size={14} />
                          </a>
                        ) : (
                          <Link
                            href={`/contact?project=${encodeURIComponent(project.name)}`}
                            onClick={(e) => e.stopPropagation()}
                            className="btn-secondary"
                            style={{ padding: "0.7rem 1.35rem", fontSize: "0.85rem" }}
                            data-cursor="link"
                          >
                            Request Solution Details
                            <ArrowUpRight size={14} />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </SectionContainer>

      <AfravexSpotlight />
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  )
}
