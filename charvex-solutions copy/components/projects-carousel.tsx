"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from "lucide-react"
import { SectionContainer, SectionHeading, ScrollReveal, ImageMaskReveal } from "./ui-primitives"
import { projectsData, type ProjectItem } from "@/lib/company-data"

export function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  const isEdTech = project.category === "Education & EdTech"

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl border border-[#E3DED5] group"
      style={{
        aspectRatio: "16 / 10",
        background: isEdTech
          ? "linear-gradient(135deg, #FAF8F3 0%, #EFEBE3 52%, #F2E5DB 100%)"
          : "linear-gradient(135deg, #F7F5F0 0%, #E8DFD1 55%, #EFEBE3 100%)",
        padding: "clamp(1rem, 2.5vw, 1.75rem)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Window Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#C87549]" />
          <span className="w-2 h-2 rounded-full bg-[#D9D2C7]" />
          <span className="w-2 h-2 rounded-full bg-[#D9D2C7]" />
        </div>
        <span className="text-[11px] font-medium text-[#74716B] px-2.5 py-0.5 rounded-full bg-white/80 border border-[#E3DED5]">
          {project.subCategory}
        </span>
      </div>

      {/* Layered UI Composition */}
      <div className="my-auto py-3 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        <div className="bg-white/95 rounded-xl border border-[#E3DED5] p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-widest text-[#C87549]">
                {project.category}
              </div>
              <div className="font-heading font-bold text-lg text-[#252421]">
                {project.name}
              </div>
            </div>
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-heading font-bold text-xs text-white"
              style={{ background: project.accentColor }}
            >
              {project.name.slice(0, 2).toUpperCase()}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {project.deliverables.slice(0, 3).map((d, idx) => (
              <div
                key={d}
                className="p-2 rounded-lg border border-[#EDE8E0]"
                style={{ background: idx === 0 ? "#FAF8F3" : "#FFFFFF" }}
              >
                <div
                  className="h-1.5 rounded-full mb-1.5"
                  style={{
                    width: idx === 0 ? "70%" : idx === 1 ? "55%" : "65%",
                    background: idx === 0 ? "#C87549" : "#D4CDC2",
                  }}
                />
                <div className="text-[10px] leading-snug text-[#74716B] line-clamp-2">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Tech Strip */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-medium px-2 py-0.5 rounded bg-white/80 border border-[#E3DED5] text-[#5C5852]"
            >
              {tech}
            </span>
          ))}
        </div>
        <span className="text-[11px] font-heading font-semibold text-[#C87549] inline-flex items-center gap-1">
          Inspect <ArrowUpRight size={12} />
        </span>
      </div>
    </div>
  )
}

export function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem | null
  onClose: () => void
}) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(37, 36, 33, 0.55)", backdropFilter: "blur(6px)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#FAF8F3] border border-[#E3DED5] rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="text-eyebrow mb-1">{project.category} · {project.subCategory}</div>
                <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#252421]">
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-9 h-9 rounded-full border border-[#E3DED5] bg-white flex items-center justify-center text-[#252421] hover:border-[#C87549] hover:text-[#C87549] transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mb-6">
              <ProjectVisualPreview project={project} />
            </div>

            <p className="text-sm sm:text-base text-[#5C5852] leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="mb-6">
              <div className="text-eyebrow mb-3">Delivered Capabilities</div>
              <div className="space-y-2">
                {project.deliverables.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-[#252421]">
                    <CheckCircle2 size={15} style={{ color: "#C87549", flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-7">
              <div className="text-eyebrow mb-2.5">Technologies</div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E3DED5]">
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  {project.destinationLabel || "Visit Live Platform"}
                  <ExternalLink size={15} />
                </a>
              ) : (
                <Link
                  href={`/contact?project=${encodeURIComponent(project.name)}`}
                  className="btn-primary"
                  onClick={onClose}
                >
                  Inquire About {project.name}
                  <ArrowUpRight size={15} />
                </Link>
              )}
              <Link href="/projects" onClick={onClose} className="btn-secondary">
                All Projects
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function ProjectsCarousel() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const featuredShowcases = projectsData.slice(0, 4)
  const additionalProjects = projectsData.slice(4)

  return (
    <SectionContainer bg="cream" id="projects">
      <div className="container-main">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Selected Projects"
            title="Digital ecosystems built for real organizations"
            subtitle="Explore education platforms, school management systems, and B2B enterprise solutions delivered by Charvex Global."
          />
          <Link href="/projects" className="btn-secondary" data-cursor="button">
            Full Portfolio ({projectsData.length})
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Alternating Editorial Showcases */}
        <div className="space-y-12 mb-16">
          {featuredShowcases.map((project, idx) => {
            const isReversed = idx % 2 === 1
            return (
              <ScrollReveal key={project.slug}>
                <article
                  onClick={() => setSelectedProject(project)}
                  data-cursor="project"
                  className="grid grid-cols-1 lg:grid-cols-12 items-center bg-white border border-[#E3DED5] rounded-2xl p-5 sm:p-8 hover:border-[#C87549]/60 hover:shadow-lg transition-all cursor-pointer"
                  style={{ gap: "clamp(1.5rem, 4vw, 3.5rem)" }}
                >
                  <div className={`lg:col-span-6 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                    <ImageMaskReveal>
                      <ProjectVisualPreview project={project} />
                    </ImageMaskReveal>
                  </div>

                  <div className={`lg:col-span-6 space-y-4 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="flex items-center gap-3">
                      <span className="tech-tag-accent">{project.category}</span>
                      <span className="text-xs text-[#74716B]">{project.subCategory}</span>
                    </div>

                    <h3 className="text-section-heading text-[#252421]">{project.name}</h3>

                    <p className="text-sm sm:text-base text-[#74716B] leading-relaxed">
                      {project.description}
                    </p>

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
                          className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-[#C87549] hover:text-[#252421] transition-colors"
                          data-cursor="link"
                        >
                          <span>{project.destinationLabel}</span>
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-[#C87549]">
                          <span>Inspect Project Scope</span>
                          <ArrowUpRight size={14} />
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            )
          })}
        </div>

        {/* Remaining 6 Portfolio Cards */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <span className="text-eyebrow">More Client Engagements</span>
            <Link href="/projects" className="text-xs font-heading font-semibold text-[#252421] hover:text-[#C87549]" data-cursor="link">
              Filter by category →
            </Link>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            style={{ gap: "clamp(1rem, 2vw, 1.5rem)" }}
          >
            {additionalProjects.map((project, idx) => (
              <ScrollReveal key={project.slug} delay={idx * 0.06}>
                <article
                  onClick={() => setSelectedProject(project)}
                  data-cursor="project"
                  className="card-premium p-6 h-full flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-eyebrow">{project.subCategory}</span>
                      {project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Visit ${project.name}`}
                          className="w-8 h-8 rounded-full border border-[#E3DED5] flex items-center justify-center text-[#252421] hover:border-[#C87549] hover:text-[#C87549]"
                          data-cursor="link"
                        >
                          <ExternalLink size={13} />
                        </a>
                      ) : (
                        <span className="w-8 h-8 rounded-full border border-[#E3DED5] flex items-center justify-center text-[#74716B]">
                          <ArrowUpRight size={13} />
                        </span>
                      )}
                    </div>
                    <h3 className="font-heading font-bold text-xl text-[#252421] mb-2">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[#74716B] leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#EDE8E0]">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </SectionContainer>
  )
}
