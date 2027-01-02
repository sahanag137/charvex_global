"use client"

import { useState, type MouseEvent } from "react"
import { useReducedMotion } from "framer-motion"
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
  const [logoFailed, setLogoFailed] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const reduceMotion = !!useReducedMotion()
  const restingTilt = index % 2 === 0 ? -1.15 : 1.15

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: Number((-py * 6).toFixed(2)),
      ry: Number((px * 7).toFixed(2)),
    })
  }

  const cardTransform = reduceMotion
    ? "none"
    : isHovered
      ? `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotateZ(0deg) translateY(-10px) translateZ(14px)`
      : `perspective(1100px) rotateX(0deg) rotateY(0deg) rotateZ(${restingTilt}deg) translateY(0px) translateZ(0px)`

  return (
    <article
      onClick={() => onInspect(project)}
      onMouseEnter={() => {
        setIsHovered(true)
        onHoverChange?.(true)
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setIsHovered(false)
        setTilt({ rx: 0, ry: 0 })
        onHoverChange?.(false)
      }}
      onFocus={() => onFocusIndex?.(index)}
      style={{
        transform: cardTransform,
        transition: isHovered
          ? "transform 160ms ease-out, box-shadow 320ms ease, border-color 320ms ease"
          : "transform 460ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms ease, border-color 320ms ease",
        transformStyle: "preserve-3d",
      }}
      className="marquee-card group relative flex h-[540px] w-full flex-col overflow-hidden rounded-[24px] border border-[#E4E4DF] bg-white p-5 shadow-[0_14px_34px_rgba(17,19,24,0.06)] hover:border-[#2563EB]/45 hover:shadow-[0_28px_64px_-16px_rgba(37,99,235,0.20),0_16px_36px_-18px_rgba(17,19,24,0.16)] cursor-pointer"
    >
      {/* Subtle top Charvex blue hairline accent that sweeps in on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-[#2563EB] transition-transform duration-300 ease-out scale-x-0 group-hover:scale-x-100"
      />

      {/* Card Header */}
      <div className="flex h-[42px] shrink-0 items-center justify-between gap-2 border-b border-[#E4E4DF] pb-3">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]/75 transition-transform duration-300 group-hover:scale-125 group-hover:bg-[#2563EB]"
          />
          <div className="truncate font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#2563EB]">
            {project.category}
          </div>
        </div>
      </div>

      {/* Direct Official Project Logo (no box or coloured backdrop) */}
      <div className="relative my-4 flex h-[236px] w-full shrink-0 items-center justify-center overflow-hidden px-4 py-2">
        {!logoFailed && project.logo ? (
          <img
            src={project.logo}
            alt={project.logoAlt || `${project.name} official logo`}
            loading="lazy"
            decoding="async"
            onError={() => setLogoFailed(true)}
            className="h-full max-h-[200px] w-auto max-w-[90%] object-contain object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <span className="text-center font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#717786]">
            Logo Unavailable
          </span>
        )}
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
                Visit the Project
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
