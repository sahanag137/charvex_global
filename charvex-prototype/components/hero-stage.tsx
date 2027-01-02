"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, Compass, ArrowRight } from "lucide-react"
import { homepageContent } from "@/lib/charvex-source"

export function HeroStage() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="relative w-full min-h-[92svh] flex flex-col justify-between bg-[var(--surface-primary)] grid-blueprint overflow-hidden pt-28 sm:pt-32 lg:pt-36">

      <div className="frame-full relative z-10 flex-1 flex items-center pb-14 lg:pb-20">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
          {/* Primary Left Block: IntouchCX scale + MSH typography & hierarchy */}
          <div className="lg:col-span-7 space-y-7">
           
            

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

          {/* Right Composition: 3D Digital Infrastructure Illustration */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center lg:justify-end"
            style={{ perspective: "1400px" }}
          >
            <motion.div
              animate={
                prefersReduced
                  ? undefined
                  : {
                      y: [0, -10, 0],
                      rotateY: [-2.2, 2.2, -2.2],
                      rotateX: [1.2, -1.0, 1.2],
                    }
              }
              transition={{
                duration: 9.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative w-full max-w-[340px] sm:max-w-[430px] md:max-w-[490px] lg:max-w-[580px] aspect-square lg:scale-[1.12] xl:scale-[1.18] lg:origin-center select-none pointer-events-none"
            >
              <div
                className="relative h-full w-full overflow-hidden"
                style={{
                  maskImage: "radial-gradient(ellipse 74% 74% at 50% 50%, #000 58%, transparent 98%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 74% 74% at 50% 50%, #000 58%, transparent 98%)",
                }}
              >
                <img
                  src="/hero-infrastructure.jpg"
                  alt="3D transparent glass architectural platforms with floating cobalt-blue cubes representing Charvex Global digital infrastructure"
                  width={1024}
                  height={1024}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-contain"
                />

                {/* Subtle shifting studio light reflection */}
                {!prefersReduced && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ x: "-120%", opacity: 0 }}
                    animate={{ x: ["-120%", "140%"], opacity: [0, 0.22, 0] }}
                    transition={{
                      duration: 7.5,
                      repeat: Infinity,
                      repeatDelay: 2.5,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(115deg, transparent 32%, rgba(255,255,255,0.55) 48%, rgba(147,197,253,0.18) 54%, transparent 68%)",
                    }}
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
