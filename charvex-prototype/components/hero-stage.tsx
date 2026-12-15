"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight, Compass, ArrowRight } from "lucide-react"
import { brandAssets, homepageContent } from "@/lib/charvex-source"

export function HeroStage() {
  return (
    <section className="relative w-full min-h-[92svh] flex flex-col justify-between bg-[#F6F5F1] grid-blueprint overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      {/* Controlled Subtle Atmospheric Wash (static/subtle, non-distracting) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 74% 38%, rgba(37, 99, 235, 0.085) 0%, rgba(14, 165, 233, 0.03) 48%, transparent 72%)",
        }}
      />

      <div className="frame-full relative z-10 flex-1 flex items-center pb-14 lg:pb-20">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
          {/* Primary Left Block: IntouchCX scale + MSH typography & hierarchy */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E4E4DF] shadow-xs"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#111318]">
                {brandAssets.legalName} · Bengaluru · {brandAssets.llpin}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="display-hero text-[#111318] max-w-[16ch]"
            >
              Transform Your Business with{" "}
              <span className="text-[#2563EB]">Enterprise Technology.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="text-lg sm:text-xl text-[#525866] leading-relaxed max-w-2xl"
            >
              {homepageContent.heroSubtitle}
            </motion.p>

            {/* Primary Actions (verbatim preserved + Visionary Journey link) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Link href={homepageContent.heroCtas.primary.href} className="cta-pill-dark">
                <span>{homepageContent.heroCtas.primary.label}</span>
                <ArrowRight size={16} />
              </Link>

              <Link href={homepageContent.heroCtas.secondary.href} className="cta-pill-light">
                <span>{homepageContent.heroCtas.secondary.label}</span>
              </Link>

              <Link
                href="/journey"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-display font-semibold text-[#111318] hover:text-[#2563EB] transition-colors"
              >
                <Compass size={16} className="text-[#2563EB]" />
                <span>{homepageContent.heroCtas.journey.label}</span>
                <ArrowUpRight size={14} className="text-[#2563EB]" />
              </Link>
            </motion.div>
          </div>

          {/* Right Composition: Nexvia-inspired Geometric Halo Prism & Monospace Spec Callouts */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative hidden md:flex items-center justify-center min-h-[430px] lg:min-h-[490px]"
          >
            {/* Large Watermark Depth Layer */}
            <div
              aria-hidden="true"
              className="absolute select-none pointer-events-none font-display font-bold tracking-tighter text-[#111318]/[0.035]"
              style={{ fontSize: "clamp(5.5rem, 11vw, 9.5rem)", lineHeight: 0.9 }}
            >
              AI·ERP
            </div>

            {/* Concentric Orbital Blueprint Rings */}
            <div className="relative w-[360px] h-[360px] xl:w-[410px] xl:h-[410px] flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-[#D9DCE3]" />
              <div className="absolute inset-6 rounded-full border border-dashed border-[#2563EB]/30" />
              <div className="absolute inset-14 rounded-full bg-white/80 border border-[#E4E4DF] shadow-[0_24px_64px_rgba(17,19,24,0.08)] backdrop-blur-md flex flex-col items-center justify-center p-8 text-center">
                <img
                  src={brandAssets.logoPath}
                  alt="Charvex Logo"
                  width={84}
                  height={88}
                  className="h-20 w-auto object-contain mb-4"
                />
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#2563EB]">
                  Enterprise Architecture
                </div>
                <div className="font-display font-bold text-lg text-[#111318] mt-1">
                  AI · Cloud · ERP · Web
                </div>
              </div>

              {/* Thin Leader-Line Callout: Top Left */}
              <div className="hidden sm:flex items-center gap-2 absolute -left-8 top-10">
                <div className="bg-white border border-[#E4E4DF] rounded-lg px-3 py-1.5 shadow-xs">
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#2563EB]">
                    01 // Core
                  </div>
                  <div className="font-display text-xs font-semibold text-[#111318]">
                    AI &amp; Data Platforms
                  </div>
                </div>
                <span className="w-8 h-px bg-[#2563EB]/45" />
              </div>

              {/* Thin Leader-Line Callout: Bottom Right */}
              <div className="hidden sm:flex items-center gap-2 absolute -right-6 bottom-12">
                <span className="w-8 h-px bg-[#2563EB]/45" />
                <div className="bg-white border border-[#E4E4DF] rounded-lg px-3 py-1.5 shadow-xs">
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#2563EB]">
                    02 // Status
                  </div>
                  <div className="font-display text-xs font-semibold text-[#111318]">
                    Est. {brandAssets.establishedDate}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Full-Width Disciplines Strip + Subtle Sweeping Border */}
      <div className="relative z-10 w-full border-t border-[#E4E4DF] bg-white/75 backdrop-blur-sm">
        <div className="frame-full py-4 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="font-mono-tech uppercase tracking-[0.14em] text-[#717786]">
            Web Development · ERP Systems · Machine Learning · UI/UX · AI &amp; Data Science · DevOps
          </div>
          <a
            href={brandAssets.externalPortals.visionaryJourney}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech uppercase tracking-[0.12em] text-[#2563EB] hover:underline inline-flex items-center gap-1"
          >
            journey.charvexglobal.com <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  )
}
