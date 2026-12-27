import type { Metadata } from "next"
import { buildBreadcrumbSchema, createPageMetadata } from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"
import { Reveal } from "@/components/motion-primitives"
import { ProjectsPortfolio } from "@/components/projects-portfolio"
import { FinalCtaBand } from "@/components/home-sections"

export const metadata: Metadata = createPageMetadata({
  title: "Client Projects & Digital Platforms Portfolio",
  description:
    "Explore Charvex Global LLP's delivered client websites, ERP portals, institutional platforms, and internal Charvex digital products across education, business, and manufacturing.",
  path: "/projects",
  keywords: [
    "Charvex Global Projects",
    "Website Development Company in Bangalore Portfolio",
    "School Management ERP Case Studies",
    "Custom Software Development Portfolio",
  ],
})

export default function ProjectsPage() {
  return (
    <main className="w-full min-h-screen bg-[#F6F5F1] grid-blueprint">
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />

      {/* Full-Width Portfolio Hero */}
      <section className="w-full pt-32 sm:pt-36 pb-16 sm:pb-20 bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF]">
        <div className="frame-full">
          <Reveal>
            <div className="eyebrow-mono mb-4">01 / Selected Work &amp; Ecosystem</div>
            <h1 className="display-hero text-[#111318] max-w-[16ch] mb-6">
              Our Clients &amp; Flagship Platforms.
            </h1>
            <p className="text-lg sm:text-xl text-[#525866] leading-relaxed max-w-3xl">
              Production websites, institutional management portals, and digital experiences designed and engineered by Charvex Global LLP across education, corporate enterprise, staffing, and timber manufacturing.
            </p>
          </Reveal>
        </div>
      </section>

      <ProjectsPortfolio />
      <FinalCtaBand tone="page" showGrid />
    </main>
  )
}
