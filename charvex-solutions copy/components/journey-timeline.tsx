"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { ArrowUpRight, Calendar, ExternalLink } from "lucide-react"
import { SectionContainer, SectionHeading, ScrollReveal } from "./ui-primitives"
import { companyInfo, journeyMilestones } from "@/lib/company-data"

export function CompanyJourneySection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-50px" })
  const [activeIdx, setActiveIdx] = useState(journeyMilestones.length - 1)

  const progressPct = ((activeIdx + 1) / journeyMilestones.length) * 100

  return (
    <SectionContainer bg="secondary" id="journey">
      <div className="container-main" ref={ref}>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Company Journey"
            title="Milestones from launch to LLP incorporation"
            subtitle="Verified progression from our founding on May 2, 2025 through multi-sector client delivery and official MCA registration on March 17, 2026."
          />
          <div className="flex flex-wrap gap-3">
            <Link href="/journey" className="btn-secondary" data-cursor="button">
              Full Timeline
              <ArrowUpRight size={15} />
            </Link>
            <a
              href={companyInfo.portals.journeyExternal}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              data-cursor="button"
            >
              Journey Portal
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Desktop Interactive Progress Rail */}
        <div className="hidden lg:block mb-8">
          <div className="relative h-[2px] bg-[#D9D2C7] rounded-full mb-8">
            <motion.div
              initial={{ width: "0%" }}
              animate={inView ? { width: `${progressPct}%` } : {}}
              transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ height: "100%", background: "#C87549", borderRadius: "9999px" }}
            />
          </div>

          <div className="grid grid-cols-5 gap-4">
            {journeyMilestones.map((m, idx) => {
              const active = idx === activeIdx
              return (
                <button
                  key={m.title}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="text-left p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between"
                  style={{
                    background: active ? "#FFFFFF" : "rgba(255, 255, 255, 0.55)",
                    borderColor: active ? "#C87549" : "#E3DED5",
                    boxShadow: active ? "0 14px 34px rgba(200, 117, 73, 0.1)" : "none",
                    transform: active ? "translateY(-4px)" : "none",
                  }}
                  data-cursor="explore"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-eyebrow">{m.phase}</span>
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: active ? "#C87549" : "#D4CDC2" }}
                      />
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#74716B] mb-2">
                      <Calendar size={12} style={{ color: "#C87549" }} />
                      <span>{m.date}</span>
                    </div>
                    <h3 className="font-heading font-bold text-base text-[#252421] mb-2 leading-snug">
                      {m.title}
                    </h3>
                    <p className="text-xs text-[#74716B] leading-relaxed line-clamp-4">{m.description}</p>
                  </div>

                  {m.highlight && (
                    <div className="mt-4 pt-3 border-t border-[#EDE8E0] flex items-center justify-between">
                      <span className="tech-tag-accent">{m.highlight}</span>
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          {/* Active Milestone Spotlit Bar */}
          {journeyMilestones[activeIdx] && (
            <div className="mt-6 p-5 rounded-2xl bg-white border border-[#E3DED5] flex flex-wrap items-center justify-between gap-4 shadow-sm">
              <div className="space-y-1 max-w-3xl">
                <div className="flex items-center gap-2.5 text-xs font-medium text-[#74716B]">
                  <span className="text-eyebrow">{journeyMilestones[activeIdx].phase}</span>
                  <span>·</span>
                  <span>{journeyMilestones[activeIdx].date}</span>
                </div>
                <p className="text-sm text-[#252421] leading-relaxed">
                  {journeyMilestones[activeIdx].description}
                </p>
              </div>
              {journeyMilestones[activeIdx].href && (
                journeyMilestones[activeIdx].href.startsWith("http") ? (
                  <a
                    href={journeyMilestones[activeIdx].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ padding: "0.65rem 1.25rem", fontSize: "0.8125rem" }}
                    data-cursor="link"
                  >
                    {journeyMilestones[activeIdx].linkLabel}
                    <ExternalLink size={13} />
                  </a>
                ) : (
                  <Link
                    href={journeyMilestones[activeIdx].href}
                    className="btn-secondary"
                    style={{ padding: "0.65rem 1.25rem", fontSize: "0.8125rem" }}
                    data-cursor="link"
                  >
                    {journeyMilestones[activeIdx].linkLabel}
                    <ArrowUpRight size={13} />
                  </Link>
                )
              )}
            </div>
          )}
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="lg:hidden relative pl-6 border-l border-[#D4CDC2] space-y-6">
          {journeyMilestones.map((m, idx) => (
            <ScrollReveal key={m.title} delay={idx * 0.06}>
              <div className="relative bg-white border border-[#E3DED5] rounded-2xl p-5">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-6 w-3 h-3 rounded-full border-2 border-[#EFEBE3]"
                  style={{ background: "#C87549" }}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-eyebrow">{m.phase}</span>
                  <span className="text-xs font-medium text-[#74716B]">{m.date}</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-[#252421] mb-2">{m.title}</h3>
                <p className="text-sm text-[#74716B] leading-relaxed">{m.description}</p>
                {m.href && (
                  <div className="mt-3 pt-3 border-t border-[#EDE8E0]">
                    {m.href.startsWith("http") ? (
                      <a
                        href={m.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-[#C87549]"
                      >
                        {m.linkLabel} <ExternalLink size={12} />
                      </a>
                    ) : (
                      <Link
                        href={m.href}
                        className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-[#C87549]"
                      >
                        {m.linkLabel} <ArrowUpRight size={12} />
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionContainer>
  )
}
