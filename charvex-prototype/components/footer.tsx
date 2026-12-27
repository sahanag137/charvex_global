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

              {/* Official Social Media Platform Icons */}
              <div className="flex items-center gap-2.5 pt-2" aria-label="Charvex Global social media links">
                <a
                  href={brandAssets.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Charvex Global on LinkedIn"
                  title="LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111216]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>

                <a
                  href={brandAssets.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Charvex Global on Instagram"
                  title="Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-[#E4405F] hover:bg-[#E4405F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111216]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                  </svg>
                </a>

                <a
                  href={brandAssets.socials.whatsappCompany}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Charvex Global on WhatsApp"
                  title="WhatsApp"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111216]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.45 0 .09 5.36.09 11.95c0 2.11.55 4.17 1.6 5.99L0 24l6.23-1.63a11.91 11.91 0 0 0 5.81 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.48-8.42zM12.05 21.83h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.6-.23-.37a9.87 9.87 0 0 1-1.52-5.29c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.93 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                  </svg>
                </a>

                <a
                  href={brandAssets.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Subscribe to Charvex Global on YouTube"
                  title="YouTube"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-[#FF0000] hover:bg-[#FF0000] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111216]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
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
                  <Link href="/services" className="link-underline hover:text-white transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="link-underline hover:text-white transition-colors">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="link-underline hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="link-underline hover:text-white transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/careers#internships" className="link-underline hover:text-white transition-colors">
                    Internships
                  </Link>
                </li>
                <li>
                  <Link href="/journey" className="link-underline hover:text-white transition-colors">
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
                      className="link-underline hover:text-white transition-colors"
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
                    className="link-underline hover:text-white transition-colors"
                  >
                    Charvex Helpdesk ↗
                  </a>
                </li>
                <li>
                  <a
                    href={brandAssets.externalPortals.internshipsAndCourses}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline hover:text-white transition-colors"
                  >
                    Internships &amp; Courses ↗
                  </a>
                </li>
                <li>
                  <Link href="/journey" className="link-underline hover:text-white transition-colors">
                    Visionary Journey
                  </Link>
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
