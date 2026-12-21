"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import type { ClientProject } from "@/lib/charvex-source"

const EASE = [0.22, 1, 0.36, 1] as const

interface PortraitProjectCardProps {
  project: ClientProject
  index: number
  onInspect: (project: ClientProject) => void
  onFocusIndex?: (index: number) => void
}

export function PortraitProjectCard({
  project,
  index,
  onInspect,
  onFocusIndex,
}: PortraitProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false)
  const reduceMotion = !!useReducedMotion()
  const baseRotate = reduceMotion ? 0 : index % 2 === 0 ? -1.15 : 1.15
  const staggerDelay = Math.min((index % 4) * 0.06, 0.24)

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24, rotate: baseRotate }}
      whileInView={{ opacity: 1, y: 0, rotate: baseRotate }}
      viewport={{ once: false, amount: "some" }}
      whileHover={reduceMotion ? undefined : { rotate: 0, y: -7, scale: 1.012 }}
      transition={{ duration: 0.5, delay: staggerDelay, ease: EASE }}
      onMouseEnter={() => onFocusIndex?.(index)}
      className="cx-reveal group relative flex h-full min-h-[540px] w-[min(86vw,310px)] shrink-0 snap-center flex-col rounded-[22px] border border-[#DCE0E8] bg-white p-3.5 shadow-[0_12px_30px_rgba(17,19,24,0.065)] transition-[border-color,box-shadow] duration-300 hover:border-[#2563EB]/55 hover:shadow-[0_22px_44px_rgba(17,19,24,0.12)] sm:w-[300px] lg:w-[min(27vw,310px)] will-change-transform"
    >
      <div
        className="relative h-[224px] w-full shrink-0 overflow-hidden rounded-[16px] border border-[#E4E4DF]"
        style={{ background: project.accentTint || "#EEF3FB" }}
      >
        <div className="absolute left-3 right-3 top-3 z-10 flex items-center justify-between gap-2 rounded-full border border-white/20 bg-[#111318]/82 px-3 py-2 text-white backdrop-blur-md transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
          <span className="font-mono-tech text-[10px] font-medium tracking-wider text-sky-300">
            {project.index}
          </span>
          <span className="truncate text-right font-mono-tech text-[9px] tracking-wide text-white/85">
            {project.domain}
          </span>
        </div>

        {!imgFailed && project.screenshot ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0.8, scale: 1.045 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: "some" }}
            transition={{ duration: 0.65, delay: staggerDelay + 0.05, ease: EASE }}
            className="h-full w-full"
          >
            <img
              src={project.screenshot}
              alt={`${project.name} website screenshot`}
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </motion.div>
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-[linear-gradient(145deg,#FAFBFD_0%,#EDF2F9_100%)] px-5 pb-5 pt-16">
            <div>
              <span className="inline-flex rounded-full border border-[#DCE0E8] bg-white px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider text-[#2563EB]">
                {project.category}
              </span>
              <h4 className="mt-3 font-display text-2xl font-bold leading-tight text-[#111318]">
                {project.name}
              </h4>
            </div>
            <div className="rounded-xl border border-[#DCE0E8] bg-white/90 p-3.5 transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
              <div className="mb-2 flex items-center gap-1.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#D8DDE7]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#D8DDE7]" />
              </div>
              <p className="line-clamp-3 text-xs leading-relaxed text-[#525866]">
                {project.description}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-4">
        <div className="font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#2563EB]">
          {project.category}
        </div>
        <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#111318] transition-colors duration-200 group-hover:text-[#2563EB]">
          {project.name}
        </h3>
        <p className="mt-2 line-clamp-3 min-h-[3.9rem] text-[13px] leading-relaxed text-[#525866]">
          {project.description}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex min-h-[42px] flex-wrap content-start gap-1.5">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-[#E4E4DF] bg-[#F6F5F1] px-2.5 py-1 font-mono-tech text-[9px] text-[#525866] transition-colors duration-200 group-hover:border-[#DCE0E8]"
              >
                {technology}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E4E4DF] pt-3">
            <a
              href={project.visitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/visit inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#111318] px-3.5 py-2 text-[11px] font-semibold text-white transition-colors duration-200 hover:bg-[#2563EB]"
            >
              Visit Website
              <ExternalLink
                size={12}
                className="transition-transform duration-200 group-hover/visit:translate-x-[1px] group-hover/visit:-translate-y-[1px]"
              />
            </a>
            <button
              type="button"
              onClick={() => onInspect(project)}
              aria-label={`Preview ${project.name}`}
              className="group/preview inline-flex min-h-9 items-center gap-1 rounded-full px-2.5 py-2 font-mono-tech text-[10px] text-[#525866] transition-colors duration-200 hover:text-[#2563EB]"
            >
              Preview
              <ArrowUpRight
                size={13}
                className="transition-transform duration-200 group-hover/preview:translate-x-[2px] group-hover/preview:-translate-y-[2px]"
              />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
