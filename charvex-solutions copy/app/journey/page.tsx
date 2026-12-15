import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Building2, Calendar, ExternalLink, FileCheck2, MapPin } from "lucide-react"
import { AnimatedHeading, ScrollReveal, SectionContainer, SectionHeading } from "@/components/ui-primitives"
import { CompanyJourneySection } from "@/components/journey-timeline"
import { CTASection } from "@/components/cta-section"
import { companyInfo, journeyMilestones } from "@/lib/company-data"

export const metadata: Metadata = {
  title: "Company Journey",
  description:
    "Explore the milestones, incorporation history, client deployments, and growth journey of Charvex Global LLP.",
}

export default function JourneyPage() {
  return (
    <main className="min-h-screen bg-charvex-primary">
      {/* Journey Hero */}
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
            <div className="text-eyebrow mb-4">Milestones &amp; Incorporation</div>
          </ScrollReveal>

          <div className="mb-6" style={{ maxWidth: "22ch" }}>
            <AnimatedHeading as="h1" className="text-display">
              Our Journey &amp; Growth Timeline
            </AnimatedHeading>
          </div>

          <ScrollReveal delay={0.15}>
            <p className="text-body-lg font-editorial mb-8" style={{ maxWidth: "56ch" }}>
              Tracing Charvex Global LLP from our founding on {companyInfo.establishedDate} through institutional platforms, educational mentorship programs, and official MCA incorporation on {companyInfo.incorporatedDate}.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-wrap gap-3">
              <a
                href={companyInfo.portals.journeyExternal}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                data-cursor="button"
              >
                Visit journey.charvexglobal.com
                <ExternalLink size={15} />
              </a>
              <Link href="/projects" className="btn-secondary" data-cursor="button">
                Explore Client Work
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Interactive Timeline Component */}
      <CompanyJourneySection />

      {/* Detailed Chronology & Official Registration */}
      <SectionContainer bg="primary">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <SectionHeading
                eyebrow="Chronological Log"
                title="Verified milestones & links"
                className="mb-6"
              />

              {journeyMilestones.map((m, idx) => (
                <ScrollReveal key={m.title} delay={idx * 0.06}>
                  <div className="card-premium p-6 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="tech-tag-accent">{m.phase}</span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#74716B]">
                        <Calendar size={12} style={{ color: "#C87549" }} />
                        {m.date}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-xl text-[#252421]">{m.title}</h3>
                    <p className="text-sm text-[#74716B] leading-relaxed">{m.description}</p>
                    {m.href && (
                      <div className="pt-2">
                        {m.href.startsWith("http") ? (
                          <a
                            href={m.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-[#C87549] hover:text-[#252421]"
                            data-cursor="link"
                          >
                            {m.linkLabel} <ExternalLink size={12} />
                          </a>
                        ) : (
                          <Link
                            href={m.href}
                            className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-[#C87549] hover:text-[#252421]"
                            data-cursor="link"
                          >
                            {m.linkLabel} <ArrowUpRight size={12} />
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Official Corporate Credentials Card */}
            <div className="lg:col-span-5">
              <ScrollReveal direction="left">
                <div className="bg-[#FAF8F3] border border-[#E3DED5] rounded-2xl p-7 space-y-6">
                  <div>
                    <div className="text-eyebrow mb-2">Official Registry</div>
                    <h3 className="font-heading font-bold text-2xl text-[#252421]">
                      Corporate Filing Summary
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-white border border-[#E3DED5] flex items-start gap-3">
                      <Building2 size={18} style={{ color: "#C87549", marginTop: "2px", flexShrink: 0 }} />
                      <div>
                        <div className="text-xs font-semibold text-[#74716B] uppercase tracking-wider">Legal Name</div>
                        <div className="font-heading font-bold text-base text-[#252421]">{companyInfo.legalName}</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#E3DED5] flex items-start gap-3">
                      <FileCheck2 size={18} style={{ color: "#C87549", marginTop: "2px", flexShrink: 0 }} />
                      <div>
                        <div className="text-xs font-semibold text-[#74716B] uppercase tracking-wider">LLPIN &amp; Registry</div>
                        <div className="font-heading font-bold text-base text-[#252421]">
                          {companyInfo.llpin} · {companyInfo.roc}
                        </div>
                        <div className="text-xs text-[#74716B] mt-1">
                          Established {companyInfo.establishedDate} · Incorporated {companyInfo.incorporatedDate}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#E3DED5] flex items-start gap-3">
                      <MapPin size={18} style={{ color: "#C87549", marginTop: "2px", flexShrink: 0 }} />
                      <div>
                        <div className="text-xs font-semibold text-[#74716B] uppercase tracking-wider">Registered Office</div>
                        <div className="text-sm text-[#252421] leading-relaxed mt-0.5">
                          {companyInfo.headquarters.line1}, {companyInfo.headquarters.line2}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </SectionContainer>

      <CTASection />
    </main>
  )
}
