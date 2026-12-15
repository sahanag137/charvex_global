"use client"

import { AnimatedHeading, ScrollReveal } from "./ui-primitives"

export function ContactHero() {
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
          <div className="text-eyebrow mb-4">Contact Charvex Global</div>
        </ScrollReveal>

        <div className="mb-6" style={{ maxWidth: "22ch" }}>
          <AnimatedHeading as="h1" className="text-display">
            Let&apos;s build something built to last
          </AnimatedHeading>
        </div>

        <ScrollReveal delay={0.15}>
          <p className="text-body-lg font-editorial" style={{ maxWidth: "54ch" }}>
            Reach out for custom web development, ERP systems, AI &amp; data engineering, UI/UX design, or career and partnership conversations.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
