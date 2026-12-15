import type { Metadata } from "next"
import { AboutHero } from "@/components/about-hero"
import { VisionMission } from "@/components/vision-mission"
import { TeamSection } from "@/components/team-section"
import { GlobeSection } from "@/components/globe-section"
import { CTASection } from "@/components/cta-section"

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Charvex Global LLP — our leadership, vision, mission, corporate foundation in Bengaluru, and technology consulting capabilities.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-charvex-primary">
      <AboutHero />
      <VisionMission />
      <TeamSection />
      <GlobeSection />
      <CTASection />
    </main>
  )
}
