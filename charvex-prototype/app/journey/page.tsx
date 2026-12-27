import type { Metadata } from "next"
import { Compass } from "lucide-react"
import { buildBreadcrumbSchema, createPageMetadata } from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"
import { Reveal } from "@/components/motion-primitives"
import { JourneyShowcase } from "@/components/journey-showcase"
import { FinalCtaBand } from "@/components/home-sections"

export const metadata: Metadata = createPageMetadata({
  title: "Visionary Journey & Company Milestones",
  description:
    "Trace the milestones of Charvex Global LLP from our May 2025 founding and internship cohorts to educational and enterprise partnerships and LLP incorporation in March 2026.",
  path: "/journey",
  keywords: [
    "Charvex Global LLP History",
    "Charvex Visionary Journey",
    "Bengaluru Technology Company Milestones",
  ],
})

export default function JourneyPage() {
  return (
    <main className="w-full min-h-screen bg-[#F6F5F1]">
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Visionary Journey", path: "/journey" },
        ])}
      />
      <section className="relative w-full overflow-hidden pt-32 sm:pt-36 pb-16 sm:pb-20 bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF]">
        <div aria-hidden="true" className="pointer-events-none absolute right-[-5rem] top-20 h-72 w-72 rounded-full border border-[#2563EB]/10 sm:h-[28rem] sm:w-[28rem]" />
        <div className="frame-full relative">
          <Reveal>
            <div className="eyebrow-mono mb-4 flex items-center gap-2">
              <Compass size={14} />
              The story behind the work
            </div>
            <h1 className="display-hero text-[#111318] max-w-[16ch] mb-5">
              Built through <span className="text-[#2563EB]">milestones.</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#525866] leading-relaxed max-w-2xl">
              From an early vision to a growing technology partner, explore the moments that have shaped Charvex Global.
            </p>
          </Reveal>
        </div>
      </section>

      <JourneyShowcase />
      <FinalCtaBand />
    </main>
  )
}
