"use client"

import { useState } from "react"
import type { ClientProject } from "@/lib/charvex-source"

interface ProjectPreviewFrameProps {
  project: ClientProject
  compact?: boolean
}

export function ProjectPreviewFrame({ project, compact = false }: ProjectPreviewFrameProps) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-[#E4E4DF] transition-colors"
      style={{
        background: project.accentTint || "#EEF3FB",
        padding: compact ? "1rem 1rem 0" : "clamp(1.25rem, 2.5vw, 2rem) clamp(1.25rem, 2.5vw, 2rem) 0",
        aspectRatio: compact ? "16 / 10" : "16 / 10",
      }}
    >
      {/* MSH-inspired Soft Pastel Top Bar Badges */}
      <div className="relative z-10 flex items-center justify-between mb-3">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-[#E4E4DF] font-mono-tech text-[10px] font-medium text-[#111318] shadow-2xs">
          <span className="text-[#2563EB]">{project.index}</span>
          <span>·</span>
          <span>{project.category}</span>
        </span>
        <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-[#111318]/80 text-white font-mono-tech text-[10px] tracking-wide">
          {project.domain}
        </span>
      </div>

      {/* Desktop Browser Mockup Stage (zooms smoothly on parent group hover) */}
      <div className="relative w-full h-[calc(100%-2.25rem)] rounded-t-xl border border-b-0 border-[#D8D8D2] bg-white shadow-[0_18px_40px_rgba(17,19,24,0.12)] overflow-hidden transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:-translate-y-0.5 origin-bottom">
        {/* Browser Chrome */}
        <div className="h-7 bg-[#F8F8F6] border-b border-[#E4E4DF] px-3 flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#E2E2DC]" />
            <span className="w-2 h-2 rounded-full bg-[#E2E2DC]" />
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
          </div>
          <div className="flex-1 max-w-[240px] mx-auto bg-white border border-[#E4E4DF] rounded px-2 py-0.5 text-[10px] font-mono-tech text-[#717786] truncate text-center">
            {project.domain}
          </div>
        </div>

        {/* Real Website Screenshot if captured, otherwise structured live site preview */}
        {!imgFailed && project.screenshot ? (
          <img
            src={project.screenshot}
            alt={`${project.name} live website preview`}
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="p-5 sm:p-7 h-full flex flex-col justify-between bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF3FB]">
            <div className="flex items-center justify-between">
              <div className="font-display font-bold text-base sm:text-xl text-[#111318]">
                {project.name}
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#2563EB]/10 text-[#2563EB]">
                Live Web Build
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#525866] leading-relaxed max-w-md">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-1.5 pb-6">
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
      </div>

      {/* Overlapping Mobile Corner Frame (MSH signature dual-device staging) */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute right-4 bottom-0 w-[26%] max-w-[130px] h-[64%] rounded-t-xl border-2 border-[#111318] bg-white shadow-2xl overflow-hidden transition-transform duration-500 ease-out group-hover:translate-y-1"
      >
        <div className="h-3 bg-[#111318] flex items-center justify-center">
          <span className="w-6 h-1 rounded-full bg-white/25" />
        </div>
        {!imgFailed && project.screenshot ? (
          <img
            src={project.screenshot}
            alt=""
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="p-2 space-y-1.5 bg-[#F6F5F1] h-full">
            <div className="h-2 w-2/3 rounded bg-[#2563EB]" />
            <div className="h-1.5 w-full rounded bg-[#D8D8D2]" />
            <div className="h-1.5 w-4/5 rounded bg-[#E4E4DF]" />
          </div>
        )}
      </div>
    </div>
  )
}
