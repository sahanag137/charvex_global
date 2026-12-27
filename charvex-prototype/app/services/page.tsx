import type { Metadata } from "next"
import Link from "next/link"
import { servicesList, servicesPageCopy } from "@/lib/charvex-source"
import { buildBreadcrumbSchema, createPageMetadata } from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"
import { Reveal } from "@/components/motion-primitives"
import { ServicesShowcase } from "@/components/services-showcase"
import { FinalCtaBand } from "@/components/home-sections"

export const metadata: Metadata = createPageMetadata({
  title: "Software, Web Development, ERP, UI/UX & AI Services in Bengaluru",
  description:
    "Explore end-to-end IT services from Charvex Global LLP: custom web development, ERP software, UI/UX design & branding, machine learning, data analytics, and DevOps automation.",
  path: "/services",
  keywords: [
    "Website Development Company in Bangalore",
    "Custom Software Development",
    "ERP Software Development",
    "AI and Machine Learning Solutions",
    "Data Analytics Services",
    "UI/UX Design Services",
    "Logo Designing and Branding",
    "IT Consulting Services",
  ],
})

export default function ServicesPage() {
  return (
    <main className="w-full min-h-screen bg-[#F6F5F1]">
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      {/* Full-Width Services Hero */}
      <section className="w-full pt-32 sm:pt-36 pb-16 sm:pb-20 bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF]">
        <div className="frame-full">
          <Reveal>
            <div className="eyebrow-mono mb-4">01 / Capabilities Index</div>
            <h1 className="display-hero text-[#111318] max-w-[16ch] mb-6">
              {servicesPageCopy.heading}
            </h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mb-10">
              {servicesPageCopy.paragraphs.map((p) => (
                <p key={p} className="text-base sm:text-lg text-[#525866] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Quick Jump & Dedicated Service Pages Index */}
          <Reveal delay={0.12}>
            <div className="flex flex-wrap gap-2.5 pt-6 border-t border-[#E4E4DF]">
              {servicesList.map((s) => (
                <Link
                  key={s.id}
                  href={`/services/${s.id}`}
                  className="px-4 py-2 rounded-full bg-white border border-[#E4E4DF] text-xs sm:text-sm font-display font-semibold text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                >
                  <span className="font-mono-tech text-[#2563EB] mr-2">{s.index}</span>
                  {s.title}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <ServicesShowcase />
      <FinalCtaBand />
    </main>
  )
}
