"use client"

import { AnimatedHeading, ScrollReveal } from "./ui-primitives"
import { projectsData } from "@/lib/company-data"

export function ProjectsHero() {
  return (
    <section
      className="architectural-grid"
      style={{
        paddingTop: "clamp(7.5rem, 13vh, 10rem)",
        paddingBottom: "clamp(3.5rem, 6vh, 5rem)",
        backgroundColor: "#F7F5F0",
        backgroundImage:
          "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(200,117,73,0.10) 0%, transparent 62%)",
      }}
    >
      <div className="container-main">
        <ScrollReveal>
          <div className="text-eyebrow mb-4">Clients &amp; Portfolio</div>
        </ScrollReveal>

        <div className="mb-6" style={{ maxWidth: "22ch" }}>
          <AnimatedHeading as="h1" className="text-display">
            Platforms and brands engineered to perform
          </AnimatedHeading>
        </div>

        <ScrollReveal delay={0.15}>
          <p className="text-body-lg font-editorial mb-8" style={{ maxWidth: "56ch" }}>
            From school management systems and educational institutions across Bengaluru to manufacturing, export, and workforce enterprises.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="flex flex-wrap gap-3 pt-6 border-t border-[#E3DED5] text-xs font-heading font-semibold text-[#74716B]">
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#E3DED5] text-[#252421]">
              {projectsData.length} Featured Solutions
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#E3DED5]">
              Education &amp; EdTech
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#E3DED5]">
              Business &amp; Enterprise
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
