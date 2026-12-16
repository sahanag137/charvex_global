import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Compass, FileText, Globe2, Handshake, Headphones, Cpu } from "lucide-react"
import { aboutPageContent, brandAssets, homepageContent } from "@/lib/charvex-source"
import { Reveal, SectionIntro } from "@/components/motion-primitives"
import { FinalCtaBand } from "@/components/home-sections"
import { ScrollRevealText } from "@/components/scroll-reveal-text"
import { DrawPath, Item, Stagger } from "@/components/about-motion"
import { AboutShowcase } from "@/components/about-showcase"
import { VisionMission } from "@/components/vision-mission"
export const metadata: Metadata = {
  title: "About Charvex",
  description: aboutPageContent.introParagraph,
}

const presenceIcons = [Cpu, Handshake, Headphones]

// The showcase heading reuses Charvex's own headline copy, split over two lines.
const [showcaseLead, ...showcaseRest] = homepageContent.heroHeadline.split(" with ")
const showcaseEmphasis = `with ${showcaseRest.join(" with ")}`

export default function AboutPage() {
  return (
    <main className="w-full min-h-screen bg-[#F6F5F1]">
      {/* Editorial Full-Width Hero */}
      <section className="w-full pt-32 sm:pt-36 pb-14 sm:pb-20 min-h-[62svh] flex items-end bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF]">
        <div className="frame-full">
          <Reveal>
<h1 className="display-hero text-[#111318] max-w-none mb-16">
  About Charvex
</h1>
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

      {/* Company introduction: scroll-linked paragraph + geometric visual + statistics */}
      <section className="w-full bg-white pt-20 sm:pt-28 pb-16 sm:pb-24" aria-labelledby="about-intro-label">
        <div className="frame-full">
          <div className="flex flex-col items-center">
            <Stagger className="flex w-full flex-col items-center">
              <Item>
                <span
                  id="about-intro-label"
                  className="inline-flex items-center rounded-full border border-[#E4E4DF] bg-[#F6F5F1] px-3.5 py-1.5 font-mono-tech text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#111318]"
                >
                  About Us
                </span>
              </Item>
              <Item className="w-full">
                <ScrollRevealText
                  text={aboutPageContent.introParagraph}
                  className="mx-auto mt-8 sm:mt-10 max-w-[62rem] text-center font-display font-medium tracking-[-0.02em] leading-[1.32] text-[clamp(1.35rem,2.5vw,2.25rem)]"
                />
              </Item>
            </Stagger>
          </div>
        </div>

        <div className="mt-16 sm:mt-24">
          <AboutShowcase
            headingLead={showcaseLead}
            headingEmphasis={showcaseEmphasis}
            stats={homepageContent.stats}
          />
        </div>
      </section>

      {/* Founding & Incorporation Story Split */}
      <section className="w-full bg-white py-20 sm:py-24 border-y border-[#E4E4DF]">
        <div className="frame-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Stagger className="lg:col-span-6 space-y-6">
            <Item className="eyebrow-mono">01 / Foundation</Item>
            <Item>
              <h2 className="display-section text-[#111318]">
                Founded in 2025, structured as an LLP in 2026.
              </h2>
            </Item>
            <Item>
              <p className="text-base sm:text-lg text-[#525866] leading-relaxed">
                {aboutPageContent.foundingParagraph1}
              </p>
            </Item>
            <Item>
              <p className="text-base text-[#525866] leading-relaxed">
                {aboutPageContent.foundingParagraph2}
              </p>
            </Item>
          </Stagger>

          <Stagger className="lg:col-span-6 space-y-6" delay={0.15}>
            <Item>
            <div className="p-7 sm:p-9 rounded-2xl bg-[#F6F5F1] border border-[#E4E4DF] space-y-5 transition-[translate,box-shadow,border-color] duration-300 ease-out motion-safe:hover:-translate-y-[3px] hover:shadow-[0_14px_34px_-18px_rgba(17,19,24,0.22)]">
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
                <Link
                  href="/journey"
                  className="font-mono-tech text-xs text-[#2563EB] hover:underline inline-flex items-center gap-1"
                >
                  Explore Our Visionary Journey{" "}
                  <Item kind="icon">
                    <ArrowUpRight size={13} />
                  </Item>
                </Link>
              </div>
            </div>
            </Item>
          </Stagger>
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

          <VisionMission vision={aboutPageContent.vision} mission={aboutPageContent.mission} />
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
            replay
            rightSlot={
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-sky-300">
                <span className="relative inline-flex">
                  <span aria-hidden="true" className="cx-ambient absolute inset-0 rounded-full bg-sky-300/40 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]" />
                  <Globe2 size={15} className="relative" />
                </span>
                <span>{brandAssets.locationShort}</span>
              </div>
            }
            className="mb-14"
          />

          {/* Decorative line linking the three pillars. */}
          <Stagger className="mb-6 hidden md:block">
            <svg viewBox="0 0 1000 12" preserveAspectRatio="none" aria-hidden="true" className="h-3 w-full text-sky-400/40">
              <DrawPath d="M166 12 V6 H834 V12" />
              <DrawPath d="M500 6 V12" />
            </svg>
          </Stagger>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aboutPageContent.globalPresence.pillars.map((item, i) => {
              const Icon = presenceIcons[i] ?? Cpu
              return (
                <Stagger key={item.title} delay={i * 0.1}>
                  <Item className="h-full">
                  <div className="p-8 rounded-2xl border border-white/15 bg-white/[0.04] h-full space-y-5 transition-[translate,box-shadow,border-color] duration-300 ease-out motion-safe:hover:-translate-y-[3px] hover:border-sky-400/30">
                    <Item kind="icon" className="w-12 h-12 rounded-xl bg-sky-400/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
                      <Icon size={22} />
                    </Item>
                    <div>
                      <h3 className="font-display font-bold text-2xl text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  </Item>
                </Stagger>
              )
            })}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </main>
  )
}