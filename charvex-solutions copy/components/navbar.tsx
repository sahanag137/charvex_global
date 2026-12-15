"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { companyInfo } from "@/lib/company-data"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Journey", href: "/journey" },
  { label: "Careers", href: "/careers" },
]

export function Navbar() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: isScrolled ? "0.75rem clamp(1rem, 4vw, 3rem)" : "1.15rem 0",
          transition: "padding 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          pointerEvents: "none",
        }}
      >
        <div
          className="mx-auto"
          style={{
            pointerEvents: "auto",
            width: "100%",
            maxWidth: isScrolled ? "1280px" : "1400px",
            marginLeft: "auto",
            marginRight: "auto",
            borderRadius: isScrolled ? "1rem" : "0",
            background: isScrolled ? "rgba(250, 248, 243, 0.92)" : "transparent",
            backdropFilter: isScrolled ? "blur(14px)" : "none",
            border: isScrolled ? "1px solid #E3DED5" : "1px solid transparent",
            boxShadow: isScrolled ? "0 10px 30px rgba(37, 36, 33, 0.06)" : "none",
            paddingTop: isScrolled ? "0.65rem" : "0.25rem",
            paddingBottom: isScrolled ? "0.65rem" : "0.25rem",
            paddingLeft: isScrolled ? "1.35rem" : "clamp(1.25rem, 4.5vw, 4.5rem)",
            paddingRight: isScrolled ? "1.35rem" : "clamp(1.25rem, 4.5vw, 4.5rem)",
            transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" data-cursor="link" aria-label="Charvex Global Home">
            <svg width="34" height="34" viewBox="0 0 44 44" fill="none">
              <circle cx="22" cy="22" r="20" stroke="#E3DED5" strokeWidth="1.5" />
              <path
                d="M30 14C27.9 11.9 25.1 10.6 22 10.6C15.7 10.6 10.6 15.7 10.6 22C10.6 28.3 15.7 33.4 22 33.4C25.1 33.4 27.9 32.1 30 30"
                stroke="#C87549"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="30" cy="22" r="2.25" fill="#252421" />
            </svg>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-space-grotesk)",
                  fontSize: "1.0625rem",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "#252421",
                  lineHeight: 1,
                }}
              >
                Charvex
              </div>
              <div
                style={{
                  fontSize: "0.6rem",
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#C87549",
                  marginTop: "2px",
                }}
              >
                Global
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <div
                  key={link.href}
                  onMouseEnter={() => setHoveredLink(link.href)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className="relative"
                >
                  <Link
                    href={link.href}
                    data-cursor="link"
                    style={{
                      display: "block",
                      padding: "0.5rem 0.95rem",
                      fontFamily: "var(--font-space-grotesk)",
                      fontSize: "0.9rem",
                      fontWeight: active ? 600 : 500,
                      color: active ? "#252421" : "#74716B",
                      letterSpacing: "-0.01em",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="navbar-active-line"
                        style={{
                          position: "absolute",
                          left: "0.95rem",
                          right: "0.95rem",
                          bottom: "0.2rem",
                          height: "2px",
                          background: "#C87549",
                          borderRadius: "2px",
                        }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      />
                    )}
                    {!active && hoveredLink === link.href && (
                      <motion.span
                        layoutId="navbar-hover-line"
                        style={{
                          position: "absolute",
                          left: "0.95rem",
                          right: "0.95rem",
                          bottom: "0.2rem",
                          height: "1.5px",
                          background: "#D4CDC2",
                          borderRadius: "2px",
                        }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </Link>
                </div>
              )
            })}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/internships"
              className="hidden xl:inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-md border border-[#E3DED5] bg-[#FAF8F3] text-[#74716B] hover:border-[#C87549] hover:text-[#C87549] transition-colors"
              data-cursor="link"
            >
              Internships
            </Link>

            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center gap-2 btn-primary"
              style={{ padding: "0.625rem 1.35rem", fontSize: "0.875rem" }}
              data-cursor="button"
            >
              Contact
              <ArrowUpRight size={14} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden relative z-50 flex items-center justify-center w-10 h-10 rounded-lg border border-[#E3DED5] bg-[#FAF8F3]"
              style={{ color: "#252421" }}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={20} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={20} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-40 lg:hidden flex flex-col overflow-y-auto"
            style={{ background: "#F7F5F0" }}
          >
            <div className="flex-1 flex flex-col justify-between px-7 pt-24 pb-10">
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {[...navLinks, { label: "Internships", href: "/internships" }].map((link, i) => {
                  const active = isActive(link.href)
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.05, duration: 0.35 }}
                    >
                      <Link
                        href={link.href}
                        className="flex items-center justify-between py-3.5 border-b border-[#E3DED5]"
                        style={{
                          fontFamily: "var(--font-space-grotesk)",
                          fontSize: "clamp(1.375rem, 5.5vw, 1.875rem)",
                          fontWeight: 600,
                          letterSpacing: "-0.02em",
                          color: active ? "#C87549" : "#252421",
                        }}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight size={18} style={{ color: active ? "#C87549" : "#74716B" }} />
                      </Link>
                    </motion.div>
                  )
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-8 space-y-6"
              >
                <Link
                  href="/contact"
                  className="btn-primary w-full justify-center"
                  style={{ padding: "1rem 1.75rem", fontSize: "1rem" }}
                >
                  Start a Project
                  <ArrowUpRight size={16} />
                </Link>

                <div className="pt-5 border-t border-[#E3DED5] flex flex-col gap-1.5 text-sm text-[#74716B]">
                  <span className="text-eyebrow">Direct Contact</span>
                  <a href={`mailto:${companyInfo.contact.supportEmail}`} className="text-[#252421] font-medium">
                    {companyInfo.contact.supportEmail}
                  </a>
                  <a href={`tel:${companyInfo.contact.companyPhoneRaw}`}>
                    {companyInfo.contact.companyPhone}
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
