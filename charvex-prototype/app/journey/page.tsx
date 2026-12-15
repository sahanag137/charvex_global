import type { Metadata } from "next"
import { ExternalLink } from "lucide-react"
import { brandAssets } from "@/lib/charvex-source"
import { Reveal } from "@/components/motion-primitives"
import { JourneyShowcase } from "@/components/journey-showcase"
import { FinalCtaBand } from "@/components/home-sections"

export const metadata: Metadata = {
  title: "Journey - Charvex Global Timeline",
  description:
    "A timeline of growth and milestones for Charvex Global LLP from founding in May 2025 to incorporation.",
}

export default function JourneyPage() {
  return (
    <main className="w-full min-h-screen bg-[#F6F5F1]">
      <section className="w-full pt-32 sm:pt-36 pb-16 sm:pb-20 bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF]">
        <div className="frame-full flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <div className="eyebrow-mono mb-4">Our Visionary Journey</div>
            <h1 className="display-hero text-[#111318] max-w-[16ch] mb-5">
              Our <span className="text-[#2563EB]">Journey</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#525866] leading-relaxed max-w-xl">
              A timeline of growth and milestones.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <a
              href={brandAssets.externalPortals.visionaryJourney}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-pill-dark"
            >
              <span>Open Live Journey Portal</span>
              <ExternalLink size={15} />
            </a>
          </Reveal>
        </div>
      </section>

      <JourneyShowcase />
      <FinalCtaBand />
    </main>
  )
}
