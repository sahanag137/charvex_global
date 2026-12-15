import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, CheckCircle2, Compass, FileText, Globe2, Handshake, Headphones, Cpu } from "lucide-react"
import { aboutPageContent, brandAssets } from "@/lib/charvex-source"
import { Reveal, SectionIntro } from "@/components/motion-primitives"
import { FinalCtaBand } from "@/components/home-sections"

export const metadata: Metadata = {
  title: "About - Charvex Global LLP",
  description: aboutPageContent.introParagraph,
}

const presenceIcons = [Cpu, Handshake, Headphones]

export default function AboutPage() {
  return (
    <main className="w-full min-h-screen bg-[#F6F5F1]">
      {/* Editorial Full-Width Hero */}
      <section className="w-full pt-32 sm:pt-36 pb-16 sm:pb-24 bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF]">
        <div className="frame-full">
          <Reveal>
            <div className="eyebrow-mono mb-4">
              Company Overview · Est. {brandAssets.establishedDate} · {brandAssets.llpin}
            </div>
            <h1 className="display-hero text-[#111318] max-w-[16ch] mb-6">
              {aboutPageContent.heading}
            </h1>
            <p className="text-lg sm:text-xl text-[#525866] leading-relaxed max-w-3xl mb-10">
              {aboutPageContent.introParagraph}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={brandAssets.documents.companyProfilePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-pill-dark"
              >
                <FileText size={15} />
                <span>View Company Profile</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href={brandAssets.documents.incorporationCertAboutPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-pill-light"
              >
                <FileText size={15} />
                <span>View Incorporation Certificate</span>
                <ArrowUpRight size={14} />
              </a>
              <Link
                href="/journey"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-display font-semibold text-[#2563EB] hover:underline"
              >
                <Compass size={16} />
                <span>See Our Visionary Journey →</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Founding & Incorporation Story Split */}
      <section className="w-full bg-white py-20 sm:py-24 border-b border-[#E4E4DF]">
        <div className="frame-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="eyebrow-mono">01 / Foundation</div>
            <h2 className="display-section text-[#111318]">
              Founded in 2025, structured as an LLP in 2026.
            </h2>
            <p className="text-base sm:text-lg text-[#525866] leading-relaxed">
              {aboutPageContent.foundingParagraph1}
            </p>
            <p className="text-base text-[#525866] leading-relaxed">
              {aboutPageContent.foundingParagraph2}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="p-7 sm:p-9 rounded-2xl bg-[#F6F5F1] border border-[#E4E4DF] space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E4E4DF]">
                <span className="eyebrow-mono">Official Incorporation</span>
                <span className="font-mono-tech text-xs px-3 py-1 rounded-full bg-white border border-[#E4E4DF] text-[#111318]">
                  LLPIN: {brandAssets.llpin}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#111318] leading-relaxed">
                {aboutPageContent.incorporationParagraph1}
              </p>
              <p className="text-sm text-[#525866] leading-relaxed">
                {aboutPageContent.incorporationParagraph2}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={brandAssets.externalPortals.visionaryJourney}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tech text-xs text-[#2563EB] hover:underline inline-flex items-center gap-1"
                >
                  Open journey.charvexglobal.com <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Editorial Split */}
      <section className="w-full bg-[#F6F5F1] py-20 sm:py-24 border-b border-[#E4E4DF]">
        <div className="frame-full">
          <SectionIntro
            eyebrow="02 / Direction"
            title="Vision & Mission"
            description="Guiding long-term digital value, engineering excellence, and industry-ready technology talent."
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal>
              <div className="bg-white border border-[#E4E4DF] rounded-2xl p-8 sm:p-10 h-full space-y-6">
                <div className="eyebrow-mono">{aboutPageContent.vision.heading}</div>
                <p className="text-base text-[#525866] leading-relaxed">
                  {aboutPageContent.vision.statement}
                </p>
                <div className="pt-4 border-t border-[#E4E4DF] space-y-3">
                  {aboutPageContent.vision.points.map((point) => (
                    <div key={point} className="flex items-start gap-3 text-sm font-medium text-[#111318]">
                      <CheckCircle2 size={16} className="text-[#2563EB] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="bg-white border border-[#E4E4DF] rounded-2xl p-8 sm:p-10 h-full space-y-6">
                <div className="eyebrow-mono">{aboutPageContent.mission.heading}</div>
                <p className="text-base text-[#525866] leading-relaxed">
                  {aboutPageContent.mission.statement}
                </p>
                <div className="pt-4 border-t border-[#E4E4DF] space-y-3">
                  {aboutPageContent.mission.points.map((point) => (
                    <div key={point} className="flex items-start gap-3 text-sm font-medium text-[#111318]">
                      <CheckCircle2 size={16} className="text-[#2563EB] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Global Presence, Local Expertise (Dark Architectural Band) */}
      <section className="w-full bg-[#0D1017] text-white py-20 sm:py-24 grid-blueprint-dark">
        <div className="frame-full">
          <SectionIntro
            eyebrow="03 / Global Presence"
            title={aboutPageContent.globalPresence.heading}
            description={aboutPageContent.globalPresence.subtitle}
            dark
            rightSlot={
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-sky-300">
                <Globe2 size={15} />
                <span>{brandAssets.locationShort}</span>
              </div>
            }
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aboutPageContent.globalPresence.pillars.map((item, i) => {
              const Icon = presenceIcons[i] ?? Cpu
              return (
                <Reveal key={item.title} delay={i * 0.08}>
                  <div className="p-8 rounded-2xl border border-white/15 bg-white/[0.04] h-full space-y-5">
                    <div className="w-12 h-12 rounded-xl bg-sky-400/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-2xl text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </main>
  )
}
