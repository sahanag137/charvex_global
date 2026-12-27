"use client"

import Link from "next/link"
import { useRef } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion"
import { ArrowDownRight, ArrowRight, Briefcase, GraduationCap, MapPin } from "lucide-react"
import { brandAssets, careersContent } from "@/lib/charvex-source"

interface CareersHeroProps {
  fullTimeCount: number
  internshipCount: number
}

const ease = [0.22, 1, 0.36, 1] as const

export function CareersHero({ fullTimeCount, internshipCount }: CareersHeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22, mass: 0.5 })
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22, mass: 0.5 })

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10])
  const layerShiftX = useTransform(smoothX, [-0.5, 0.5], [-12, 12])
  const backShiftX = useTransform(smoothX, [-0.5, 0.5], [10, -10])
  const backShiftY = useTransform(smoothY, [-0.5, 0.5], [8, -8])

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || event.pointerType !== "mouse" || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    const normalizedX = (event.clientX - rect.left) / rect.width - 0.5
    const normalizedY = (event.clientY - rect.top) / rect.height - 0.5
    pointerX.set(normalizedX)
    pointerY.set(normalizedY)
  }

  const handlePointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full overflow-x-clip bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF] pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-24"
    >
      {/* Subtle ambient geometric depth rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 w-72 h-72 sm:w-[420px] sm:h-[420px] rounded-full border border-[#2563EB]/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-0 w-56 h-56 rounded-full border border-[#111318]/8"
      />

      <div className="frame-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial headline, copy, and CTAs */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-7">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E4E4DF] shadow-2xs"
          >
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#111318]">
              Careers &amp; Talent · {brandAssets.legalName}
            </span>
          </motion.div>

          <div className="space-y-1">
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease }}
              className="display-hero text-[#111318] tracking-[-0.035em] leading-[1.03]"
            >
              Build Real Software.{" "}
              <span className="text-[#2563EB]">Grow With Purpose.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            className="text-base sm:text-lg lg:text-xl text-[#525866] leading-relaxed max-w-2xl"
          >
            {careersContent.subtitle}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease }}
            className="flex flex-wrap items-center gap-3.5 pt-1"
          >
            <a href="#open-positions" className="cta-pill-dark group">
              Explore Open Roles
              <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <Link href="/careers/data-scientist/apply" className="cta-pill-outline group">
              Apply for Data Scientist
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          {/* Grounded opportunity counts from real data */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34, ease }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-4 border-t border-[#E4E4DF] font-mono-tech text-xs text-[#525866]"
          >
            <span className="inline-flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-[#2563EB]" />
              <strong className="text-[#111318]">{fullTimeCount}</strong> Full-Time Role
            </span>
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5 text-[#2563EB]" />
              <strong className="text-[#111318]">{internshipCount}</strong> Internship Tracks
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
              Bengaluru
            </span>
          </motion.div>
        </div>

        {/* Right: Pointer-reactive 3D layered architectural recruitment stage (desktop) + clean compact stack (mobile) */}
        <div className="lg:col-span-5 flex items-center justify-center">
          {/* Desktop & Tablet 3D stage: flow-based vertical layout guarantees zero overlap */}
          <div
            className="hidden sm:flex relative w-full max-w-[440px] items-center justify-center py-2"
            style={{ perspective: "1200px" }}
          >
            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : {
                      rotateX,
                      rotateY,
                      transformStyle: "preserve-3d",
                    }
              }
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease }}
              className="relative w-full flex flex-col gap-4"
            >
              {/* Rear architectural wireframe plate (strictly behind all content) */}
              <motion.div
                style={
                  prefersReduced
                    ? undefined
                    : {
                        x: backShiftX,
                        y: backShiftY,
                        transform: "translateZ(-36px)",
                      }
                }
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-12 bottom-12 z-0 rounded-3xl border border-[#2563EB]/25 bg-white/55 backdrop-blur-[2px] -rotate-3 shadow-[0_24px_60px_rgba(17,19,24,0.06)]"
              />

              {/* Top row: Application Flow badge (above main card, never overlapping) */}
              <motion.div
                data-testid="careers-flow-badge"
                style={
                  prefersReduced
                    ? undefined
                    : {
                        x: backShiftX,
                        transform: "translateZ(28px)",
                      }
                }
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        y: [0, -3, 0],
                      }
                }
                transition={{
                  duration: 6.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 self-start rounded-2xl bg-white border border-[#E4E4DF] px-4 py-2.5 shadow-[0_12px_28px_rgba(17,19,24,0.08)]"
              >
                <div className="font-mono-tech text-[10px] text-[#717786]">Application Flow</div>
                <div className="font-display font-semibold text-xs text-[#111318] mt-0.5">
                  6-Step Portal · PDF / DOCX
                </div>
              </motion.div>

              {/* Center row: General Recruitment Card (highest z-index, represents full-time & internships) */}
              <motion.div
                data-testid="careers-main-card"
                whileHover={
                  prefersReduced
                    ? undefined
                    : { y: -4, transition: { duration: 0.25, ease } }
                }
                style={
                  prefersReduced
                    ? undefined
                    : {
                        transform: "translateZ(20px)",
                      }
                }
                className="relative z-20 w-full max-w-[360px] mx-auto rounded-3xl bg-white border border-[#E4E4DF] p-7 shadow-[0_24px_60px_rgba(17,19,24,0.1)] hover:border-[#2563EB]/40 hover:shadow-[0_28px_70px_rgba(17,19,24,0.14)] transition-colors space-y-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[#EEF3FB] text-[#2563EB] font-medium">
                    Charvex Careers
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#525866]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    Accepting Applications
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-display font-bold text-3xl text-[#111318] tracking-[-0.03em] leading-[1.08]">
                    JOIN OUR{" "}
                    <span className="text-[#2563EB]">TEAM</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-[#525866] leading-relaxed">
                    Open paths for both full-time engineers and emerging talent across structured internship tracks.
                  </p>
                </div>

                <dl className="space-y-2 text-xs border-t border-[#E4E4DF] pt-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#717786]">Full-Time Roles</dt>
                    <dd className="font-semibold text-[#111318]">{fullTimeCount} Open</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#717786]">Internship Tracks</dt>
                    <dd className="font-semibold text-[#111318]">{internshipCount} Domains</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#717786]">Location</dt>
                    <dd className="font-semibold text-[#111318]">Bengaluru</dd>
                  </div>
                </dl>

                <a
                  href="#open-positions"
                  className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  Explore Opportunities
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>

              {/* Bottom row: Internship tracks card (below main card, never overlapping) */}
              <motion.div
                data-testid="careers-tracks-badge"
                style={
                  prefersReduced
                    ? undefined
                    : {
                        x: layerShiftX,
                        transform: "translateZ(32px)",
                      }
                }
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        y: [0, 3, 0],
                      }
                }
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 self-end rounded-2xl bg-[#111318] text-white px-5 py-3.5 shadow-[0_18px_40px_rgba(17,19,24,0.22)] border border-white/10"
              >
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#94A3B8]">
                  Structured Tracks
                </div>
                <div className="font-display font-bold text-sm mt-0.5 text-white">
                  {internshipCount} Internship Domains
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Mobile compact composition (lightweight, zero clipping) */}
          <div className="sm:hidden w-full rounded-2xl bg-white border border-[#E4E4DF] p-5 shadow-[0_12px_28px_rgba(17,19,24,0.06)] space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[#EEF3FB] text-[#2563EB] font-medium">
                Charvex Careers
              </span>
              <span className="font-mono-tech text-[10px] text-[#717786]">Full-Time &amp; Interns</span>
            </div>
            <div className="space-y-2.5">
              <h2 className="font-display font-bold text-2xl text-[#111318] tracking-[-0.02em]">
                JOIN OUR <span className="text-[#2563EB]">TEAM</span>
              </h2>
              <dl className="space-y-1.5 text-xs border-t border-[#E4E4DF] pt-2.5">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#717786]">Full-Time Roles</dt>
                  <dd className="font-medium text-[#111318]">{fullTimeCount} Open</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#717786]">Internship Tracks</dt>
                  <dd className="font-medium text-[#111318]">{internshipCount} Domains</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#717786]">Location</dt>
                  <dd className="font-medium text-[#111318]">Bengaluru</dd>
                </div>
              </dl>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#E4E4DF]">
              <span className="font-mono-tech text-[11px] text-[#525866]">
                6-Step Portal
              </span>
              <a
                href="#open-positions"
                className="inline-flex items-center gap-1 font-display text-xs font-semibold text-[#2563EB] hover:underline"
              >
                Explore Roles
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
