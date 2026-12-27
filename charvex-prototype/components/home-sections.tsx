"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion"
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
import { ImageReveal, Reveal, SectionIntro, Stagger, StaggerItem } from "./motion-primitives"
import { ProjectPreviewFrame } from "./project-preview-frame"

/* ── SECTION 01: EDITORIAL COMPANY IDENTITY BAND ─────────────── */
export function IdentityBand() {
  return (
    <section className="w-full bg-[var(--surface-primary)] py-20 sm:py-28 border-b border-[#E4E4DF]">
      <div className="frame-full">
        <SectionIntro
          eyebrow="01 / Identity & Purpose"
          title="Technology structured around clarity, control, and enterprise scale."
          description="Every engagement combines full-stack engineering, practical AI, and design discipline under Charvex Global LLP."
          className="mb-14"
        />

        <div className="bg-[var(--surface-card)] border border-[#E4E4DF] rounded-2xl divide-y divide-[#E4E4DF] px-6 sm:px-8">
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
            className="link-underline inline-flex items-center gap-2 font-display font-semibold text-sm text-[#111318] hover:text-[#2563EB] transition-colors"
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
                <div className="bg-[var(--surface-card)] border border-[#E4E4DF] rounded-2xl p-6 sm:p-7">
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

function ServiceVisualCard({ active }: { active: ServiceItem }) {
  const Icon = serviceIcons[active.visualKind]
  return (
    <div className="rounded-3xl border border-[#E4E4DF] bg-[var(--surface-card)] p-7 sm:p-9 space-y-7 relative overflow-hidden shadow-[0_14px_34px_rgba(17,19,24,0.05)]">
      <div className="flex items-center justify-between relative z-10 border-b border-[#E4E4DF] pb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#EEF3FB] border border-[#2563EB]/20 flex items-center justify-center text-[#2563EB]">
            <Icon size={20} />
          </div>
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#2563EB]">
              Discipline {active.index} / 06
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111318]">
              {active.title}
            </h3>
          </div>
        </div>
        <span className="font-mono-tech text-[11px] text-[#717786] hidden sm:inline">
          ACTIVE SPEC
        </span>
      </div>

      <div className="space-y-3 relative z-10">
        <div className="font-display font-semibold text-lg text-[#111318] leading-snug">
          {active.headline}
        </div>
        <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
          {active.description}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10">
        {active.deliverables.map((item) => (
          <div
            key={item}
            className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[var(--surface-primary)] border border-[#E4E4DF] text-xs sm:text-sm text-[#111318]"
          >
            <CheckCircle2 size={15} className="text-[#2563EB] shrink-0 mt-0.5" />
            <span>{item}</span>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-[#E4E4DF] flex flex-wrap items-center justify-between gap-4 relative z-10">
        <div className="flex flex-wrap gap-1.5">
          {active.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full border border-[#E4E4DF] bg-[var(--surface-primary)] text-[#525866]"
            >
              {tech}
            </span>
          ))}
        </div>

        <Link
          href={`/services/${active.id}`}
          className="link-underline inline-flex items-center gap-2 text-sm font-display font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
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
    <section className="w-full bg-[var(--surface-primary)] text-[#111318] py-20 sm:py-28 border-b border-[#E4E4DF] relative overflow-hidden">
      <div className="frame-full relative z-10">
        <SectionIntro
          eyebrow="03 / Capabilities"
          title="Six core capabilities built to work in concert."
          description="Select a service domain to inspect how Charvex Global architects software, models, interfaces, and pipelines."
          rightSlot={
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--surface-card)] border border-[#E4E4DF] text-sm font-display font-semibold text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors w-fit"
            >
              Explore Services
              <ArrowUpRight size={15} />
            </Link>
          }
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left MSH-Inspired Interactive Numbered List */}
          <div className="lg:col-span-5 rounded-2xl bg-[var(--surface-card)] border border-[#E4E4DF] divide-y divide-[#E4E4DF] px-5">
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
                      style={{ color: selected ? "#2563EB" : "#717786" }}
                    >
                      {service.index}
                    </span>
                    <div>
                      <div
                        className="font-display font-bold text-lg sm:text-xl transition-colors"
                        style={{ color: selected ? "#111318" : "#525866" }}
                      >
                        {service.title}
                      </div>
                      <div className="text-xs text-[#717786] mt-1 line-clamp-1">
                        {service.description}
                      </div>
                    </div>
                  </div>
                  <span
                    className="w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all"
                    style={{
                      borderColor: selected ? "#2563EB" : "#E4E4DF",
                      background: selected ? "#2563EB" : "#FFFFFF",
                      color: selected ? "#FFFFFF" : "#111318",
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
                <ServiceVisualCard active={activeService} />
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
            <Reveal key={project.slug} delay={idx * 0.06}>
              <article
                onMouseEnter={() => setActiveSpotlight(idx)}
                className="group bg-white border border-[#E4E4DF] rounded-2xl p-4 h-full flex flex-col justify-between transition-all duration-300 hover:border-[#2563EB]/60 hover:shadow-[0_18px_42px_rgba(17,19,24,0.08)]"
              >
                <div>
                  <ImageReveal delay={idx * 0.06}>
                    <ProjectPreviewFrame project={project} compact />
                  </ImageReveal>

                  <div className="px-1 pt-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#2563EB]">
                        {project.category}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#717786]">
                        {project.index}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#111318]">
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
                    className="link-underline inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#111318] hover:text-[#2563EB] transition-colors"
                  >
                    Visit Website
                    <ArrowUpRight size={14} />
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
        <div className="bg-white border border-[#E4E4DF] rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E4E4DF]">
            <div>
              <div className="eyebrow-mono mb-1">Charvex Ecosystem</div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111318]">
                Three proprietary portals powering support, talent, and history
              </h3>
            </div>
            <Link
              href="/projects#platforms"
              className="link-underline font-display text-sm font-semibold text-[#2563EB] inline-flex items-center gap-1"
            >
              Inspect Platforms <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {charvexPlatforms.map((platform) => (
              <Link
                key={platform.slug}
                href={platform.url}
                target={platform.external ? "_blank" : undefined}
                rel={platform.external ? "noopener noreferrer" : undefined}
                className="group p-5 rounded-xl bg-[#F6F5F1] border border-[#E4E4DF] hover:border-[#2563EB] transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-tech text-[11px] text-[#2563EB]">
                      {platform.index}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-[#717786] group-hover:text-[#2563EB] transition-colors"
                    />
                  </div>
                  <h4 className="font-display font-bold text-lg text-[#111318]">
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
                  {platform.external ? "Open Portal ↗" : "Open Journey →"}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── SECTION 05: VERIFIED CLIENT TESTIMONIALS ────────────────── */
const TESTIMONIAL_EASE = [0.22, 1, 0.36, 1] as const

export function TestimonialsBand() {
  const [group, setGroup] = useState(0)
  const [direction, setDirection] = useState(1)
  const [autoShowAll, setAutoShowAll] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 })
  const reduceMotion = !!useReducedMotion()
  const shouldShow = reduceMotion || isInView

  const pageSize = 3
  const totalGroups = Math.ceil(testimonialsList.length / pageSize)
  const visibleItems = autoShowAll
    ? testimonialsList
    : testimonialsList.slice(group * pageSize, group * pageSize + pageSize)

  const goToGroup = (nextGroup: number, dir: number) => {
    setDirection(dir)
    setGroup(nextGroup)
  }

  return (
    <section className="w-full overflow-x-clip bg-[var(--surface-primary)] py-20 sm:py-28 border-b border-[#E4E4DF]">
      <div className="frame-full">
        <SectionIntro
          eyebrow="05 / Client Perspectives"
          title="Trusted by founders, educators, and enterprise leaders."
          description="Authentic client testimonials preserved directly from Charvex Global engagements."
          rightSlot={
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setDirection(1)
                  setAutoShowAll((prev) => !prev)
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#D8D8D2] bg-[var(--surface-card)] text-xs font-mono-tech text-[#111318] hover:border-[#2563EB]"
              >
                {autoShowAll ? <Pause size={12} /> : <Play size={12} />}
                <span>{autoShowAll ? "Paged View" : `View All (${testimonialsList.length})`}</span>
              </button>

              {!autoShowAll && (
                <>
                  <button
                    type="button"
                    aria-label="Previous testimonials"
                    onClick={() => goToGroup((group - 1 + totalGroups) % totalGroups, -1)}
                    className="w-10 h-10 rounded-full border border-[#D8D8D2] bg-[var(--surface-card)] flex items-center justify-center text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonials"
                    onClick={() => goToGroup((group + 1) % totalGroups, 1)}
                    className="w-10 h-10 rounded-full border border-[#D8D8D2] bg-[var(--surface-card)] flex items-center justify-center text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>
          }
          className="mb-12"
        />

        <div ref={sectionRef} className="relative">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={autoShowAll ? "all" : `group-${group}`}
              custom={direction}
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      x: autoShowAll ? 0 : direction * 28,
                      y: autoShowAll ? 14 : 0,
                    }
              }
              animate={shouldShow ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 0, y: 0 }}
              exit={
                reduceMotion
                  ? undefined
                  : {
                      opacity: 0,
                      x: autoShowAll ? 0 : direction * -28,
                      y: autoShowAll ? -10 : 0,
                    }
              }
              transition={{ duration: reduceMotion ? 0 : 0.34, ease: TESTIMONIAL_EASE }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {visibleItems.map((t, idx) => {
                const staggerDelay = reduceMotion ? 0 : Math.min(idx * 0.08, 0.32)
                return (
                  <motion.div
                    key={t.name}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.48,
                      delay: staggerDelay,
                      ease: TESTIMONIAL_EASE,
                    }}
                    className="flex"
                  >
                    <blockquote
                      data-testid="testimonial-card"
                      className="w-full p-7 rounded-2xl bg-[var(--surface-card)] border border-[#E4E4DF] flex flex-col justify-between min-h-[210px] shadow-[0_8px_24px_rgba(17,19,24,0.04)] transition-[translate,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-[7px] hover:shadow-[0_18px_40px_rgba(17,19,24,0.09)]"
                    >
                      <div>
                        <motion.span
                          initial={reduceMotion ? false : { opacity: 0, scale: 0.78 }}
                          animate={shouldShow ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.78 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.42,
                            delay: staggerDelay + (reduceMotion ? 0 : 0.06),
                            ease: TESTIMONIAL_EASE,
                          }}
                          className="inline-block mb-4 origin-center"
                        >
                          <Quote size={20} className="text-[#2563EB]/60" />
                        </motion.span>
                        <motion.p
                          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                          animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.46,
                            delay: staggerDelay + (reduceMotion ? 0 : 0.11),
                            ease: TESTIMONIAL_EASE,
                          }}
                          className="text-base sm:text-[1.0625rem] text-[#111318] leading-relaxed font-medium"
                        >
                          &ldquo;{t.quote}&rdquo;
                        </motion.p>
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
                  </motion.div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {!autoShowAll && (
          <div className="flex items-center justify-center gap-2 mt-8">
            {Array.from({ length: totalGroups }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Testimonial group ${idx + 1}`}
                onClick={() => goToGroup(idx, idx >= group ? 1 : -1)}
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
export function FinalCtaBand({
  showGrid = false,
}: {
  tone?: "dark" | "page"
  showGrid?: boolean
}) {
  return (
    <section
      className={`w-full bg-[var(--surface-primary)] text-[#111318] py-20 sm:py-28 relative overflow-hidden ${showGrid ? "grid-blueprint" : ""}`}
    >
      <div className="frame-full relative z-10">
        <Stagger
          stagger={0.12}
          className="max-w-5xl mx-auto rounded-3xl bg-[#0F1F3D] border border-white/15 px-6 sm:px-12 py-12 sm:py-16 text-center space-y-6 shadow-[0_20px_50px_rgba(15,31,61,0.28)]"
        >
          <StaggerItem>
            <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#93C5FD]">
              Next Step // Collaboration
            </div>
          </StaggerItem>
          <StaggerItem>
            <h2
              className="font-display font-bold text-white tracking-tight"
              style={{ fontSize: "clamp(2.25rem, 5vw, 4.25rem)", lineHeight: 1.05 }}
            >
              {homepageContent.finalCta.heading}
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-base sm:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
              {homepageContent.finalCta.subtitle}
            </p>
          </StaggerItem>
          <StaggerItem>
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
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-white/25 bg-white/10 text-sm font-display font-semibold text-white hover:bg-white hover:text-[#0F1F3D] hover:border-white transition-colors"
              >
                <span>{brandAssets.emails.info}</span>
              </a>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
