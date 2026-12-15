import type { Metadata } from "next"
import { ProjectsHero } from "@/components/projects-hero"
import { ProjectsPageClient } from "@/components/projects-page-client"
import { CTASection } from "@/components/cta-section"

export const metadata: Metadata = {
  title: "Clients & Portfolio",
  description:
    "Explore Charvex Global LLP's portfolio including Afravex, HSLN, Blue Moon School, Banashree Tutorials, Parishrama Patashala, Vikas Centre for Learning, Dolphin Tutorials, SRI RJ Enterprises, Prime Workforce Solutions, and Acharya Timbers.",
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-charvex-primary">
      <ProjectsHero />
      <ProjectsPageClient />
      <CTASection />
    </main>
  )
}
