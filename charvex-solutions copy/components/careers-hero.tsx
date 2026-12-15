"use client"

import Link from "next/link"
import { ArrowUpRight, GraduationCap } from "lucide-react"
import { AnimatedHeading, ScrollReveal } from "./ui-primitives"
import { companyInfo } from "@/lib/company-data"

export function CareersHero() {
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
          <div className="text-eyebrow mb-4">Careers at Charvex Global</div>
        </ScrollReveal>

        <div className="mb-6" style={{ maxWidth: "22ch" }}>
          <AnimatedHeading as="h1" className="text-display">
            Shape the next wave of intelligent technology
          </AnimatedHeading>
        </div>

        <ScrollReveal delay={0.15}>
          <p className="text-body-lg font-editorial mb-8" style={{ maxWidth: "56ch" }}>
            Join engineers, data practitioners, and designers in Bengaluru building web ecosystems, ERP software, and practical AI products.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#open-roles" className="btn-primary" data-cursor="button">
              Explore Open Roles
              <ArrowUpRight size={15} />
            </a>
            <Link href="/internships" className="btn-secondary" data-cursor="button">
              <GraduationCap size={16} />
              Internships &amp; Courses (19+ Domains)
            </Link>
            <a
              href={`mailto:${companyInfo.contact.hrEmail}`}
              className="text-sm font-heading font-semibold text-[#C87549] hover:text-[#252421] transition-colors px-2"
              data-cursor="link"
            >
              {companyInfo.contact.hrEmail}
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
