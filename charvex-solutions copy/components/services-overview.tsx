"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Globe2,
  Database,
  Brain,
  Palette,
  BarChart3,
  Workflow,
  ArrowUpRight,
  Plus,
  Minus,
} from "lucide-react"
import { SectionContainer, SectionHeading, ScrollReveal } from "./ui-primitives"
import { servicesData, type ServiceItem } from "@/lib/company-data"

const iconMap = {
  web: Globe2,
  erp: Database,
  ml: Brain,
  design: Palette,
  ai: BarChart3,
  devops: Workflow,
}

function ServiceMiniDiagram({ type }: { type: ServiceItem["visualType"] }) {
  if (type === "web") {
    return (
      <svg viewBox="0 0 180 64" fill="none" className="w-full h-16">
        <rect x="2" y="6" width="176" height="52" rx="8" fill="#FAF8F3" stroke="#E3DED5" />
        <circle cx="14" cy="17" r="2.5" fill="#C87549" />
        <circle cx="23" cy="17" r="2.5" fill="#E3DED5" />
        <rect x="34" y="14" width="60" height="6" rx="3" fill="#EDE8E0" />
        <rect x="12" y="29" width="76" height="18" rx="4" fill="#F2E5DB" />
        <rect x="96" y="29" width="70" height="8" rx="3" fill="#E3DED5" />
        <rect x="96" y="40" width="48" height="7" rx="3" fill="#EDE8E0" />
      </svg>
    )
  }
  if (type === "erp") {
    return (
      <svg viewBox="0 0 180 64" fill="none" className="w-full h-16">
        <rect x="6" y="12" width="46" height="40" rx="7" fill="#FAF8F3" stroke="#E3DED5" />
        <rect x="67" y="12" width="46" height="40" rx="7" fill="#F2E5DB" stroke="#C87549" strokeOpacity="0.4" />
        <rect x="128" y="12" width="46" height="40" rx="7" fill="#FAF8F3" stroke="#E3DED5" />
        <path d="M52 32H67M113 32H128" stroke="#C87549" strokeWidth="1.5" strokeDasharray="3 2" />
      </svg>
    )
  }
  if (type === "ml") {
    return (
      <svg viewBox="0 0 180 64" fill="none" className="w-full h-16">
        <circle cx="30" cy="20" r="6" fill="#FAF8F3" stroke="#C87549" />
        <circle cx="30" cy="44" r="6" fill="#FAF8F3" stroke="#252421" strokeOpacity="0.3" />
        <circle cx="90" cy="16" r="6" fill="#F2E5DB" stroke="#C87549" />
        <circle cx="90" cy="32" r="6" fill="#C87549" />
        <circle cx="90" cy="48" r="6" fill="#FAF8F3" stroke="#252421" strokeOpacity="0.3" />
        <circle cx="150" cy="32" r="7" fill="#252421" />
        <path d="M36 20L84 16M36 20L84 32M36 44L84 32M36 44L84 48M96 16L143 32M96 32L143 32M96 48L143 32" stroke="#C87549" strokeOpacity="0.35" strokeWidth="1.2" />
      </svg>
    )
  }
  if (type === "design") {
    return (
      <svg viewBox="0 0 180 64" fill="none" className="w-full h-16">
        <path d="M18 46C48 14 96 52 162 18" stroke="#C87549" strokeWidth="2" strokeLinecap="round" />
        <circle cx="18" cy="46" r="4" fill="#252421" />
        <circle cx="90" cy="33" r="4" fill="#C87549" />
        <circle cx="162" cy="18" r="4" fill="#252421" />
        <rect x="66" y="10" width="48" height="12" rx="4" fill="#FAF8F3" stroke="#E3DED5" />
      </svg>
    )
  }
  if (type === "ai") {
    return (
      <svg viewBox="0 0 180 64" fill="none" className="w-full h-16">
        {[24, 38, 30, 48, 42, 54].map((h, i) => (
          <rect
            key={i}
            x={18 + i * 25}
            y={58 - h}
            width="14"
            height={h}
            rx="3"
            fill={i === 5 ? "#C87549" : i === 3 ? "#E7B18D" : "#E3DED5"}
          />
        ))}
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 180 64" fill="none" className="w-full h-16">
      <rect x="16" y="20" width="38" height="24" rx="6" fill="#FAF8F3" stroke="#E3DED5" />
      <rect x="71" y="20" width="38" height="24" rx="6" fill="#F2E5DB" stroke="#C87549" />
      <rect x="126" y="20" width="38" height="24" rx="6" fill="#252421" />
      <path d="M54 32H71M109 32H126" stroke="#C87549" strokeWidth="1.5" />
    </svg>
  )
}

export function ServicesOverview() {
  const [expandedId, setExpandedId] = useState<string | null>("web-development")

  // Asymmetric bento span classes on desktop
  const colSpans = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-5",
    "lg:col-span-7",
    "lg:col-span-7",
    "lg:col-span-5",
  ]

  return (
    <SectionContainer bg="primary" id="services">
      <div className="container-main">
        <div
          className="grid grid-cols-1 lg:grid-cols-12 items-end mb-14"
          style={{ gap: "clamp(1.5rem, 4vw, 3rem)" }}
        >
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Our Capabilities"
              title="Six integrated disciplines under one roof"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
            <ScrollReveal delay={0.15}>
              <p className="text-body-lg lg:text-right">
                Select any capability to explore technical scope, tools, and delivery focus.
              </p>
            </ScrollReveal>
            <Link href="/services" className="btn-secondary" data-cursor="button">
              All Services in Detail
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        {/* Asymmetric Bento Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12" style={{ gap: "clamp(1rem, 2vw, 1.5rem)" }}>
          {servicesData.map((service, i) => {
            const Icon = iconMap[service.visualType]
            const isExpanded = expandedId === service.id
            const spanClass = colSpans[i] || "lg:col-span-6"

            return (
              <div key={service.id} className={spanClass}>
                <ScrollReveal delay={i * 0.06} className="h-full">
                  <div
                    onClick={() => setExpandedId(isExpanded ? null : service.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        setExpandedId(isExpanded ? null : service.id)
                      }
                    }}
                    aria-expanded={isExpanded}
                    className="group h-full flex flex-col justify-between transition-all duration-300"
                    style={{
                      background: isExpanded ? "#FAF8F3" : "#FFFFFF",
                      border: isExpanded ? "1px solid #C87549" : "1px solid #E3DED5",
                      borderRadius: "1.25rem",
                      padding: "clamp(1.5rem, 3vw, 2.25rem)",
                      boxShadow: isExpanded
                        ? "0 18px 46px rgba(200, 117, 73, 0.1)"
                        : "0 2px 10px rgba(37, 36, 33, 0.03)",
                      cursor: "pointer",
                    }}
                    data-cursor="explore"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <div className="flex items-center gap-3.5">
                          <div
                            style={{
                              width: "46px",
                              height: "46px",
                              borderRadius: "12px",
                              background: isExpanded ? "#C87549" : "rgba(200, 117, 73, 0.1)",
                              color: isExpanded ? "#FFFFFF" : "#C87549",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              transition: "all 0.3s ease",
                            }}
                          >
                            <Icon size={21} />
                          </div>
                          <div>
                            <span className="text-eyebrow">{service.number}</span>
                            <h3 className="font-heading font-bold text-xl text-[#252421]">
                              {service.title}
                            </h3>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className="w-8 h-8 rounded-full border border-[#E3DED5] flex items-center justify-center text-[#74716B] group-hover:border-[#C87549] group-hover:text-[#C87549] transition-colors"
                        >
                          {isExpanded ? <Minus size={14} /> : <Plus size={14} />}
                        </span>
                      </div>

                      {/* Illustration Reveal */}
                      <div className="mb-4">
                        <ServiceMiniDiagram type={service.visualType} />
                      </div>

                      <p className="text-sm sm:text-[0.9375rem] text-[#74716B] leading-relaxed mb-4">
                        {service.description}
                      </p>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            style={{ overflow: "hidden" }}
                          >
                            <div className="pt-3 pb-4 border-t border-[#E3DED5] space-y-3">
                              <div className="text-eyebrow">Key Capabilities</div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {service.capabilities.map((cap) => (
                                  <div key={cap} className="flex items-center gap-2 text-xs sm:text-sm text-[#252421]">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#C87549] flex-shrink-0" />
                                    <span>{cap}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="pt-4 border-t border-[#EDE8E0] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {service.technologies.slice(0, 4).map((tech) => (
                          <span key={tech} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/services#${service.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-heading font-semibold text-[#C87549] hover:text-[#252421] transition-colors"
                        data-cursor="link"
                      >
                        <span>Explore</span>
                        <ArrowUpRight size={13} />
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            )
          })}
        </div>
      </div>
    </SectionContainer>
  )
}
