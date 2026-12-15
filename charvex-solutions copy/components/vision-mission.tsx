"use client"

import { Eye, Target, ShieldCheck } from "lucide-react"
import { SectionContainer, SectionHeading, ScrollReveal } from "./ui-primitives"
import { companyInfo } from "@/lib/company-data"

export function VisionMission() {
  return (
    <SectionContainer bg="secondary" id="vision-mission">
      <div className="container-main">
        <SectionHeading
          eyebrow="Vision, Mission & Values"
          title="Built around long-term digital value"
          className="mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <ScrollReveal>
            <div className="card-premium p-7 sm:p-9 h-full">
              <div className="w-12 h-12 rounded-xl bg-[#F2E5DB] flex items-center justify-center mb-6">
                <Eye size={22} style={{ color: "#C87549" }} />
              </div>
              <div className="text-eyebrow mb-2">Our Vision</div>
              <h3 className="font-heading font-bold text-2xl text-[#252421] mb-3">
                Shaping intelligent digital ecosystems
              </h3>
              <p className="text-sm sm:text-base text-[#74716B] leading-relaxed">
                {companyInfo.vision}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="card-premium p-7 sm:p-9 h-full">
              <div className="w-12 h-12 rounded-xl bg-[#EFEBE3] flex items-center justify-center mb-6">
                <Target size={22} style={{ color: "#252421" }} />
              </div>
              <div className="text-eyebrow mb-2">Our Mission</div>
              <h3 className="font-heading font-bold text-2xl text-[#252421] mb-3">
                Engineering clarity without complexity
              </h3>
              <p className="text-sm sm:text-base text-[#74716B] leading-relaxed">
                {companyInfo.mission}
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {companyInfo.values.map((val, i) => (
            <ScrollReveal key={val.number} delay={i * 0.08}>
              <div className="bg-[#FAF8F3] border border-[#E3DED5] rounded-2xl p-6 h-full flex flex-col justify-between">
                <div>
                  <span className="text-eyebrow">{val.number}</span>
                  <h4 className="font-heading font-bold text-lg text-[#252421] mt-2 mb-2.5">
                    {val.title}
                  </h4>
                  <p className="text-sm text-[#74716B] leading-relaxed">{val.description}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E3DED5] flex items-center gap-2 text-xs font-medium text-[#C87549]">
                  <ShieldCheck size={14} />
                  <span>Core Principle</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionContainer>
  )
}
