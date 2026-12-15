import type { Metadata } from "next"
import { ServicesHero } from "@/components/services-hero"
import { DetailedServices } from "@/components/detailed-services"
import { CTASection } from "@/components/cta-section"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Charvex Global LLP's six service domains: Web Development, ERP Systems, Machine Learning, UI/UX Design & Branding, AI & Data Science, and Automation & DevOps.",
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-charvex-primary">
      <ServicesHero />
      <DetailedServices />
      <CTASection />
    </main>
  )
}
