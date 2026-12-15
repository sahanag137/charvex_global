import type { Metadata } from "next"
import Link from "next/link"
import { servicesList, servicesPageCopy } from "@/lib/charvex-source"
import { Reveal } from "@/components/motion-primitives"
import { ServicesShowcase } from "@/components/services-showcase"
import { FinalCtaBand } from "@/components/home-sections"

export const metadata: Metadata = {
  title: "Services - Charvex Global LLP",
  description: servicesPageCopy.paragraphs[0],
}

export default function ServicesPage() {
  return (
    <main className="w-full min-h-screen bg-[#F6F5F1]">
      {/* Full-Width Services Hero */}
      <section className="w-full pt-32 sm:pt-36 pb-16 sm:pb-20 bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF]">
        <div className="frame-full">
          <Reveal>
            <div className="eyebrow-mono mb-4">01 / Capabilities Index</div>
            <h1 className="display-hero text-[#111318] max-w-[16ch] mb-6">
              {servicesPageCopy.heading}
            </h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mb-10">
              {servicesPageCopy.paragraphs.map((p) => (
                <p key={p} className="text-base sm:text-lg text-[#525866] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Quick Jump Index */}
          <Reveal delay={0.12}>
            <div className="flex flex-wrap gap-2.5 pt-6 border-t border-[#E4E4DF]">
              {servicesList.map((s) => (
                <Link
                  key={s.id}
                  href={`#${s.id}`}
                  className="px-4 py-2 rounded-full bg-white border border-[#E4E4DF] text-xs sm:text-sm font-display font-semibold text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                >
                  <span className="font-mono-tech text-[#2563EB] mr-2">{s.index}</span>
                  {s.title}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <ServicesShowcase />
      <FinalCtaBand />
    </main>
  )
}
