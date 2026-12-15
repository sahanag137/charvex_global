"use client"

import Link from "next/link"
import { AnimatedHeading, ScrollReveal } from "./ui-primitives"
import { servicesData } from "@/lib/company-data"

export function ServicesHero() {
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
          <div className="text-eyebrow mb-4">Our Capabilities</div>
        </ScrollReveal>

        <div className="mb-6" style={{ maxWidth: "22ch" }}>
          <AnimatedHeading as="h1" className="text-display">
            Technology crafted across six core domains
          </AnimatedHeading>
        </div>

        <ScrollReveal delay={0.15}>
          <p className="text-body-lg font-editorial mb-9" style={{ maxWidth: "54ch" }}>
            Each discipline pairs modern architectural rigor with human-centered design — tailored for startups, schools, and growing enterprises.
          </p>
        </ScrollReveal>

        {/* Quick Jump Index */}
        <ScrollReveal delay={0.2}>
          <div className="flex flex-wrap gap-2.5 pt-6 border-t border-[#E3DED5]">
            {servicesData.map((s) => (
              <Link
                key={s.id}
                href={`#${s.id}`}
                className="px-4 py-2 rounded-lg bg-white border border-[#E3DED5] text-xs sm:text-sm font-heading font-semibold text-[#252421] hover:border-[#C87549] hover:text-[#C87549] transition-colors"
                data-cursor="link"
              >
                <span className="text-[#C87549] mr-1.5">{s.number}</span>
                {s.title}
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
