"use client"

import Link from "next/link"
import { ArrowUpRight, Globe2, MapPin, Building2 } from "lucide-react"
import { SectionContainer, SectionHeading, ScrollReveal } from "./ui-primitives"
import { companyInfo } from "@/lib/company-data"

export function GlobeSection() {
  return (
    <SectionContainer bg="secondary" id="presence">
      <div className="container-main">
        <div
          className="grid grid-cols-1 lg:grid-cols-12 items-center"
          style={{ gap: "clamp(2.5rem, 5.5vw, 5rem)" }}
        >
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Global Perspective · Indian Roots"
              title="Headquartered in Bengaluru, built to international standards"
              subtitle="From our registered office in Mathikere, Yeshwanthpur, Bengaluru, we deliver scalable web applications, ERP systems, and AI-enabled solutions for educational institutions and corporate organizations."
            />

            <ScrollReveal delay={0.15}>
              <div className="bg-white border border-[#E3DED5] rounded-2xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={18} style={{ color: "#C87549", marginTop: "3px", flexShrink: 0 }} />
                  <div>
                    <div className="text-eyebrow mb-1">Registered Office</div>
                    <p className="text-sm text-[#252421] leading-relaxed">
                      {companyInfo.headquarters.line1}
                      <br />
                      {companyInfo.headquarters.line2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-[#EDE8E0]">
                  <Building2 size={18} style={{ color: "#C87549", marginTop: "3px", flexShrink: 0 }} />
                  <div>
                    <div className="text-eyebrow mb-1">Corporate Registration</div>
                    <p className="text-sm text-[#252421]">
                      {companyInfo.legalName} · LLPIN: {companyInfo.llpin} · {companyInfo.roc}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <div className="flex flex-wrap gap-3">
              <Link href="/journey" className="btn-secondary" data-cursor="button">
                View Company Journey
                <ArrowUpRight size={15} />
              </Link>
              <Link href="/contact" className="btn-primary" data-cursor="button">
                Connect With Us
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ScrollReveal direction="left">
              <div
                className="relative overflow-hidden rounded-2xl border border-[#E3DED5] bg-[#FAF8F3] p-8"
                style={{ minHeight: "360px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
              >
                {/* Stylised Meridians & Coordinates Visual */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 260"
                  fill="none"
                  className="w-full h-auto"
                >
                  <circle cx="210" cy="130" r="106" stroke="#E3DED5" strokeWidth="1.2" />
                  <ellipse cx="210" cy="130" rx="58" ry="106" stroke="#E3DED5" strokeWidth="1" />
                  <ellipse cx="210" cy="130" rx="106" ry="42" stroke="#E3DED5" strokeWidth="1" />
                  <line x1="80" y1="130" x2="340" y2="130" stroke="#E3DED5" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="210" y1="12" x2="210" y2="248" stroke="#E3DED5" strokeWidth="1" strokeDasharray="4 4" />
                  {/* Bengaluru Node */}
                  <circle cx="248" cy="144" r="18" fill="#C87549" fillOpacity="0.16" />
                  <circle cx="248" cy="144" r="6" fill="#C87549" />
                  <circle cx="155" cy="96" r="4" fill="#252421" fillOpacity="0.45" />
                  <circle cx="290" cy="98" r="4" fill="#252421" fillOpacity="0.45" />
                  <path d="M248 144Q210 100 155 96" stroke="#C87549" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 3" />
                  <path d="M248 144Q272 115 290 98" stroke="#C87549" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 3" />
                </svg>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E3DED5]">
                  <div className="flex items-center gap-2.5">
                    <Globe2 size={16} style={{ color: "#C87549" }} />
                    <div>
                      <div className="text-xs font-semibold text-[#252421]">Remote-Ready Delivery</div>
                      <div className="text-[11px] text-[#74716B]">Serving clients pan-India &amp; globally</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin size={16} style={{ color: "#C87549" }} />
                    <div>
                      <div className="text-xs font-semibold text-[#252421]">Bengaluru Studio</div>
                      <div className="text-[11px] text-[#74716B]">13.03° N · 77.55° E</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}

export default GlobeSection
