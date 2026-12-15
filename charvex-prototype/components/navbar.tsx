"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { brandAssets } from "@/lib/charvex-source"

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Journey", href: "/journey" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
]

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          padding: scrolled ? "0.75rem clamp(1rem, 4vw, 3.5rem)" : "0.9rem 0",
          pointerEvents: "none",
        }}
      >
        <div
          className="mx-auto transition-all duration-300"
          style={{
            pointerEvents: "auto",
            maxWidth: scrolled ? "1480px" : "1760px",
            marginLeft: "auto",
            marginRight: "auto",
            paddingLeft: scrolled ? "1.35rem" : "clamp(1.25rem, 4.5vw, 5rem)",
            paddingRight: scrolled ? "1.35rem" : "clamp(1.25rem, 4.5vw, 5rem)",
            paddingTop: scrolled ? "0.65rem" : "0.5rem",
            paddingBottom: scrolled ? "0.65rem" : "0.5rem",
            borderRadius: scrolled ? "9999px" : "0px",
            background: scrolled ? "rgba(255, 255, 255, 0.90)" : "transparent",
            backdropFilter: scrolled ? "blur(16px)" : "none",
            border: scrolled ? "1px solid #E4E4DF" : "1px solid transparent",
            boxShadow: scrolled ? "0 14px 36px rgba(17, 19, 24, 0.08)" : "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          {/* Official Charvex Global Logo + Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 group py-1"
            aria-label="Charvex Global LLP Home"
          >
            <img
              src={brandAssets.logoPath}
              alt="Charvex Logo"
              width={40}
              height={42}
              className="h-9 sm:h-10 w-auto object-contain select-none"
            />
            <div className="flex flex-col">
              <span className="font-display font-bold text-base sm:text-[1.0625rem] tracking-tight text-[#111318] leading-none">
                {brandAssets.legalName}
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#2563EB] mt-1">
                IT &amp; Consulting
              </span>
            </div>
          </Link>

          {/* Desktop Center Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative px-3.5 py-2 text-sm font-medium transition-colors"
                  style={{
                    color: active ? "#111318" : "#525866",
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  <span className="hover:text-[#111318] transition-colors">{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute left-3.5 right-3.5 bottom-0.5 h-[2px] rounded-full bg-[#2563EB]"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Right Pill CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-[#111318] text-white text-sm font-display font-semibold hover:bg-[#2563EB] transition-colors shadow-sm"
            >
              <span>Get Started</span>
              <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
                <ArrowUpRight size={14} className="text-sky-300" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="lg:hidden w-10 h-10 rounded-full border border-[#D8D8D2] bg-white flex items-center justify-center text-[#111318]"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#F6F5F1] pt-24 pb-8 px-6 overflow-y-auto flex flex-col justify-between"
          >
            <nav aria-label="Mobile navigation" className="divide-y divide-[#E4E4DF]">
              {navItems.map((item, idx) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between py-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-xs text-[#2563EB]">
                        0{idx + 1}
                      </span>
                      <span
                        className="font-display text-2xl font-bold"
                        style={{ color: active ? "#2563EB" : "#111318" }}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight size={18} style={{ color: active ? "#2563EB" : "#717786" }} />
                  </Link>
                )
              })}
            </nav>

            <div className="mt-8 pt-6 border-t border-[#E4E4DF] space-y-4">
              <div className="flex flex-wrap gap-2">
                <a
                  href={brandAssets.externalPortals.helpdesk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono-tech uppercase tracking-wider px-3 py-2 rounded-full bg-white border border-[#E4E4DF] text-[#111318]"
                >
                  Helpdesk ↗
                </a>
                <a
                  href={brandAssets.externalPortals.internshipsAndCourses}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono-tech uppercase tracking-wider px-3 py-2 rounded-full bg-white border border-[#E4E4DF] text-[#111318]"
                >
                  Internships &amp; Courses ↗
                </a>
              </div>
              <Link href="/contact" className="cta-pill-dark w-full justify-center">
                Get Started
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
