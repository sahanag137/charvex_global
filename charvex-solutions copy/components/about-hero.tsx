"use client"

import { AnimatedHeading, ScrollReveal } from "./ui-primitives"
import { companyInfo } from "@/lib/company-data"

export function AboutHero() {
  return (
    <section
      className="architectural-grid"
      style={{
        paddingTop: "clamp(7.5rem, 13vh, 10rem)",
        paddingBottom: "clamp(4rem, 7vh, 5.5rem)",
        backgroundColor: "#F7F5F0",
        backgroundImage:
          "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(200,117,73,0.10) 0%, transparent 62%)",
      }}
    >
      <div className="container-main">
        <ScrollReveal>
          <div className="text-eyebrow mb-4">About Charvex Global LLP</div>
        </ScrollReveal>

        <div className="mb-6" style={{ maxWidth: "24ch" }}>
          <AnimatedHeading as="h1" className="text-display">
            Engineering digital systems with editorial clarity
          </AnimatedHeading>
        </div>

        <ScrollReveal delay={0.15}>
          <p className="text-body-lg font-editorial mb-10" style={{ maxWidth: "56ch" }}>
            {companyInfo.introDescription}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.22}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-[#E3DED5]">
            {[
              { label: "Established", value: companyInfo.establishedDate },
              { label: "Incorporated", value: companyInfo.incorporatedDate },
              { label: "LLPIN", value: companyInfo.llpin },
              { label: "Location", value: "Mathikere, Bengaluru" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-eyebrow mb-1.5">{item.label}</div>
                <div className="font-heading font-bold text-base sm:text-lg text-[#252421]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
