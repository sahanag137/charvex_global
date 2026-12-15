import type { Metadata } from "next"
import { Reveal } from "@/components/motion-primitives"
import { ProjectsPortfolio } from "@/components/projects-portfolio"
import { FinalCtaBand } from "@/components/home-sections"

export const metadata: Metadata = {
  title: "Clients & Portfolio | Charvex Global LLP",
  description:
    "Our Top 10 Projects showcase demonstrating Charvex Global LLP's work across school management, education, corporate, business, and manufacturing websites plus internal platforms.",
}

export default function ProjectsPage() {
  return (
    <main className="w-full min-h-screen bg-[#F6F5F1]">
      <section className="w-full pt-32 sm:pt-36 pb-16 sm:pb-20 bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF]">
        <div className="frame-full">
          <Reveal>
            <div className="eyebrow-mono mb-4">Selected Client Deployments &amp; Platforms</div>
            <h1 className="display-hero text-[#111318] max-w-[16ch] mb-6">
              Our Top 10 Projects
            </h1>
            <p className="text-lg sm:text-xl text-[#525866] leading-relaxed max-w-2xl">
              Showcase of successful projects that demonstrate our expertise and commitment to excellence.
            </p>
          </Reveal>
        </div>
      </section>

      <ProjectsPortfolio />
      <FinalCtaBand />
    </main>
  )
}
