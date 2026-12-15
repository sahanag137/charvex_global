import type { Metadata } from "next"
import { careersContent } from "@/lib/charvex-source"
import { Reveal } from "@/components/motion-primitives"
import { CareersShowcase } from "@/components/careers-showcase"
import { FinalCtaBand } from "@/components/home-sections"

export const metadata: Metadata = {
  title: "Explore Careers - Charvex Global LLP",
  description: careersContent.subtitle,
}

export default function CareersPage() {
  return (
    <main className="w-full min-h-screen bg-[#F6F5F1]">
      <section className="w-full pt-32 sm:pt-36 pb-16 sm:pb-20 bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF]">
        <div className="frame-full">
          <Reveal>
            <div className="eyebrow-mono mb-4">Careers &amp; Talent Ecosystem</div>
            <h1 className="display-hero text-[#111318] max-w-[16ch] mb-6">
              {careersContent.heading}
            </h1>
            <p className="text-lg sm:text-xl text-[#525866] leading-relaxed max-w-2xl">
              {careersContent.subtitle}
            </p>
          </Reveal>
        </div>
      </section>

      <CareersShowcase />
      <FinalCtaBand />
    </main>
  )
}
