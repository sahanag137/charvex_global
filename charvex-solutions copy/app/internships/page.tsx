import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Award, BookOpenCheck, CheckCircle2, ExternalLink, Laptop } from "lucide-react"
import { AnimatedHeading, ScrollReveal, SectionContainer, SectionHeading } from "@/components/ui-primitives"
import { CTASection } from "@/components/cta-section"
import { companyInfo, internshipProgram } from "@/lib/company-data"

export const metadata: Metadata = {
  title: "Internships & Courses",
  description:
    "Charvex Global's structured virtual internships and technical courses spanning 19+ domains with weekly mentorship, project tasks, aptitude assessments, and certification.",
}

export default function InternshipsPage() {
  return (
    <main className="min-h-screen bg-charvex-primary">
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
            <div className="text-eyebrow mb-4">Internships &amp; Training Ecosystem</div>
          </ScrollReveal>

          <div className="mb-6" style={{ maxWidth: "24ch" }}>
            <AnimatedHeading as="h1" className="text-display">
              {internshipProgram.title}
            </AnimatedHeading>
          </div>

          <ScrollReveal delay={0.15}>
            <p className="text-body-lg font-editorial mb-8" style={{ maxWidth: "56ch" }}>
              {internshipProgram.description}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-wrap gap-3">
              <a
                href={internshipProgram.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                data-cursor="button"
              >
                Launch courses.charvexglobal.com
                <ExternalLink size={15} />
              </a>
              <Link href="/careers" className="btn-secondary" data-cursor="button">
                View Full-Time Careers
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <SectionContainer bg="secondary">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                eyebrow="Program Structure"
                title="Built for industry readiness"
                subtitle={internshipProgram.subtitle}
              />

              <div className="space-y-3">
                {[
                  {
                    icon: Laptop,
                    title: "Practical Project Execution",
                    text: "Hands-on task milestones designed around real development and analytical scenarios.",
                  },
                  {
                    icon: BookOpenCheck,
                    title: "Weekly Mentorship & Assessments",
                    text: "Guided weekly check-ins paired with structured aptitude and technical evaluations.",
                  },
                  {
                    icon: Award,
                    title: "Verified Certification",
                    text: "Completion certification issued upon fulfilling project and assessment milestones.",
                  },
                ].map(({ icon: Icon, title, text }) => (
                  <div key={title} className="card-premium p-5 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F2E5DB] flex items-center justify-center flex-shrink-0">
                      <Icon size={18} style={{ color: "#C87549" }} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-base text-[#252421] mb-1">{title}</h3>
                      <p className="text-sm text-[#74716B] leading-relaxed">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal direction="left">
                <div className="bg-white border border-[#E3DED5] rounded-3xl p-7 sm:p-9 space-y-6">
                  <div>
                    <div className="text-eyebrow mb-2">19+ Specialized Tracks</div>
                    <h3 className="font-heading font-bold text-2xl text-[#252421]">
                      Featured learning &amp; internship domains
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {internshipProgram.domains.map((domain) => (
                      <div
                        key={domain}
                        className="p-3.5 rounded-xl bg-[#FAF8F3] border border-[#E3DED5] flex items-center gap-2 text-sm font-medium text-[#252421]"
                      >
                        <CheckCircle2 size={14} style={{ color: "#C87549", flexShrink: 0 }} />
                        <span>{domain}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-5 border-t border-[#EDE8E0] flex flex-wrap items-center justify-between gap-4">
                    <div className="text-sm text-[#74716B]">
                      Questions? Reach HR at{" "}
                      <a
                        href={`mailto:${companyInfo.contact.hrEmail}`}
                        className="font-semibold text-[#252421] hover:text-[#C87549]"
                      >
                        {companyInfo.contact.hrEmail}
                      </a>
                    </div>
                    <a
                      href={internshipProgram.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-orange"
                      data-cursor="button"
                    >
                      Go to Internships Portal
                      <ExternalLink size={15} />
                    </a>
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
