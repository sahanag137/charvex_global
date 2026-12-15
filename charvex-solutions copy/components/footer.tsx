"use client"

import Link from "next/link"
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react"
import { companyInfo, servicesData } from "@/lib/company-data"

const mainNavLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Journey", href: "/journey" },
  { label: "Careers", href: "/careers" },
  { label: "Internships", href: "/internships" },
  { label: "Contact", href: "/contact" },
]

const featuredProjects = [
  { label: "Afravex Platform", href: "/projects#afravex" },
  { label: "HSLN School Management", href: "/projects#hsln" },
  { label: "Banashree Tutorials", href: "https://banashreetutorials.org", external: true },
  { label: "Parishrama Patashala", href: "https://parishramapatashala.org", external: true },
  { label: "Vikas Centre for Learning", href: "https://vikascentreforlearning.com", external: true },
  { label: "Dolphin Tutorials", href: "https://dolphintutorials.com", external: true },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        background: "#30302C",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        color: "#FAF8F3",
      }}
    >
      <div className="container-main" style={{ paddingTop: "5rem", paddingBottom: "3.5rem" }}>
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12"
          style={{ gap: "clamp(2rem, 4.5vw, 3.5rem)" }}
        >
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="flex items-center gap-2.5 w-fit" data-cursor="link">
              <svg width="36" height="36" viewBox="0 0 44 44" fill="none">
                <circle cx="22" cy="22" r="20" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                <path
                  d="M30 14C27.9 11.9 25.1 10.6 22 10.6C15.7 10.6 10.6 15.7 10.6 22C10.6 28.3 15.7 33.4 22 33.4C25.1 33.4 27.9 32.1 30 30"
                  stroke="#C87549"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="30" cy="22" r="2.25" fill="#FAF8F3" />
              </svg>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-space-grotesk)",
                    fontSize: "1.125rem",
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    color: "#FFFFFF",
                    lineHeight: 1,
                  }}
                >
                  Charvex
                </div>
                <div
                  style={{
                    fontSize: "0.625rem",
                    fontWeight: 600,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#E7B18D",
                    marginTop: "2px",
                  }}
                >
                  Global LLP
                </div>
              </div>
            </Link>

            <p style={{ fontSize: "0.9375rem", lineHeight: 1.7, color: "rgba(250,248,243,0.68)", maxWidth: "340px" }}>
              We build technology that helps businesses think bigger, work smarter, and grow faster — from modern web platforms to ERP ecosystems and AI solutions.
            </p>

            <div className="space-y-2.5 pt-1">
              <a
                href={`mailto:${companyInfo.contact.supportEmail}`}
                className="flex items-center gap-2.5 text-sm hover:text-white transition-colors"
                style={{ color: "rgba(250,248,243,0.72)" }}
                data-cursor="link"
              >
                <Mail size={14} style={{ color: "#E7B18D", flexShrink: 0 }} />
                <span>{companyInfo.contact.supportEmail}</span>
              </a>
              <a
                href={`mailto:${companyInfo.contact.generalEmail}`}
                className="flex items-center gap-2.5 text-sm hover:text-white transition-colors"
                style={{ color: "rgba(250,248,243,0.72)" }}
                data-cursor="link"
              >
                <Mail size={14} style={{ color: "#E7B18D", flexShrink: 0 }} />
                <span>{companyInfo.contact.generalEmail}</span>
              </a>
              <a
                href={`tel:${companyInfo.contact.companyPhoneRaw}`}
                className="flex items-center gap-2.5 text-sm hover:text-white transition-colors"
                style={{ color: "rgba(250,248,243,0.72)" }}
                data-cursor="link"
              >
                <Phone size={14} style={{ color: "#E7B18D", flexShrink: 0 }} />
                <span>{companyInfo.contact.companyPhone}</span>
              </a>
              <div className="flex items-start gap-2.5 text-sm" style={{ color: "rgba(250,248,243,0.62)" }}>
                <MapPin size={14} style={{ color: "#E7B18D", marginTop: "4px", flexShrink: 0 }} />
                <span>
                  {companyInfo.headquarters.line1}, {companyInfo.headquarters.line2}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4
              style={{
                fontFamily: "var(--font-space-grotesk)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#E7B18D",
                marginBottom: "1.25rem",
              }}
            >
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {mainNavLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                    style={{ color: "rgba(250,248,243,0.68)" }}
                    data-cursor="link"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4
              style={{
                fontFamily: "var(--font-space-grotesk)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#E7B18D",
                marginBottom: "1.25rem",
              }}
            >
              Capabilities
            </h4>
            <ul className="space-y-2.5">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-sm hover:text-white transition-colors"
                    style={{ color: "rgba(250,248,243,0.68)" }}
                    data-cursor="link"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects & Ecosystem */}
          <div className="lg:col-span-3">
            <h4
              style={{
                fontFamily: "var(--font-space-grotesk)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#E7B18D",
                marginBottom: "1.25rem",
              }}
            >
              Projects &amp; Ecosystem
            </h4>
            <ul className="space-y-2.5">
              {featuredProjects.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm hover:text-white transition-colors"
                      style={{ color: "rgba(250,248,243,0.68)" }}
                      data-cursor="link"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={12} />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-sm hover:text-white transition-colors"
                      style={{ color: "rgba(250,248,243,0.68)" }}
                      data-cursor="link"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
              <li className="pt-2 border-t border-white/10">
                <a
                  href={companyInfo.portals.journeyExternal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm hover:text-white transition-colors"
                  style={{ color: "rgba(250,248,243,0.68)" }}
                  data-cursor="link"
                >
                  <span>journey.charvexglobal.com</span>
                  <ArrowUpRight size={12} />
                </a>
              </li>
              <li>
                <a
                  href={companyInfo.portals.coursesExternal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm hover:text-white transition-colors"
                  style={{ color: "rgba(250,248,243,0.68)" }}
                  data-cursor="link"
                >
                  <span>courses.charvexglobal.com</span>
                  <ArrowUpRight size={12} />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Registration Bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "1.35rem 0" }}>
        <div className="container-main flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs" style={{ color: "rgba(250,248,243,0.52)" }}>
            <span>© {year} {companyInfo.legalName}. All rights reserved.</span>
            <span>LLPIN: {companyInfo.llpin}</span>
            <span>Inc. {companyInfo.incorporatedDate} · RoC Bengaluru</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs" style={{ color: "rgba(250,248,243,0.62)" }}>
            <Link href="/about" className="hover:text-white transition-colors">
              Corporate Info
            </Link>
            <Link href="/internships" className="hover:text-white transition-colors">
              Internships
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
