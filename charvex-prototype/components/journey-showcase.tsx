"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowUpRight, Calendar, ExternalLink, FileText } from "lucide-react"
import { brandAssets, visionaryJourneyMilestones } from "@/lib/charvex-source"
import { Reveal } from "./motion-primitives"

export function JourneyShowcase() {
  const railRef = useRef<HTMLDivElement>(null)
  const railInView = useInView(railRef, { once: true, margin: "-40px" })
  const [selectedIdx, setSelectedIdx] = useState(0)

  const progressPct = ((selectedIdx + 1) / visionaryJourneyMilestones.length) * 100

  return (
    <section className="w-full bg-white py-20 sm:py-24 border-b border-[#E4E4DF]">
      <div className="frame-full" ref={railRef}>
        {/* Top Interactive Summary Strip */}
        <div className="bg-[#0D1017] text-white rounded-3xl p-7 sm:p-10 mb-14 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-[0.14em] text-sky-400">
                Interactive Timeline Explorer · {String(selectedIdx + 1).padStart(2, "0")} / {visionaryJourneyMilestones.length}
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
                {visionaryJourneyMilestones[selectedIdx].title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedIdx((i) => Math.max(0, i - 1))}
                disabled={selectedIdx === 0}
                className="px-4 py-2 rounded-full border border-white/20 text-xs font-mono-tech disabled:opacity-40 hover:border-sky-400"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedIdx((i) => Math.min(visionaryJourneyMilestones.length - 1, i + 1))
                }
                disabled={selectedIdx === visionaryJourneyMilestones.length - 1}
                className="px-4 py-2 rounded-full border border-white/20 text-xs font-mono-tech disabled:opacity-40 hover:border-sky-400"
              >
                Next
              </button>
            </div>
          </div>

          <div className="h-[2px] w-full bg-white/15 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={railInView ? { width: `${progressPct}%` } : {}}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-sky-400"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="space-y-1 max-w-3xl">
              <span className="font-mono-tech text-xs text-sky-300">
                {visionaryJourneyMilestones[selectedIdx].date}
              </span>
              <p className="text-white/80 leading-relaxed">
                {visionaryJourneyMilestones[selectedIdx].description}
              </p>
            </div>

            {visionaryJourneyMilestones[selectedIdx].linkUrl && (
              <a
                href={visionaryJourneyMilestones[selectedIdx].linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-pill-blue"
                style={{ padding: "0.7rem 1.35rem", fontSize: "0.84rem" }}
              >
                <span>{visionaryJourneyMilestones[selectedIdx].linkLabel}</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Full Chronological Timeline (Preserving all 11 source milestones verbatim) */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-[#E4E4DF] space-y-6">
          {visionaryJourneyMilestones.map((m, idx) => {
            const isSelected = idx === selectedIdx
            return (
              <Reveal key={m.id} delay={idx * 0.04}>
                <article
                  onClick={() => setSelectedIdx(idx)}
                  className="relative cursor-pointer rounded-2xl border p-6 sm:p-8 transition-all"
                  style={{
                    background: isSelected ? "#EEF3FB" : "#F6F5F1",
                    borderColor: isSelected ? "#2563EB" : "#E4E4DF",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] sm:-left-[49px] top-8 w-4 h-4 rounded-full border-2 border-white shadow-xs transition-colors"
                    style={{ background: isSelected ? "#2563EB" : "#9CA3AF" }}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#2563EB]">
                      <Calendar size={13} />
                      <span>{m.date}</span>
                    </span>
                    <span className="font-mono-tech text-xs text-[#717786]">
                      MILESTONE {m.index}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111318] mb-2">
                    {m.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#525866] leading-relaxed max-w-3xl">
                    {m.description}
                  </p>

                  {m.linkUrl && (
                    <div className="mt-4 pt-4 border-t border-[#E4E4DF]/80 flex items-center gap-4">
                      <a
                        href={m.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#2563EB] hover:underline"
                      >
                        {m.linkLabel?.includes("Certificate") ? <FileText size={14} /> : null}
                        <span>{m.linkLabel}</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>

        {/* Official Document Quick Bar */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#F6F5F1] border border-[#E4E4DF] flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="eyebrow-mono mb-1">External Journey &amp; Registry Documents</div>
            <p className="text-sm text-[#525866]">
              Explore the standalone timeline site or inspect official incorporation certificates.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={brandAssets.externalPortals.visionaryJourney}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-pill-dark"
              style={{ padding: "0.7rem 1.35rem", fontSize: "0.84rem" }}
            >
              <span>Visit journey.charvexglobal.com</span>
              <ExternalLink size={14} />
            </a>
            <a
              href={brandAssets.documents.incorporationCertJourneyPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-pill-light"
              style={{ padding: "0.7rem 1.35rem", fontSize: "0.84rem" }}
            >
              <FileText size={14} />
              <span>Incorporation Certificate (llpin.pdf)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
