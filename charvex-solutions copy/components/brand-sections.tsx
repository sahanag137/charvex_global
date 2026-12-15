"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { ArrowUpRight, CheckCircle2, Compass, ShieldCheck, Layers, Sparkles } from "lucide-react"
import { SectionContainer, SectionHeading, ScrollReveal } from "./ui-primitives"
import { afravexData, companyInfo, leadershipData } from "@/lib/company-data"

/* ── SECTION 2: BRAND INTRODUCTION ──────────────────────────── */
export function BrandIntroduction() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <SectionContainer bg="secondary" id="brand-intro">
      <div className="container-main">
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-12 items-center"
          style={{ gap: "clamp(2.5rem, 6vw, 5.5rem)" }}
        >
          {/* Left: Editorial Display + Architectural Visual */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <div className="text-eyebrow mb-4">About Charvex Global</div>
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-display"
                style={{ color: "#252421" }}
              >
                {companyInfo.introStatement.split("limitless.")[0]}
                <span style={{ color: "#C87549" }}>limitless.</span>
              </motion.h2>
            </div>

            {/* Architectural Intersection Composition */}
            <ScrollReveal delay={0.15}>
              <div
                style={{
                  background: "#FAF8F3",
                  border: "1px solid #E3DED5",
                  borderRadius: "1.25rem",
                  padding: "1.75rem",
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: "1rem",
                }}
              >
                {[
                  { icon: Layers, title: "Engineering", note: "Web & Cloud" },
                  { icon: Sparkles, title: "Intelligence", note: "AI & Data" },
                  { icon: Compass, title: "Design", note: "UI/UX Systems" },
                ].map(({ icon: Icon, title, note }) => (
                  <div
                    key={title}
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid #E3DED5",
                      borderRadius: "0.875rem",
                      padding: "1rem",
                    }}
                  >
                    <Icon size={18} style={{ color: "#C87549", marginBottom: "0.65rem" }} />
                    <div className="font-heading font-bold text-sm text-[#252421]">{title}</div>
                    <div className="text-xs text-[#74716B] mt-0.5">{note}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Narrative & Verified Company Identity */}
          <div className="lg:col-span-6">
            <ScrollReveal delay={0.2} direction="left">
              <div className="space-y-6">
                <p
                  className="font-editorial"
                  style={{
                    fontSize: "clamp(1.0625rem, 1.45vw, 1.2rem)",
                    lineHeight: 1.75,
                    color: "#252421",
                  }}
                >
                  {companyInfo.introDescription}
                </p>

                <p style={{ fontSize: "0.95rem", lineHeight: 1.75, color: "#74716B" }}>
                  From dedicated school management systems and educational portals to enterprise ERP workflows and B2B digital ecosystems, every Charvex Global engagement pairs clean architectural engineering with unmistakable design clarity.
                </p>

                <div
                  className="grid grid-cols-2 gap-5 pt-6 border-t border-[#D9D2C7]"
                >
                  {[
                    { label: "Established", value: companyInfo.establishedDate },
                    { label: "Incorporated", value: companyInfo.incorporatedDate },
                    { label: "Legal Entity", value: `LLP · ${companyInfo.llpin}` },
                    { label: "Headquarters", value: "Mathikere, Bengaluru" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="text-eyebrow mb-1">{item.label}</div>
                      <div className="font-heading font-semibold text-sm sm:text-base text-[#252421]">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 font-heading font-semibold text-sm text-[#252421] hover:text-[#C87549] transition-colors group"
                    data-cursor="link"
                  >
                    <span>Explore our story &amp; leadership</span>
                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}

/* ── SECTION 5: AFRAVEX SPOTLIGHT ────────────────────────────── */
export function AfravexSpotlight() {
  const [activeModuleId, setActiveModuleId] = useState(afravexData.modules[0].id)
  const activeModule =
    afravexData.modules.find((m) => m.id === activeModuleId) ?? afravexData.modules[0]

  return (
    <SectionContainer bg="accent-light" id="afravex">
      <div className="container-main">
        <div
          className="grid grid-cols-1 lg:grid-cols-12 items-center"
          style={{ gap: "clamp(2.5rem, 5.5vw, 5rem)" }}
        >
          {/* Left: Product Positioning & Feature Tabs */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#C87549]/25 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C87549]" />
                <span className="text-eyebrow" style={{ letterSpacing: "0.14em" }}>
                  Product Spotlight
                </span>
              </div>

              <h2 className="text-display mb-4" style={{ color: "#252421" }}>
                {afravexData.name}
              </h2>
              <p
                className="font-editorial font-medium mb-3"
                style={{ fontSize: "clamp(1.0625rem, 1.4vw, 1.2rem)", color: "#252421" }}
              >
                {afravexData.tagline}
              </p>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.75, color: "#5C5852" }}>
                {afravexData.description}
              </p>
            </div>

            {/* Interactive Module Selector */}
            <div className="flex flex-wrap gap-2">
              {afravexData.modules.map((mod) => {
                const selected = mod.id === activeModuleId
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveModuleId(mod.id)}
                    className="px-4 py-2 rounded-lg text-xs font-heading font-semibold transition-all"
                    style={{
                      background: selected ? "#252421" : "rgba(255,255,255,0.72)",
                      color: selected ? "#FFFFFF" : "#252421",
                      border: selected ? "1px solid #252421" : "1px solid #DDD3C6",
                    }}
                    data-cursor="button"
                  >
                    {mod.label}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {afravexData.technologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/projects#afravex" className="btn-primary" data-cursor="button">
                Explore Afravex
                <ArrowUpRight size={16} />
              </Link>
              <Link href="/contact?service=ERP%20Systems" className="btn-secondary" data-cursor="button">
                Request Walkthrough
              </Link>
            </div>
          </div>

          {/* Right: Interactive Layered UI Composition */}
          <div className="lg:col-span-6">
            <ScrollReveal direction="left">
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E3DED5",
                  borderRadius: "1.5rem",
                  padding: "clamp(1.25rem, 3vw, 2rem)",
                  boxShadow: "0 24px 60px rgba(37, 36, 33, 0.1)",
                }}
                data-cursor="explore"
              >
                {/* Mockup Top Chrome */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#EDE8E0]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E3DED5]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E3DED5]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C87549]" />
                    <span className="ml-2 text-xs font-medium text-[#74716B]">
                      afravex · {activeModule.label.toLowerCase()}
                    </span>
                  </div>
                  <span className="tech-tag-accent">Workspace</span>
                </div>

                {/* Active Module Panel */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeModule.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div
                      style={{
                        background: "#FAF8F3",
                        border: "1px solid #E3DED5",
                        borderRadius: "1rem",
                        padding: "1.35rem",
                      }}
                    >
                      <div className="text-eyebrow mb-2">Active Module</div>
                      <h3 className="font-heading font-bold text-xl text-[#252421] mb-2">
                        {activeModule.title}
                      </h3>
                      <p className="text-sm text-[#74716B] leading-relaxed">
                        {activeModule.description}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {activeModule.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-3 p-3 rounded-xl border border-[#EDE8E0] bg-[#FFFFFF]"
                        >
                          <CheckCircle2 size={16} style={{ color: "#C87549", marginTop: "2px", flexShrink: 0 }} />
                          <span className="text-sm text-[#252421]">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Visual Module Bar Grid */}
                    <div className="grid grid-cols-3 gap-3 pt-1">
                      {["Role Access", "Live Records", "Audit Ready"].map((badge, idx) => (
                        <div
                          key={badge}
                          className="p-3 rounded-xl bg-[#F7F5F0] border border-[#E3DED5] text-center"
                        >
                          <div className="font-heading font-bold text-xs text-[#252421]">{badge}</div>
                          <div
                            className="h-1.5 rounded-full mt-2 mx-auto"
                            style={{
                              width: idx === 1 ? "85%" : "68%",
                              background: idx === 0 ? "#C87549" : "#D9D2C7",
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}

/* ── SECTION 6: WHY CHARVEX ──────────────────────────────────── */
export function WhyCharvex() {
  return (
    <SectionContainer bg="primary" id="why-charvex">
      <div className="container-main">
        <div
          className="grid grid-cols-1 lg:grid-cols-12 items-start mb-14"
          style={{ gap: "clamp(2rem, 5vw, 4rem)" }}
        >
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Why Charvex Global"
              title="Vision, craft, and engineering clarity"
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <ScrollReveal delay={0.1}>
              <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-[#E3DED5]">
                <div className="text-eyebrow mb-2">Vision</div>
                <p className="text-sm sm:text-base text-[#252421] leading-relaxed">
                  {companyInfo.vision}
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E3DED5]">
                <div className="text-eyebrow mb-2">Mission</div>
                <p className="text-sm sm:text-base text-[#252421] leading-relaxed">
                  {companyInfo.mission}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* 4 Core Pillars */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ gap: "clamp(1rem, 2vw, 1.5rem)" }}
        >
          {companyInfo.values.map((val, i) => (
            <ScrollReveal key={val.number} delay={i * 0.08}>
              <div className="card-premium p-7 h-full flex flex-col justify-between">
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-space-grotesk)",
                      fontSize: "2.25rem",
                      fontWeight: 700,
                      color: "rgba(200, 117, 73, 0.25)",
                      letterSpacing: "-0.04em",
                      lineHeight: 1,
                      marginBottom: "1.25rem",
                    }}
                  >
                    {val.number}
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#252421] mb-3">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#74716B] leading-relaxed">{val.description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#EDE8E0] flex items-center gap-2 text-xs font-medium text-[#C87549]">
                  <ShieldCheck size={14} />
                  <span>Charvex Standard</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionContainer>
  )
}

/* ── SECTION 8: LEADERSHIP ───────────────────────────────────── */
export function LeadershipSection() {
  return (
    <SectionContainer bg="cream" id="leadership">
      <div className="container-main">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Leadership"
            title="Guided by builders & partners"
            subtitle="The founding leadership team steering strategy, engineering architecture, operations, and visual design at Charvex Global LLP."
          />
          <Link href="/about" className="btn-secondary" data-cursor="button">
            About the Company
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ gap: "clamp(1rem, 2vw, 1.5rem)" }}
        >
          {leadershipData.map((member, i) => (
            <ScrollReveal key={member.name} delay={i * 0.09}>
              <article className="card-premium p-6 h-full flex flex-col">
                {/* Editorial Geometric Portrait Frame */}
                <div
                  className="relative overflow-hidden rounded-xl mb-5 border border-[#E3DED5]"
                  style={{
                    height: "180px",
                    background:
                      i % 2 === 0
                        ? "linear-gradient(135deg, #FAF8F3 0%, #EFEBE3 55%, #F2E5DB 100%)"
                        : "linear-gradient(135deg, #EFEBE3 0%, #E8DFD1 60%, #FAF8F3 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="140"
                    height="140"
                    viewBox="0 0 140 140"
                    fill="none"
                    style={{ position: "absolute", opacity: 0.45 }}
                  >
                    <circle cx="70" cy="70" r="56" stroke="#C87549" strokeWidth="1" strokeDasharray="4 4" />
                    <circle cx="70" cy="70" r="38" stroke="#252421" strokeWidth="0.75" strokeOpacity="0.25" />
                  </svg>
                  <div
                    style={{
                      width: "72px",
                      height: "72px",
                      borderRadius: "50%",
                      background: i === 0 ? "#C87549" : "#252421",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-space-grotesk)",
                      fontSize: "1.25rem",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      position: "relative",
                      boxShadow: "0 10px 26px rgba(37, 36, 33, 0.16)",
                    }}
                  >
                    {member.initials}
                  </div>
                </div>

                <div className="text-eyebrow mb-1.5">{member.role}</div>
                <h3 className="font-heading font-bold text-xl text-[#252421] mb-3">
                  {member.name}
                </h3>
                <p className="text-sm text-[#74716B] leading-relaxed mb-5 flex-1">
                  {member.bio}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#EDE8E0]">
                  {member.focusAreas.map((area) => (
                    <span key={area} className="tech-tag">
                      {area}
                    </span>
                  ))}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionContainer>
  )
}
