"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function Preloader() {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const seen = sessionStorage.getItem("charvex-preloader-seen")
    if (seen || reduced) return

    setVisible(true)
    const duration = 900
    const start = performance.now()
    let rafId = 0

    const step = (now: number) => {
      const elapsed = now - start
      const pct = Math.min((elapsed / duration) * 100, 100)
      setProgress(pct)
      if (pct < 100) {
        rafId = requestAnimationFrame(step)
      } else {
        sessionStorage.setItem("charvex-preloader-seen", "1")
        setTimeout(() => setVisible(false), 180)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="charvex-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            background: "#F7F5F0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 99999,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            style={{ display: "flex", alignItems: "center", gap: "0.875rem", marginBottom: "2rem" }}
          >
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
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
                  fontSize: "1.5rem",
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
                  fontSize: "0.625rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#C87549",
                  marginTop: "4px",
                }}
              >
                Global LLP
              </div>
            </div>
          </motion.div>

          <div
            style={{
              width: "180px",
              height: "2px",
              background: "#E3DED5",
              borderRadius: "2px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: "#C87549",
                transition: "width 0.08s linear",
              }}
            />
          </div>

          <div
            style={{
              marginTop: "0.875rem",
              fontFamily: "var(--font-space-grotesk)",
              fontSize: "0.75rem",
              fontWeight: 500,
              color: "#74716B",
              letterSpacing: "0.1em",
            }}
          >
            {Math.round(progress)}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
