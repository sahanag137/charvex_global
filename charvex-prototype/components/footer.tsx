"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Mail, Phone, MapPin, X } from "lucide-react"
import { brandAssets, legalPolicies, servicesList } from "@/lib/charvex-source"

type LegalKey = keyof typeof legalPolicies

export function Footer() {
  const [activeLegal, setActiveLegal] = useState<LegalKey | null>(null)

  useEffect(() => {
    if (!activeLegal) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveLegal(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [activeLegal])

  return (
    <>
      <footer className="bg-[#111216] text-white relative overflow-hidden border-t border-white/10">
        <div className="frame-full pt-16 sm:pt-20 pb-10 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
            {/* Brand + CTA */}
            <div className="lg:col-span-4 space-y-5">
              <Link href="/" className="inline-flex items-center gap-3">
                <img
                  src={brandAssets.logoPath}
                  alt="Charvex Logo"
                  width={40}
                  height={42}
                  className="h-10 w-auto object-contain"
                />
                <div>
                  <div className="font-display font-bold text-lg text-white leading-none">
                    Charvex Global
                  </div>
                  <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-sky-400 mt-1">
                    LLP · {brandAssets.llpin}
                  </div>
                </div>
              </Link>

              <p className="text-sm text-white/65 leading-relaxed max-w-sm">
                Empowering digital transformation through AI, ERP, and cloud-driven innovation.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#111318] text-xs sm:text-sm font-display font-semibold hover:bg-[#2563EB] hover:text-white transition-colors"
                >
                  Start Your Journey
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              {/* Exact Socials Preserved */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <a
                  href={brandAssets.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full border border-white/15 text-xs font-mono-tech text-white/75 hover:border-sky-400 hover:text-white transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={brandAssets.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full border border-white/15 text-xs font-mono-tech text-white/75 hover:border-sky-400 hover:text-white transition-colors"
                >
                  Instagram ↗
                </a>
                <a
                  href={brandAssets.socials.whatsappCompany}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full border border-white/15 text-xs font-mono-tech text-white/75 hover:border-sky-400 hover:text-white transition-colors"
                >
                  WhatsApp ↗
                </a>
              </div>
            </div>

            {/* Product */}
            <div className="lg:col-span-2">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-sky-400 mb-4">
                Product
              </div>
              <ul className="space-y-2.5 text-sm text-white/70">
                <li>
                  <Link href="/services" className="hover:text-white transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-white transition-colors">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/careers#internships" className="hover:text-white transition-colors">
                    Internships
                  </Link>
                </li>
                <li>
                  <Link href="/journey" className="hover:text-white transition-colors">
                    Visionary Journey
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-2">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-sky-400 mb-4">
                Services
              </div>
              <ul className="space-y-2.5 text-sm text-white/70">
                {servicesList.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services#${service.id}`}
                      className="hover:text-white transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal + Platforms */}
            <div className="lg:col-span-2">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-sky-400 mb-4">
                Legal
              </div>
              <ul className="space-y-2.5 text-sm text-white/70 mb-6">
                {(Object.keys(legalPolicies) as LegalKey[]).map((key) => (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => setActiveLegal(key)}
                      className="hover:text-white transition-colors text-left"
                    >
                      {legalPolicies[key].title}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-sky-400 mb-3">
                Platforms
              </div>
              <ul className="space-y-2 text-xs text-white/65">
                <li>
                  <a
                    href={brandAssets.externalPortals.helpdesk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Charvex Helpdesk ↗
                  </a>
                </li>
                <li>
                  <a
                    href={brandAssets.externalPortals.internshipsAndCourses}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Internships &amp; Courses ↗
                  </a>
                </li>
                <li>
                  <a
                    href={brandAssets.externalPortals.visionaryJourney}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Visionary Journey ↗
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-2">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-sky-400 mb-4">
                Contact
              </div>
              <div className="space-y-3 text-sm text-white/75">
                <a
                  href={`mailto:${brandAssets.emails.info}`}
                  className="flex items-start gap-2 hover:text-white transition-colors break-all"
                >
                  <Mail size={14} className="text-sky-400 mt-1 shrink-0" />
                  <span>{brandAssets.emails.info}</span>
                </a>
                <a
                  href={`mailto:${brandAssets.emails.support}`}
                  className="flex items-start gap-2 hover:text-white transition-colors break-all"
                >
                  <Mail size={14} className="text-sky-400 mt-1 shrink-0" />
                  <span>{brandAssets.emails.support}</span>
                </a>
                <a
                  href={`tel:${brandAssets.phones.companyRaw}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone size={14} className="text-sky-400 shrink-0" />
                  <span>{brandAssets.phones.companyDisplay}</span>
                </a>
                <a
                  href={brandAssets.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 hover:text-white transition-colors"
                >
                  <MapPin size={14} className="text-sky-400 mt-1 shrink-0" />
                  <span>{brandAssets.locationShort}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-7 flex flex-wrap items-center justify-between gap-4 text-xs text-white/55">
            <span>© 2026 Charvex Global LLP. All rights reserved.</span>
            <span>Built with excellence by Charvex Global Team</span>
          </div>
        </div>

        {/* MSH-inspired Oversized Edge-Cropped Architectural Wordmark */}
        <div
          aria-hidden="true"
          className="w-full overflow-hidden select-none pointer-events-none pt-2"
        >
          <div
            className="font-display font-bold uppercase tracking-[-0.05em] text-center whitespace-nowrap leading-[0.78]"
            style={{
              fontSize: "clamp(3.75rem, 13.5vw, 13rem)",
              color: "rgba(255, 255, 255, 0.04)",
              marginBottom: "-0.14em",
            }}
          >
            CHARVEX GLOBAL
          </div>
        </div>
      </footer>

      {/* Accessible Legal Modal */}
      <AnimatePresence>
        {activeLegal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLegal(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-white border border-[#E4E4DF] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E4E4DF] pb-4">
                <div>
                  <div className="eyebrow-mono mb-1">Charvex Global LLP</div>
                  <h3 className="font-display font-bold text-2xl text-[#111318]">
                    {legalPolicies[activeLegal].title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLegal(null)}
                  aria-label="Close legal dialog"
                  className="w-9 h-9 rounded-full border border-[#E4E4DF] flex items-center justify-center text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-3 text-sm text-[#525866] leading-relaxed">
                {legalPolicies[activeLegal].body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E4E4DF] flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveLegal(null)}
                  className="cta-pill-dark"
                  style={{ padding: "0.65rem 1.4rem", fontSize: "0.85rem" }}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
