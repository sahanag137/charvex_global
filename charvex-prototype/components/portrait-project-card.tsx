"use client"

import { useState } from "react"
import { ArrowUpRight, Maximize2 } from "lucide-react"
import type { ClientProject } from "@/lib/charvex-source"

interface PortraitProjectCardProps {
  project: ClientProject
  index: number
  onInspect: (project: ClientProject) => void
  onHoverChange?: (hovering: boolean) => void
  onFocusIndex?: (index: number) => void
}

export function PortraitProjectCard({
  project,
  index,
  onInspect,
  onHoverChange,
  onFocusIndex,
}: PortraitProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const restingTilt = index % 2 === 0 ? -1.15 : 1.15

  return (
    <article
      onClick={() => onInspect(project)}
      onMouseEnter={() => {
        setIsHovered(true)
        onHoverChange?.(true)
      }}
      onMouseLeave={() => {
        setIsHovered(false)
        onHoverChange?.(false)
      }}
      onFocus={() => onFocusIndex?.(index)}
      style={{
        transform: isHovered ? "rotate(0deg) translateY(-10px)" : `rotate(${restingTilt}deg) translateY(0px)`,
        transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="marquee-card group relative flex h-[540px] w-full flex-col overflow-hidden rounded-[24px] border border-[#E4E4DF] bg-white p-5 shadow-[0_14px_34px_rgba(17,19,24,0.06)] transition-shadow duration-300 hover:border-[#2563EB]/40 hover:shadow-[0_26px_60px_rgba(17,19,24,0.12)] cursor-pointer"
    >
      {/* Card Header */}
      <div className="flex h-[52px] shrink-0 items-start justify-between gap-2 border-b border-[#E4E4DF] pb-3">
        <div className="min-w-0 flex-1">
          <span className="block font-mono-tech text-[11px] font-semibold tracking-[0.16em] text-[#2563EB]">
            {project.index}
          </span>
          <div className="mt-0.5 truncate font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#717786]">
            {project.category}
          </div>
        </div>
        <span className="max-w-[128px] shrink-0 truncate rounded-full border border-[#E4E4DF] bg-[#F6F5F1] px-2.5 py-1 font-mono-tech text-[10px] text-[#525866]">
          {project.domain}
        </span>
      </div>

      {/* Vertical Portrait Browser Window Showcase */}
      <div
        className="relative my-4 h-[236px] w-full shrink-0 overflow-hidden rounded-2xl border border-[#E4E4DF]"
        style={{ background: project.accentTint || "#EEF3FB" }}
      >
        {/* Minimal Browser Bar */}
        <div className="h-6 bg-white/90 border-b border-[#E4E4DF] px-3 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D8D8D2]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#D8D8D2]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
          </div>
          <span className="font-mono-tech text-[9px] text-[#717786] truncate max-w-[130px]">
            {project.domain}
          </span>
        </div>

        {/* Project Visual */}
        <div className="relative w-full h-[calc(100%-1.5rem)] overflow-hidden">
          {!imgFailed && project.screenshot ? (
            <img
              src={project.screenshot}
              alt={`${project.name} — ${project.category} website designed and engineered by Charvex Global LLP`}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="p-5 h-full flex flex-col justify-between bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF3FB]">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#2563EB] mb-2">
                  Live Production Site
                </div>
                <div className="font-display font-bold text-xl text-[#111318] leading-tight">
                  {project.name}
                </div>
              </div>
              <p className="text-xs text-[#525866] leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-white border border-[#E4E4DF] text-[#525866]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Subtle bottom fade */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/5 to-transparent" />
        </div>
      </div>

      {/* Card Title, Description, Tech & Actions */}
      <div className="flex min-h-0 flex-1 flex-col justify-between">
        <div className="space-y-2">
          <h3 className="line-clamp-2 h-[3.1rem] font-display text-[1.15rem] sm:text-xl font-bold leading-[1.28] tracking-[-0.02em] text-[#111318]">
            {project.name}
          </h3>
          <p className="line-clamp-2 text-xs sm:text-sm leading-relaxed text-[#525866]">
            {project.description}
          </p>
        </div>

        <div className="shrink-0 space-y-2.5 border-t border-[#E4E4DF] pt-3">
          <div className="flex h-[24px] flex-nowrap gap-1.5 overflow-hidden">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="shrink-0 whitespace-nowrap rounded border border-[#E4E4DF] bg-[#F6F5F1] px-2 py-0.5 font-mono-tech text-[10px] leading-[1.4] text-[#525866]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex h-[28px] items-center justify-between gap-2">
            {project.visitUrl ? (
              <a
                href={project.visitUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-[#111318] hover:text-[#2563EB] transition-colors group/link"
              >
                Visit Website
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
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
                onInspect(project)
              }}
              aria-label={`Inspect ${project.name} project details`}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F6F5F1] border border-[#E4E4DF] text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] font-mono-tech text-[10px] font-medium transition-colors"
            >
              <Maximize2 className="w-3 h-3" />
              Preview
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
