"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { Award, Lightbulb, TrendingUp, Users } from "lucide-react"
import { careersContent } from "@/lib/charvex-source"

const pillarIcons = [Lightbulb, Users, TrendingUp, Award]

export function CareersCulture() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  })

  const progressScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1])

  return (
    <section
      aria-labelledby="culture-heading"
      className="w-full bg-[var(--surface-primary)] py-20 sm:py-28 border-b border-[#E4E4DF]"
    >
      <div className="frame-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Sticky editorial intro on desktop, normal flow on mobile */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
          <div className="eyebrow-mono">01 / Our Culture</div>
          <h2
            id="culture-heading"
            className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.6rem] text-[#111318] tracking-[-0.03em] leading-[1.08]"
          >
            Work built around curiosity, collaboration, and engineering standards.
          </h2>
          <p className="text-base sm:text-lg text-[#525866] leading-relaxed">
            {careersContent.cultureIntro}
          </p>
        </div>

        {/* Right: Scroll-connected pillar timeline */}
        <div ref={containerRef} className="lg:col-span-7 relative pl-6 sm:pl-10">
          {/* Background guide line */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-px bg-[#E4E4DF]"
          />
          {/* Animated scroll progress line */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReduced
                ? undefined
                : {
                    scaleY: progressScaleY,
                    transformOrigin: "top",
                  }
            }
            className="absolute left-0 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-[#2563EB] rounded-full"
          />

          <div className="space-y-6">
            {careersContent.culturePillars.map((pillar, index) => {
              const Icon = pillarIcons[index] || Lightbulb

              return (
                <motion.article
                  key={pillar.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative rounded-2xl border border-[#E4E4DF] bg-white p-6 sm:p-7 hover:border-[#2563EB]/45 hover:shadow-[0_18px_40px_rgba(17,19,24,0.06)] transition-all duration-300"
                >
                  {/* Node marker on vertical rail */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[45px] top-8 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#2563EB] group-hover:bg-[#2563EB] transition-colors"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tech text-xs text-[#2563EB] font-medium">
                          {pillar.index} //
                        </span>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111318]">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-base text-[#525866] leading-relaxed max-w-xl">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="w-11 h-11 rounded-xl bg-[#F6F5F1] border border-[#E4E4DF] flex items-center justify-center text-[#111318] group-hover:bg-[#EEF3FB] group-hover:text-[#2563EB] group-hover:border-[#2563EB]/25 shrink-0 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
