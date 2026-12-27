"use client"

import { useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, ExternalLink, FileText } from "lucide-react"
import { brandAssets, visionaryJourneyMilestones } from "@/lib/charvex-source"

export function JourneyShowcase() {
  const timelineRef = useRef<HTMLElement>(null)
  const [selectedIdx, setSelectedIdx] = useState(0)
  const activeMilestone = visionaryJourneyMilestones[selectedIdx]
  const progressPct = ((selectedIdx + 1) / visionaryJourneyMilestones.length) * 100

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.72", "end 0.35"],
  })
  const timelineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      ref={timelineRef}
      className="w-full bg-[var(--surface-primary)] py-16 sm:py-20 lg:py-24 border-b border-[#E4E4DF]"
      aria-label="Charvex Global company timeline"
    >
      <div className="frame-full">
        {/* Interactive milestone navigator */}
        <div className="relative overflow-hidden rounded-[1.75rem] bg-white border border-[#E4E4DF] text-[#111318] p-6 sm:p-9 lg:p-11 mb-16 sm:mb-20 shadow-[0_12px_34px_rgba(17,19,24,0.06)]">
          <div aria-hidden="true" className="absolute -right-24 -top-28 h-72 w-72 rounded-full border border-[#2563EB]/10" />
          <div aria-hidden="true" className="absolute -right-10 -top-14 h-44 w-44 rounded-full border border-[#111318]/8" />

          <div className="relative flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-3xl">
              <div className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.15em] text-[#2563EB] mb-3">
                Timeline / {String(selectedIdx + 1).padStart(2, "0")} of {String(visionaryJourneyMilestones.length).padStart(2, "0")}
              </div>
              <p className="font-mono-tech text-xs text-[#717786] mb-2">{activeMilestone.date}</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#111318] leading-tight">
                {activeMilestone.title}
              </h2>
              <p className="text-sm sm:text-base text-[#525866] leading-relaxed mt-4 max-w-2xl">
                {activeMilestone.description}
              </p>
              {activeMilestone.linkUrl && (
                <a
                  href={activeMilestone.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-[#2563EB] hover:text-[#111318] transition-colors"
                >
                  {activeMilestone.linkLabel}
                  <ExternalLink size={14} />
                </a>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedIdx((current) => Math.max(0, current - 1))}
                disabled={selectedIdx === 0}
                aria-label="Previous milestone"
                className="w-11 h-11 rounded-full border border-[#E4E4DF] bg-white flex items-center justify-center text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowLeft size={17} />
              </button>
              <button
                type="button"
                onClick={() => setSelectedIdx((current) => Math.min(visionaryJourneyMilestones.length - 1, current + 1))}
                disabled={selectedIdx === visionaryJourneyMilestones.length - 1}
                aria-label="Next milestone"
                className="w-11 h-11 rounded-full border border-[#E4E4DF] bg-white flex items-center justify-center text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

          <div className="relative mt-8 h-[3px] rounded-full bg-[#E4E4DF] overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-[#2563EB]"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between gap-4 font-mono-tech text-[10px] uppercase tracking-wider text-[#717786]">
            <span>Company timeline</span>
            <span>{Math.round(progressPct)}% explored</span>
          </div>
        </div>

        {/* Scroll-reactive connected timeline. Original source order and copy are retained. */}
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 sm:mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="eyebrow-mono mb-3">The milestones</div>
              <h2 className="display-section text-[#111318]">A timeline of progress.</h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#717786]">
              <ArrowDown size={14} className="text-[#2563EB]" />
              Scroll to explore
            </div>
          </div>

          <div className="relative">
            <div aria-hidden="true" className="absolute left-[10px] top-2 bottom-8 w-px bg-[#E4E4DF] lg:left-1/2 lg:-translate-x-1/2" />
            <motion.div
              aria-hidden="true"
              className="absolute left-[10px] top-2 bottom-8 w-px origin-top bg-[#2563EB] lg:left-1/2 lg:-translate-x-1/2"
              style={{ scaleY: timelineScale }}
            />

            <div className="space-y-8 sm:space-y-10">
              {visionaryJourneyMilestones.map((milestone, index) => {
                const selected = index === selectedIdx
                const leftSide = index % 2 === 0

                return (
                  <motion.div
                    key={milestone.id}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{ duration: 0.55, delay: 0.03, ease: [0.22, 1, 0.36, 1] }}
                    className="relative grid grid-cols-[22px_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] gap-x-4 lg:gap-x-6 items-start"
                  >
                    <div className="relative z-10 col-start-1 row-start-1 lg:col-start-2 flex justify-center pt-7">
                      <button
                        type="button"
                        onClick={() => setSelectedIdx(index)}
                        aria-label={`Select milestone ${milestone.index}: ${milestone.title}`}
                        aria-pressed={selected}
                        className={`w-[13px] h-[13px] rounded-full border-[3px] border-white ring-1 transition-all ${
                          selected ? "bg-[#2563EB] ring-[#2563EB] scale-125" : "bg-[#A8AFBC] ring-[#D8DCE3] hover:bg-[#2563EB]"
                        }`}
                      />
                    </div>

                    <article
                      className={`col-start-2 row-start-1 lg:row-start-1 ${
                        leftSide ? "lg:col-start-1 lg:text-right" : "lg:col-start-3 lg:text-left"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedIdx(index)}
                        aria-pressed={selected}
                        className={`group w-full text-left lg:text-inherit rounded-2xl border p-5 sm:p-7 transition-all duration-300 ${
                          selected
                            ? "border-[#2563EB] bg-[#EEF3FB] shadow-[0_16px_40px_rgba(37,99,235,0.1)]"
                            : "border-[#E4E4DF] bg-white hover:border-[#2563EB]/45"
                        }`}
                      >
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#717786]">
                          Milestone {milestone.index}
                        </span>
                        <span className={`mt-2 flex items-center gap-2 font-mono-tech text-xs text-[#2563EB] ${leftSide ? "lg:justify-end" : ""}`}>
                          <CalendarDays size={13} />
                          {milestone.date}
                        </span>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111318] leading-snug mt-3">
                          {milestone.title}
                        </h3>
                        <p className="text-sm sm:text-[0.94rem] text-[#525866] leading-relaxed mt-3">
                          {milestone.description}
                        </p>
                      </button>

                      {milestone.linkUrl && (
                        <div className={`px-2 pt-3 ${leftSide ? "lg:flex lg:justify-end" : ""}`}>
                          <a
                            href={milestone.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2563EB] hover:text-[#111318] transition-colors"
                          >
                            {milestone.linkLabel?.toLowerCase().includes("certificate") ? <FileText size={14} /> : null}
                            {milestone.linkLabel}
                            <ArrowUpRight size={14} />
                          </a>
                        </div>
                      )}
                    </article>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Official certificate remains accessible; the old Journey website is not linked. */}
        <div className="mt-16 sm:mt-20 rounded-2xl border border-[#E4E4DF] bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-[0_12px_30px_rgba(17,19,24,0.05)]">
          <div>
            <div className="font-mono-tech text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#2563EB] mb-2">
              Official company record
            </div>
            <h3 className="font-display font-bold text-xl text-[#111318]">Incorporation certificate</h3>
            <p className="text-sm text-[#525866] mt-1">Access the official company document.</p>
          </div>
          <a
            href={brandAssets.documents.incorporationCertPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-pill-dark shrink-0"
          >
            <FileText size={15} />
            View Certificate
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
