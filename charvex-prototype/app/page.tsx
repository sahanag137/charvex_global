import { HeroStage } from "@/components/hero-stage"
import {
  IdentityBand,
  StatsBand,
  ServicesBand,
  SelectedWorkBand,
  TestimonialsBand,
  FinalCtaBand,
} from "@/components/home-sections"

export default function HomePage() {
  return (
    <main className="w-full min-h-screen bg-[#F6F5F1]">
      <HeroStage />
      <IdentityBand />
      <StatsBand />
      <ServicesBand />
      <SelectedWorkBand />
      <TestimonialsBand />
      <FinalCtaBand />
    </main>
  )
}
