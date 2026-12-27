import type { Metadata } from "next"
import { createPageMetadata } from "@/lib/seo"
import { HeroStage } from "@/components/hero-stage"
import {
  IdentityBand,
  StatsBand,
  ServicesBand,
  SelectedWorkBand,
  TestimonialsBand,
  FinalCtaBand,
} from "@/components/home-sections"

export const metadata: Metadata = createPageMetadata({
  title: "Charvex Global LLP — Website Development, ERP, AI & IT Consulting in Bengaluru",
  description:
    "Charvex Global LLP builds custom web applications, ERP software, UI/UX & brand systems, AI & data analytics solutions, and automated DevOps infrastructure from Bengaluru, India.",
  path: "/",
  keywords: [
    "Website Development Company in Bangalore",
    "Custom Software Development",
    "ERP Software Development",
    "AI and Machine Learning Solutions",
    "Data Analytics Services",
    "UI/UX Design Services",
    "IT Consulting Services",
  ],
  useAbsoluteTitle: true,
})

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
