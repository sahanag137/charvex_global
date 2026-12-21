"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  Globe2,
  Database,
  Brain,
  Palette,
  Cpu,
  Workflow,
  CheckCircle2,
  Pause,
  Play,
} from "lucide-react"
import {
  brandAssets,
  charvexPlatforms,
  clientProjects,
  homepageContent,
  servicesList,
  testimonialsList,
  type ServiceItem,
} from "@/lib/charvex-source"
import { Reveal, SectionIntro } from "./motion-primitives"
import { ProjectPreviewFrame } from "./project-preview-frame"

/* ── SECTION 01: EDITORIAL COMPANY IDENTITY BAND ─────────────── */
export function IdentityBand() {
  return (
    <section className="w-full bg-white py-20 sm:py-28 border-b border-[#E4E4DF]">
      <div className="frame-full">
        <SectionIntro
          eyebrow="01 / Identity & Purpose"
          title="Technology structured around clarity, control, and enterprise scale."
          description="Every engagement combines full-stack engineering, practical AI, and design discipline under Charvex Global LLP."
          className="mb-14"
        />

        <div className="divide-y divide-[#E4E4DF] border-t border-b border-[#E4E4DF]">
          {homepageContent.identityPillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.06}>
              <div className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start group">
                <div className="lg:col-span-2 font-mono-tech text-sm font-medium text-[#2563EB]">
                  {pillar.index} //
                </div>
                <div className="lg:col-span-4">
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#111318] group-hover:text-[#2563EB] transition-colors">
                    {pillar.title}
                  </h3>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-base sm:text-lg text-[#525866] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[#717786]">
            Established {brandAssets.establishedDate} · Incorporated {brandAssets.incorporatedDate} · MCA LLPIN {brandAssets.llpin}
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 font-display font-semibold text-sm text-[#111318] hover:text-[#2563EB] transition-colors"
          >
            Read Full Company Story
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ── SECTION 02: VERIFIED COMPANY STATISTICS BAND ────────────── */
export function StatsBand() {
  return (
    <section className="w-full bg-[#F6F5F1] py-16 sm:py-20 border-b border-[#E4E4DF]">
      <div className="frame-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 space-y-2">
            <div className="eyebrow-mono">02 / Verified Figures</div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111318]">
              Proven delivery momentum across sectors.
            </h2>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {homepageContent.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="bg-white border border-[#E4E4DF] rounded-2xl p-6 sm:p-7">
                  <div
                    className="font-display font-bold tracking-tight text-[#2563EB]"
                    style={{ fontSize: "clamp(2.5rem, 4.5vw, 3.75rem)", lineHeight: 1 }}
                  >
                    {stat.value}
                  </div>
                  <div className="font-display font-semibold text-base text-[#111318] mt-3">
                    {stat.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── SECTION 03: INTERACTIVE 6 SERVICES STAGE ────────────────── */
const serviceIcons = {
  web: Globe2,
  erp: Database,
  ml: Brain,
  design: Palette,
  ai: Cpu,
  devops: Workflow,
}

function DarkServiceVisual({ active }: { active: ServiceItem }) {
  const Icon = serviceIcons[active.visualKind]
  return (
    <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-7 sm:p-9 space-y-7 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 70%)" }}
      />

      <div className="flex items-center justify-between relative z-10 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-sky-400/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
            <Icon size={20} />
          </div>
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-sky-400">
              Discipline {active.index} / 06
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
              {active.title}
            </h3>
          </div>
        </div>
        <span className="font-mono-tech text-[11px] text-white/55 hidden sm:inline">
          ACTIVE SPEC
        </span>
      </div>

      <div className="space-y-3 relative z-10">
        <div className="font-display font-semibold text-lg text-white leading-snug">
          {active.headline}
        </div>
        <p className="text-sm sm:text-base text-white/70 leading-relaxed">
          {active.description}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10">
        {active.deliverables.map((item) => (
          <div
            key={item}
            className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white/85"
          >
            <CheckCircle2 size={15} className="text-sky-400 shrink-0 mt-0.5" />
            <span>{item}</span>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 relative z-10">
        <div className="flex flex-wrap gap-1.5">
          {active.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full border border-white/15 bg-white/[0.03] text-sky-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <Link
          href={`/services#${active.id}`}
          className="inline-flex items-center gap-2 text-sm font-display font-semibold text-sky-300 hover:text-white transition-colors"
        >
          <span>Full Service Details</span>
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </div>
  )
}

export function ServicesBand() {
  const [activeId, setActiveId] = useState(servicesList[0].id)
  const activeService = servicesList.find((s) => s.id === activeId) ?? servicesList[0]

  return (
    <section className="w-full bg-[#0D1017] text-white py-20 sm:py-28 grid-blueprint-dark relative overflow-hidden">
      <div className="frame-full relative z-10">
        <SectionIntro
          eyebrow="03 / Capabilities"
          title="Six core capabilities built to work in concert."
          description="Select a service domain to inspect how Charvex Global architects software, models, interfaces, and pipelines."
          dark
          rightSlot={
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-sm font-display font-semibold text-white hover:bg-white hover:text-[#111318] transition-colors w-fit"
            >
              Explore Services
              <ArrowUpRight size={15} />
            </Link>
          }
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left MSH-Inspired Interactive Numbered List */}
          <div className="lg:col-span-5 divide-y divide-white/12 border-t border-b border-white/12">
            {servicesList.map((service) => {
              const selected = service.id === activeId
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className="w-full text-left py-5 px-2 flex items-center justify-between gap-4 transition-colors group"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="font-mono-tech text-xs pt-1"
                      style={{ color: selected ? "#38BDF8" : "rgba(255,255,255,0.45)" }}
                    >
                      {service.index}
                    </span>
                    <div>
                      <div
                        className="font-display font-bold text-lg sm:text-xl transition-colors"
                        style={{ color: selected ? "#FFFFFF" : "rgba(255,255,255,0.72)" }}
                      >
                        {service.title}
                      </div>
                      <div className="text-xs text-white/55 mt-1 line-clamp-1">
                        {service.description}
                      </div>
                    </div>
                  </div>
                  <span
                    className="w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all"
                    style={{
                      borderColor: selected ? "#38BDF8" : "rgba(255,255,255,0.18)",
                      background: selected ? "#2563EB" : "transparent",
                      color: "#FFFFFF",
                    }}
                  >
                    <ArrowRight size={14} />
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right Animated Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <DarkServiceVisual active={activeService} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── SECTION 04: SELECTED CLIENT WORK & PLATFORMS ────────────── */
export function SelectedWorkBand() {
  const [activeSpotlight, setActiveSpotlight] = useState(0)
  const featuredList = clientProjects.slice(0, 4)

  return (
    <section className="w-full bg-[#F6F5F1] py-20 sm:py-28 border-b border-[#E4E4DF]">
      <div className="frame-full">
        <SectionIntro
          eyebrow="04 / Selected Work"
          title="Client systems and platforms live in production."
          description="Preserving every verified client deployment delivered by Charvex Global alongside our internal ecosystem portals."
          replay
          rightSlot={
            <div className="flex items-center gap-4">
              <span className="font-mono-tech text-xs text-[#2563EB]">
                0{activeSpotlight + 1} / 0{clientProjects.length}
              </span>
              <Link href="/projects" className="cta-pill-dark" style={{ padding: "0.7rem 1.4rem", fontSize: "0.85rem" }}>
                View All {clientProjects.length} Projects
                <ArrowUpRight size={14} />
              </Link>
            </div>
          }
          className="mb-14"
        />

        {/* MSH 4-column desktop showcase grid with Nexvia perspective hover */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-14">
          {featuredList.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.06} replay>
              <article
                onMouseEnter={() => setActiveSpotlight(idx)}
                className="group bg-white border border-[#E4E4DF] rounded-2xl p-4 h-full flex flex-col justify-between transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:border-[#2563EB]/60 hover:shadow-[0_18px_42px_rgba(17,19,24,0.08)]"
              >
                <div>
                  <ProjectPreviewFrame project={project} compact />

                  <div className="px-1 pt-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#2563EB]">
                        {project.category}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#717786]">
                        {project.index}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#111318] transition-colors duration-200 group-hover:text-[#2563EB]">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[#525866] leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-1 pt-5 mt-5 border-t border-[#E4E4DF] flex items-center justify-between gap-3">
                  <a
                    href={project.visitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#111318] hover:text-[#2563EB] transition-colors"
                  >
                    Visit Website
                    <ArrowUpRight size={14} className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                  <span className="font-mono-tech text-[10px] text-[#717786] truncate">
                    {project.technologies.join(" · ")}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Dedicated Charvex Platforms Strip */}
        <Reveal replay>
          <div className="bg-white border border-[#E4E4DF] rounded-2xl p-6 sm:p-8 shadow-[0_1px_2px_rgba(17,19,24,0.03)]">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E4E4DF]">
              <div>
                <div className="eyebrow-mono mb-1">Charvex Ecosystem</div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111318]">
                  Three proprietary portals powering support, talent, and history
                </h3>
              </div>
              <Link
                href="/projects#platforms"
                className="group font-display text-sm font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
              >
                Inspect Platforms{" "}
                <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {charvexPlatforms.map((platform) => {
                const cardClass =
                  "group p-5 rounded-xl bg-[#F6F5F1] border border-[#E4E4DF] hover:border-[#2563EB] hover:bg-white hover:-translate-y-0.5 transition-[border-color,background-color,transform,box-shadow] duration-300 hover:shadow-[0_14px_30px_-18px_rgba(37,99,235,0.22)] flex flex-col justify-between gap-4"
                const inner = (
                  <>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono-tech text-[11px] text-[#2563EB]">
                          {platform.index}
                        </span>
                        <ArrowUpRight
                          size={15}
                          className="text-[#717786] group-hover:text-[#2563EB] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                        />
                      </div>
                      <h4 className="font-display font-bold text-lg text-[#111318] transition-colors group-hover:text-[#2563EB]">
                        {platform.name}
                      </h4>
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#717786] mt-0.5 mb-2.5">
                        {platform.tag}
                      </div>
                      <p className="text-sm text-[#525866] leading-relaxed">
                        {platform.description}
                      </p>
                    </div>
                    <span className="font-mono-tech text-xs text-[#2563EB]">
                      {platform.external ? "Open Portal ↗" : "Explore Journey →"}
                    </span>
                  </>
                )
                return platform.external ? (
                  <a
                    key={platform.slug}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClass}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link key={platform.slug} href={platform.url} className={cardClass}>
                    {inner}
                  </Link>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ── SECTION 05: VERIFIED CLIENT TESTIMONIALS ────────────────── */
export function TestimonialsBand() {
  const [group, setGroup] = useState(0)
  const [autoShowAll, setAutoShowAll] = useState(false)

  const pageSize = 3
  const totalGroups = Math.ceil(testimonialsList.length / pageSize)
  const visibleItems = autoShowAll
    ? testimonialsList
    : testimonialsList.slice(group * pageSize, group * pageSize + pageSize)

  return (
    <section className="w-full bg-white py-20 sm:py-28 border-b border-[#E4E4DF]">
      <div className="frame-full">
        <SectionIntro
          eyebrow="05 / Client Perspectives"
          title="Trusted by founders, educators, and enterprise leaders."
          description="Authentic client testimonials preserved directly from Charvex Global engagements."
          rightSlot={
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setAutoShowAll((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#D8D8D2] bg-[#F6F5F1] text-xs font-mono-tech text-[#111318] hover:border-[#2563EB]"
              >
                {autoShowAll ? <Pause size={12} /> : <Play size={12} />}
                <span>{autoShowAll ? "Paged View" : `View All (${testimonialsList.length})`}</span>
              </button>

              {!autoShowAll && (
                <>
                  <button
                    type="button"
                    aria-label="Previous testimonials"
                    onClick={() => setGroup((g) => (g - 1 + totalGroups) % totalGroups)}
                    className="w-10 h-10 rounded-full border border-[#D8D8D2] flex items-center justify-center text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonials"
                    onClick={() => setGroup((g) => (g + 1) % totalGroups)}
                    className="w-10 h-10 rounded-full border border-[#D8D8D2] flex items-center justify-center text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>
          }
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleItems.map((t) => (
            <blockquote
              key={t.name}
              className="p-7 rounded-2xl bg-[#F6F5F1] border border-[#E4E4DF] flex flex-col justify-between min-h-[210px]"
            >
              <div>
                <Quote size={20} className="text-[#2563EB]/60 mb-4" />
                <p className="text-base sm:text-[1.0625rem] text-[#111318] leading-relaxed font-medium">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <footer className="pt-5 mt-6 border-t border-[#E4E4DF] flex items-center justify-between">
                <span className="font-display font-bold text-sm text-[#111318]">
                  {t.name}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#717786]">
                  Client
                </span>
              </footer>
            </blockquote>
          ))}
        </div>

        {!autoShowAll && (
          <div className="flex items-center justify-center gap-2 mt-8">
            {Array.from({ length: totalGroups }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Testimonial group ${idx + 1}`}
                onClick={() => setGroup(idx)}
                className="h-2 rounded-full transition-all"
                style={{
                  width: group === idx ? "28px" : "8px",
                  background: group === idx ? "#2563EB" : "#D4D6DC",
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/* ── SECTION 06: FINAL CONTACT / START YOUR JOURNEY CTA ──────── */
export function FinalCtaBand() {
  return (
    <section className="w-full bg-[#0D1017] text-white py-20 sm:py-28 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(37, 99, 235, 0.22) 0%, transparent 70%)",
        }}
      />

      <div className="frame-full relative z-10 text-center max-w-4xl mx-auto space-y-6">
        <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-sky-400">
          Next Step // Collaboration
        </div>
        <h2
          className="font-display font-bold text-white tracking-tight"
          style={{ fontSize: "clamp(2.25rem, 5vw, 4.25rem)", lineHeight: 1.05 }}
        >
          {homepageContent.finalCta.heading}
        </h2>
        <p className="text-base sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
          {homepageContent.finalCta.subtitle}
        </p>
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={homepageContent.finalCta.href}
            className="cta-pill-blue"
            style={{ padding: "1rem 2rem", fontSize: "0.95rem" }}
          >
            <span>{homepageContent.finalCta.buttonLabel}</span>
            <ArrowUpRight size={16} />
          </Link>
          <a
            href={`mailto:${brandAssets.emails.info}`}
            className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-white/20 text-sm font-display font-semibold text-white hover:bg-white hover:text-[#111318] transition-colors"
          >
            <span>{brandAssets.emails.info}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
