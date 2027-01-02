"use client"

import { useEffect, useState, type MouseEvent } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import {
  Building2,
  CalendarDays,
  ExternalLink,
  Eye,
  FileText,
  MapPin,
  ShieldCheck,
  X,
} from "lucide-react"
import { brandAssets } from "@/lib/charvex-source"

const EASE = [0.22, 1, 0.36, 1] as const

export function JourneyCertificateShowcase() {
  const reduceMotion = !!useReducedMotion()
  const [inspectOpen, setInspectOpen] = useState(false)
  const [tilt, setTilt] = useState({ rx: -2, ry: 4 })
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    if (!inspectOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspectOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [inspectOpen])

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rx: Number((-py * 10).toFixed(2)),
      ry: Number((px * 12).toFixed(2)),
    })
  }

  const resetTilt = () => {
    setHovered(false)
    setTilt({ rx: -2, ry: 4 })
  }

  return (
    <section
      id="incorporation-certificate"
      className="w-full scroll-mt-24 bg-[#F6F5F1] py-20 sm:py-24 lg:py-28 border-b border-[#E4E4DF] grid-blueprint"
      aria-label="Official Incorporation Certificate"
    >
      <div className="frame-full">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: EASE }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0F1F3D] text-white p-7 sm:p-11 lg:p-14 shadow-[0_32px_80px_-24px_rgba(15,31,61,0.45)]"
        >
          {/* Subtle architectural lighting & orbital geometry */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#2563EB]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 bottom-[-5rem] h-64 w-64 rounded-full bg-[#38BDF8]/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-4rem] top-1/2 hidden h-[28rem] w-[28rem] -translate-y-1/2 rounded-full border border-white/8 lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[1rem] top-1/2 hidden h-[18rem] w-[18rem] -translate-y-1/2 rounded-full border border-[#60A5FA]/15 lg:block"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Verified incorporation details & actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#60A5FA]/30 bg-white/8 px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#93C5FD]">
                <ShieldCheck size={14} />
                <span>Official Company Record</span>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem] leading-[1.08]">
                  Certificate of Incorporation.
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                  Charvex Global LLP was officially incorporated under the Ministry of Corporate Affairs, Government of India, transforming a growing venture into a legally recognized Limited Liability Partnership registered in Bengaluru.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-1">
                <div className="rounded-xl border border-white/12 bg-white/6 px-4 py-3.5 backdrop-blur-xs">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#93C5FD]">
                    <Building2 size={12} />
                    LLPIN
                  </div>
                  <div className="mt-1 font-display text-base font-bold text-white tracking-tight">
                    {brandAssets.llpin}
                  </div>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/6 px-4 py-3.5 backdrop-blur-xs">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#93C5FD]">
                    <CalendarDays size={12} />
                    Incorporated
                  </div>
                  <div className="mt-1 font-display text-base font-bold text-white tracking-tight">
                    {brandAssets.incorporatedDate}
                  </div>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/6 px-4 py-3.5 backdrop-blur-xs">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#93C5FD]">
                    <MapPin size={12} />
                    Registry
                  </div>
                  <div className="mt-1 font-display text-base font-bold text-white tracking-tight">
                    Bengaluru, IN
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setInspectOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-display text-sm font-semibold text-[#0F1F3D] shadow-[0_12px_30px_rgba(0,0,0,0.22)] transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#EEF3FB]"
                >
                  <Eye size={16} />
                  Inspect Certificate
                </button>
                <a
                  href={brandAssets.documents.incorporationCertPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:border-[#60A5FA] hover:bg-white/14"
                >
                  <FileText size={15} />
                  Open Official PDF
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Right: 3D floating certificate folio (links directly to official PDF — no fabricated seals) */}
            <div
              className="lg:col-span-5 flex justify-center lg:justify-end"
              style={{ perspective: "1300px" }}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => setInspectOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    setInspectOpen(true)
                  }
                }}
                onMouseEnter={() => setHovered(true)}
                onMouseMove={handleMouseMove}
                onMouseLeave={resetTilt}
                aria-label="Inspect official Charvex Global LLP incorporation certificate"
                style={{
                  transform: reduceMotion
                    ? "none"
                    : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${hovered ? 22 : 0}px)`,
                  transition: hovered
                    ? "transform 160ms ease-out"
                    : "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)",
                  transformStyle: "preserve-3d",
                }}
                className="group relative w-full max-w-[360px] cursor-pointer rounded-2xl border border-[#DCE0E8] bg-white p-6 text-[#111318] shadow-[0_30px_70px_rgba(0,0,0,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                {/* Specular glass reflection sweep */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/55 via-transparent to-[#2563EB]/8 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Inner hairline frame */}
                <div className="relative rounded-xl border border-[#2563EB]/25 bg-[#FAF9F6] p-5 space-y-5">
                  <div className="flex items-center justify-between gap-3 border-b border-[#E4E4DF] pb-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={brandAssets.logoPath}
                        alt="Charvex Global official logo"
                        className="h-9 w-auto object-contain"
                      />
                      <div>
                        <div className="font-display text-sm font-bold text-[#111318] leading-tight">
                          {brandAssets.legalName}
                        </div>
                        <div className="font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[#717786]">
                          MCA Record Summary
                        </div>
                      </div>
                    </div>
                    <ShieldCheck size={20} className="text-[#2563EB] shrink-0" />
                  </div>

                  <div className="space-y-3 text-center py-2">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#2563EB]">
                      Ministry of Corporate Affairs
                    </div>
                    <div className="font-display text-lg font-bold text-[#111318] leading-snug">
                      Official Incorporation Record
                    </div>
                    <div className="mx-auto h-px w-16 bg-[#2563EB]/45" />
                    <div className="font-mono-tech text-xs text-[#525866]">
                      LLPIN: <span className="font-semibold text-[#111318]">{brandAssets.llpin}</span>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-[#E4E4DF] pt-4 text-[11px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#717786]">Established</span>
                      <span className="font-medium text-[#111318]">{brandAssets.establishedDate}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#717786]">Incorporated</span>
                      <span className="font-medium text-[#111318]">{brandAssets.incorporatedDate}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#717786]">Jurisdiction</span>
                      <span className="font-medium text-[#111318]">Bengaluru, Karnataka</span>
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#EEF3FB] border border-[#2563EB]/20 px-3 py-2 text-center font-mono-tech text-[10px] font-medium text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                    Click to inspect official PDF
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Accessible Official Certificate Inspection Modal */}
      <AnimatePresence>
        {inspectOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-modal-title"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.28, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E4E4DF] bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#E4E4DF] px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#2563EB]">
                    {brandAssets.legalName} · LLPIN {brandAssets.llpin}
                  </div>
                  <h3
                    id="certificate-modal-title"
                    className="truncate font-display text-lg font-bold text-[#111318] sm:text-xl"
                  >
                    Official Incorporation Certificate
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={brandAssets.documents.incorporationCertPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#111318] px-4 py-2 font-display text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
                  >
                    Open PDF
                    <ExternalLink size={13} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setInspectOpen(false)}
                    aria-label="Close certificate preview"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E4DF] text-[#111318] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 bg-[#F6F5F1]">
                <iframe
                  src={brandAssets.documents.incorporationCertPdf}
                  title="Charvex Global LLP Official Incorporation Certificate PDF"
                  className="h-full w-full border-0"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4DF] bg-white px-5 py-3 text-xs text-[#525866] sm:px-6">
                <span>
                  If your browser restricts embedded PDFs, open the official document directly.
                </span>
                <a
                  href={brandAssets.documents.incorporationCertPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-display font-semibold text-[#2563EB] hover:underline"
                >
                  Open Official PDF
                  <ExternalLink size={13} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
