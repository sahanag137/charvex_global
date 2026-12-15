import { HeroSection } from "@/components/hero-section"
import {
  BrandIntroduction,
  AfravexSpotlight,
  WhyCharvex,
  LeadershipSection,
} from "@/components/brand-sections"
import { ServicesOverview } from "@/components/services-overview"
import { ProjectsCarousel } from "@/components/projects-carousel"
import { CompanyJourneySection } from "@/components/journey-timeline"
import { TestimonialsSection } from "@/components/testimonials-carousel"
import { CTASection } from "@/components/cta-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-charvex-primary">
      <HeroSection />
      <BrandIntroduction />
      <ServicesOverview />
      <ProjectsCarousel />
      <AfravexSpotlight />
      <WhyCharvex />
      <CompanyJourneySection />
      <LeadershipSection />
      <TestimonialsSection />
      <CTASection />
    </main>
  )
}
