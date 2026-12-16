import type { Metadata } from "next"
import { Reveal } from "@/components/motion-primitives"
import { ProjectsPortfolio } from "@/components/projects-portfolio"
import { FinalCtaBand } from "@/components/home-sections"

export const metadata: Metadata = {
  title: "Client Projects & Platforms | Charvex Global LLP",
  description:
    "Explore Charvex Global LLP's client projects and internal platforms across education, corporate, business and manufacturing.",
}

export default function ProjectsPage() {
  return (
    <main className="w-full min-h-screen bg-[#F6F5F1]">
      <section className="w-full border-b border-[#E4E4DF] bg-[#F6F5F1] pb-16 pt-32 grid-blueprint sm:pb-20 sm:pt-36">
        <div className="frame-full">
          <Reveal>
            <div className="eyebrow-mono mb-4">Selected client deployments &amp; platforms</div>
            <h1 className="display-hero mb-6 max-w-[16ch] text-[#111318]">
              Work built to <span className="text-[#2563EB]">make a difference.</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-[#525866] sm:text-xl">
              Explore client websites and digital platforms delivered across education, corporate, business and manufacturing.
            </p>
          </Reveal>
        </div>
      </section>

      <ProjectsPortfolio />
      <FinalCtaBand />
    </main>
  )
}
