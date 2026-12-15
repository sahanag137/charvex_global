"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react"
import { companyInfo } from "@/lib/company-data"
import { MagneticButton } from "./ui-primitives"

export function CTASection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <section
      ref={ref}
      style={{
        background: "#30302C",
        paddingTop: "clamp(4.5rem, 9vw, 8rem)",
        paddingBottom: "clamp(4.5rem, 9vw, 8rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(231, 177, 141, 0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(231, 177, 141, 0.045) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Warm Ambient Lighting */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 18, 0], y: [0, -14, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: "480px",
          height: "480px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(200,117,73,0.16) 0%, transparent 70%)",
          right: "-8%",
          top: "-22%",
          pointerEvents: "none",
        }}
      />

      <div className="container-narrow relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          style={{ textAlign: "center" }}
        >
          <div className="text-eyebrow mb-4" style={{ color: "#E7B18D" }}>
            Start a Conversation
          </div>

          <h2
            style={{
              fontFamily: "var(--font-space-grotesk)",
              fontSize: "clamp(2rem, 4.8vw, 3.75rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.06,
              color: "#FFFFFF",
              marginBottom: "1.35rem",
            }}
          >
            Have an ambitious idea?{" "}
            <span style={{ color: "#E7B18D" }}>Let&apos;s build what&apos;s next.</span>
          </h2>

          <p
            style={{
              fontSize: "clamp(1rem, 1.4vw, 1.125rem)",
              lineHeight: 1.75,
              color: "rgba(250, 248, 243, 0.7)",
              maxWidth: "48ch",
              margin: "0 auto 2.25rem",
            }}
          >
            Partner with Charvex Global LLP for modern web engineering, tailored ERP platforms, applied AI &amp; ML, and refined UI/UX design.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton>
              <Link
                href="/contact"
                className="btn-orange"
                style={{ padding: "0.95rem 2.15rem" }}
              >
                Start Your Project
                <ArrowUpRight size={16} />
              </Link>
            </MagneticButton>
            <a
              href={`mailto:${companyInfo.contact.supportEmail}`}
              className="btn-secondary"
              style={{
                padding: "0.95rem 2rem",
                background: "rgba(255,255,255,0.05)",
                borderColor: "rgba(255,255,255,0.2)",
                color: "#FAF8F3",
              }}
              data-cursor="link"
            >
              <Mail size={15} />
              <span>{companyInfo.contact.supportEmail}</span>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-10 pt-7 border-t border-white/10 text-sm text-white/65">
            <a
              href={`tel:${companyInfo.contact.companyPhoneRaw}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
              data-cursor="link"
            >
              <Phone size={14} style={{ color: "#E7B18D" }} />
              <span>{companyInfo.contact.companyPhone}</span>
            </a>
            <a
              href={`mailto:${companyInfo.contact.generalEmail}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
              data-cursor="link"
            >
              <Mail size={14} style={{ color: "#E7B18D" }} />
              <span>{companyInfo.contact.generalEmail}</span>
            </a>
            <div className="inline-flex items-center gap-2">
              <MapPin size={14} style={{ color: "#E7B18D" }} />
              <span>{companyInfo.headquarters.short}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
