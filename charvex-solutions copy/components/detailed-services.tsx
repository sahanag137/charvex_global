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
  CheckCircle2,
  ChevronDown,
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

/* Distinct bespoke visual compositions for each of the 6 service categories */
function ServiceComposition({ service }: { service: ServiceItem }) {
  switch (service.visualType) {
    case "web":
      return (
        <div className="rounded-2xl border border-[#E3DED5] bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#EDE8E0] pb-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C87549]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E3DED5]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E3DED5]" />
            </div>
            <span className="text-xs font-mono text-[#74716B]">app/layout.tsx · SSR + Edge</span>
          </div>
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-7 rounded-xl bg-[#FAF8F3] border border-[#E3DED5] p-4 space-y-2.5">
              <div className="text-eyebrow">Frontend Architecture</div>
              <div className="h-3 w-4/5 rounded bg-[#252421]" />
              <div className="h-2.5 w-full rounded bg-[#D9D2C7]" />
              <div className="h-2.5 w-3/4 rounded bg-[#E3DED5]" />
              <div className="pt-2 flex gap-2">
                <span className="h-6 w-20 rounded bg-[#C87549]" />
                <span className="h-6 w-20 rounded border border-[#E3DED5] bg-white" />
              </div>
            </div>
            <div className="col-span-5 space-y-3">
              <div className="rounded-xl bg-[#F2E5DB] border border-[#C87549]/25 p-3">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#B96948]">API Layer</div>
                <div className="font-heading font-bold text-sm text-[#252421] mt-1">Type-Safe Routes</div>
              </div>
              <div className="rounded-xl bg-[#FAF8F3] border border-[#E3DED5] p-3">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#74716B]">Responsive</div>
                <div className="font-heading font-bold text-sm text-[#252421] mt-1">Desktop · Mobile</div>
              </div>
            </div>
          </div>
        </div>
      )

    case "erp":
      return (
        <div className="rounded-2xl border border-[#E3DED5] bg-[#FAF8F3] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-eyebrow">Unified Operational Graph</span>
            <span className="tech-tag-accent">RBAC Protected</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {["Admissions", "Academics", "Attendance", "Fee Ledger", "Staff Records", "Analytics"].map(
              (mod, idx) => (
                <div
                  key={mod}
                  className="p-3.5 rounded-xl border border-[#E3DED5] transition-colors"
                  style={{ background: idx === 0 || idx === 3 ? "#FFFFFF" : "#F7F5F0" }}
                >
                  <div className="w-2 h-2 rounded-full mb-2" style={{ background: idx % 2 === 0 ? "#C87549" : "#252421" }} />
                  <div className="font-heading font-bold text-sm text-[#252421]">{mod}</div>
                  <div className="text-[11px] text-[#74716B] mt-0.5">Synced module</div>
                </div>
              )
            )}
          </div>
        </div>
      )

    case "ml":
      return (
        <div className="rounded-2xl border border-[#E3DED5] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-eyebrow">ML Execution Pipeline</span>
            <span className="text-xs font-medium text-[#74716B]">Train → Serve</span>
          </div>
          <div className="space-y-2.5">
            {[
              { step: "01", label: "Data Ingestion & Feature Engineering", width: "92%" },
              { step: "02", label: "Model Training, Validation & Evaluation", width: "78%" },
              { step: "03", label: "REST Serving API & Production Monitoring", width: "86%" },
            ].map((row) => (
              <div key={row.step} className="p-3 rounded-xl bg-[#FAF8F3] border border-[#E3DED5]">
                <div className="flex items-center justify-between text-xs font-medium text-[#252421] mb-2">
                  <span>
                    <strong className="text-[#C87549] mr-2">{row.step}</strong>
                    {row.label}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#E3DED5] overflow-hidden">
                  <div className="h-full rounded-full bg-[#C87549]" style={{ width: row.width }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    case "design":
      return (
        <div className="rounded-2xl border border-[#E3DED5] bg-[#FAF8F3] p-6 space-y-4">
          <div className="text-eyebrow">Brand &amp; Design System Specimen</div>
          <div className="grid grid-cols-5 gap-2">
            {["#F7F5F0", "#EFEBE3", "#C87549", "#E7B18D", "#252421"].map((hex) => (
              <div key={hex} className="space-y-1.5">
                <div
                  className="h-12 rounded-lg border border-[#E3DED5]"
                  style={{ background: hex }}
                />
                <div className="text-[10px] font-mono text-[#74716B] text-center">{hex}</div>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-xl bg-white border border-[#E3DED5] flex items-center justify-between">
            <div>
              <div className="font-heading font-bold text-2xl text-[#252421] leading-none">Aa Bb Cc</div>
              <div className="text-xs text-[#74716B] mt-1">Space Grotesk · Inter · DM Sans</div>
            </div>
            <span className="tech-tag-accent">WCAG Ready</span>
          </div>
        </div>
      )

    case "ai":
      return (
        <div className="rounded-2xl border border-[#E3DED5] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-eyebrow">Intelligent Assistant &amp; Analytics</span>
            <span className="w-2 h-2 rounded-full bg-[#C87549]" />
          </div>
          <div className="space-y-2.5">
            <div className="p-3 rounded-xl bg-[#FAF8F3] border border-[#E3DED5] text-xs text-[#252421]">
              <span className="font-semibold text-[#C87549]">Query:</span> Summarize operational trends and knowledge context.
            </div>
            <div className="p-3 rounded-xl bg-[#F2E5DB]/60 border border-[#C87549]/25 text-xs text-[#252421]">
              <span className="font-semibold">AI Synthesis:</span> Structured RAG retrieval &amp; executive visualization ready across connected datasets.
            </div>
          </div>
          <div className="flex items-end gap-2 h-16 pt-2 px-2">
            {[38, 62, 48, 82, 68, 95, 76].map((val, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md"
                style={{
                  height: `${val}%`,
                  background: i === 5 ? "#C87549" : i >= 3 ? "#E7B18D" : "#E3DED5",
                }}
              />
            ))}
          </div>
        </div>
      )

    case "devops":
    default:
      return (
        <div className="rounded-2xl border border-[#E3DED5] bg-[#FAF8F3] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-eyebrow">CI/CD Release Flow</span>
            <span className="text-xs font-mono text-[#74716B]">Automated Checks</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {["Commit", "Typecheck", "Build", "Deploy"].map((stage, idx) => (
              <div
                key={stage}
                className="p-3 rounded-xl border text-center"
                style={{
                  background: idx === 3 ? "#252421" : "#FFFFFF",
                  color: idx === 3 ? "#FFFFFF" : "#252421",
                  borderColor: idx === 3 ? "#252421" : "#E3DED5",
                }}
              >
                <div className="text-[10px] opacity-60 mb-1">0{idx + 1}</div>
                <div className="font-heading font-bold text-xs">{stage}</div>
              </div>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-white border border-[#E3DED5] flex items-center justify-between text-xs text-[#74716B]">
            <span>Containerized Infrastructure &amp; Monitoring</span>
            <span className="font-semibold text-[#C87549]">Ready</span>
          </div>
        </div>
      )
  }
}

const processFaqs = [
  {
    q: "How does Charvex Global scope and start a new project?",
    a: "Every engagement starts with a focused discovery conversation to understand your operational workflows, audience, constraints, and goals. We then outline clear architecture, milestones, and deliverables before engineering begins.",
  },
  {
    q: "Can Charvex customize an ERP or School Management system around our workflow?",
    a: "Yes. Rather than forcing institutions or companies into rigid templates, we tailor admissions, fee structures, role permissions, attendance, and reporting modules directly to your organization.",
  },
  {
    q: "Do you handle both visual design and full-stack deployment?",
    a: "Yes — from wireframes, brand identity, and design systems through frontend, backend APIs, database design, and cloud DevOps deployment.",
  },
]

export function DetailedServices() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      <SectionContainer bg="secondary">
        <div className="container-main space-y-12">
          {servicesData.map((service, i) => {
            const Icon = iconMap[service.visualType]
            const reverse = i % 2 === 1

            return (
              <ScrollReveal key={service.id}>
                <article
                  id={service.id}
                  className="bg-white border border-[#E3DED5] rounded-3xl p-6 sm:p-10 scroll-mt-28"
                >
                  <div
                    className="grid grid-cols-1 lg:grid-cols-12 items-start"
                    style={{ gap: "clamp(2rem, 4.5vw, 4rem)" }}
                  >
                    {/* Content Side */}
                    <div className={`lg:col-span-6 space-y-5 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-[#F2E5DB] flex items-center justify-center">
                          <Icon size={22} style={{ color: "#C87549" }} />
                        </div>
                        <div>
                          <div className="text-eyebrow">Discipline {service.number}</div>
                          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#252421]">
                            {service.title}
                          </h2>
                        </div>
                      </div>

                      <p className="font-editorial text-base sm:text-lg text-[#252421] font-medium">
                        {service.tagline}
                      </p>

                      <p className="text-sm sm:text-base text-[#74716B] leading-relaxed">
                        {service.description}
                      </p>

                      <div className="space-y-2.5 pt-2">
                        <div className="text-eyebrow">Outcome Highlights</div>
                        {service.benefits.map((b) => (
                          <div key={b} className="flex items-start gap-2.5 text-sm text-[#252421]">
                            <CheckCircle2 size={16} style={{ color: "#C87549", marginTop: "2px", flexShrink: 0 }} />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3">
                        <Link
                          href={`/contact?service=${encodeURIComponent(service.title)}`}
                          className="btn-primary"
                          data-cursor="button"
                        >
                          Discuss {service.shortTitle}
                          <ArrowUpRight size={15} />
                        </Link>
                      </div>
                    </div>

                    {/* Visual & Capabilities Side */}
                    <div className={`lg:col-span-6 space-y-5 ${reverse ? "lg:order-1" : "lg:order-2"}`}>
                      <ServiceComposition service={service} />

                      <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F3] border border-[#E3DED5] space-y-4">
                        <div>
                          <div className="text-eyebrow mb-3">Included Capabilities</div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {service.capabilities.map((cap) => (
                              <div
                                key={cap}
                                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[#EDE8E0] text-xs sm:text-sm text-[#252421]"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C87549] flex-shrink-0" />
                                <span>{cap}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-[#E3DED5]">
                          <div className="text-eyebrow mb-2">Core Stack</div>
                          <div className="flex flex-wrap gap-1.5">
                            {service.technologies.map((tech) => (
                              <span key={tech} className="tech-tag">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            )
          })}
        </div>
      </SectionContainer>

      {/* Engagement FAQ Accordion */}
      <SectionContainer bg="primary">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Working Together"
            title="Frequently asked questions"
            align="center"
            className="mb-10 mx-auto"
          />

          <div className="space-y-3">
            {processFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.q}
                  className="bg-white border border-[#E3DED5] rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left"
                    data-cursor="button"
                  >
                    <span className="font-heading font-bold text-base sm:text-lg text-[#252421]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      style={{
                        color: "#C87549",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.25s ease",
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: "hidden" }}
                      >
                        <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#74716B] leading-relaxed border-t border-[#EDE8E0]">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </SectionContainer>
    </>
  )
}
