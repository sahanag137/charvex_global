import type { Metadata } from "next"
import { CareersHero } from "@/components/careers-hero"
import { CultureSection } from "@/components/culture-section"
import { JobListings } from "@/components/job-listings"
import { CTASection } from "@/components/cta-section"

export const metadata: Metadata = {
  title: "Explore Careers",
  description:
    "Join Charvex Global LLP in Bengaluru — explore opportunities across Data Science, Full-Stack Engineering, UI/UX Design, Automation & DevOps, and structured Internships.",
}

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-charvex-primary">
      <CareersHero />
      <CultureSection />
      <JobListings />
      <CTASection />
    </main>
  )
}
