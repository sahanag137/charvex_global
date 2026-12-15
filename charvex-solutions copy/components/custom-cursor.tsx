"use client"

import { useEffect, useRef, useState } from "react"

type CursorMode = "default" | "link" | "button" | "project" | "drag" | "explore"

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState("")
  const modeRef = useRef<CursorMode>("default")
  const visibleRef = useRef(false)

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (coarse.matches || reduced.matches) return

    setEnabled(true)
    document.documentElement.classList.add("custom-cursor-enabled")

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0

    const applyModeStyles = (mode: CursorMode) => {
      const dot = dotRef.current
      const ring = ringRef.current
      if (!dot || !ring) return

      if (mode === "project" || mode === "drag" || mode === "explore") {
        ring.style.width = "84px"
        ring.style.height = "84px"
        ring.style.borderColor = "#C87549"
        ring.style.backgroundColor = "rgba(200, 117, 73, 0.14)"
        ring.style.backdropFilter = "blur(2px)"
        dot.style.opacity = "0"
      } else if (mode === "button") {
        ring.style.width = "52px"
        ring.style.height = "52px"
        ring.style.borderColor = "#C87549"
        ring.style.backgroundColor = "rgba(200, 117, 73, 0.08)"
        ring.style.backdropFilter = "none"
        dot.style.opacity = "1"
        dot.style.transform = "translate3d(-50%, -50%, 0) scale(1.35)"
      } else if (mode === "link") {
        ring.style.width = "46px"
        ring.style.height = "46px"
        ring.style.borderColor = "rgba(37, 36, 33, 0.75)"
        ring.style.backgroundColor = "rgba(37, 36, 33, 0.04)"
        ring.style.backdropFilter = "none"
        dot.style.opacity = "1"
        dot.style.transform = "translate3d(-50%, -50%, 0) scale(0.85)"
      } else {
        ring.style.width = "34px"
        ring.style.height = "34px"
        ring.style.borderColor = "rgba(200, 117, 73, 0.5)"
        ring.style.backgroundColor = "transparent"
        ring.style.backdropFilter = "none"
        dot.style.opacity = visibleRef.current ? "1" : "0"
        dot.style.transform = "translate3d(-50%, -50%, 0) scale(1)"
      }
    }

    const resolveMode = (target: EventTarget | null): { mode: CursorMode; nextLabel: string } => {
      if (!(target instanceof Element)) return { mode: "default", nextLabel: "" }

      const cursorEl = target.closest("[data-cursor]")
      const cursorType = cursorEl?.getAttribute("data-cursor")

      if (cursorType === "project") return { mode: "project", nextLabel: "VIEW" }
      if (cursorType === "drag") return { mode: "drag", nextLabel: "DRAG" }
      if (cursorType === "explore") return { mode: "explore", nextLabel: "EXPLORE" }
      if (cursorType === "button" || target.closest("button, .btn-primary, .btn-secondary, .btn-orange")) {
        return { mode: "button", nextLabel: "" }
      }
      if (cursorType === "link" || target.closest("a, [role='button']")) {
        return { mode: "link", nextLabel: "" }
      }
      return { mode: "default", nextLabel: "" }
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY

      if (!visibleRef.current) {
        visibleRef.current = true
        ringX = mouseX
        ringY = mouseY
        if (dotRef.current) dotRef.current.style.opacity = "1"
        if (ringRef.current) ringRef.current.style.opacity = "1"
      }

      const { mode, nextLabel } = resolveMode(e.target)
      if (mode !== modeRef.current) {
        modeRef.current = mode
        setLabel(nextLabel)
        applyModeStyles(mode)
      }
    }

    const onMouseLeave = () => {
      visibleRef.current = false
      if (dotRef.current) dotRef.current.style.opacity = "0"
      if (ringRef.current) ringRef.current.style.opacity = "0"
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16

      if (dotRef.current) {
        dotRef.current.style.left = `${mouseX}px`
        dotRef.current.style.top = `${mouseY}px`
      }
      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`
        ringRef.current.style.top = `${ringY}px`
      }

      rafId = requestAnimationFrame(animate)
    }

    document.addEventListener("mousemove", onMouseMove, { passive: true })
    document.addEventListener("mouseleave", onMouseLeave)
    rafId = requestAnimationFrame(animate)

    return () => {
      document.documentElement.classList.remove("custom-cursor-enabled")
      document.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseleave", onMouseLeave)
      cancelAnimationFrame(rafId)
    }
  }, [])

  if (!enabled) return null

  return (
    <div aria-hidden="true" style={{ pointerEvents: "none", position: "fixed", inset: 0, zIndex: 9999 }}>
      {/* Central dot */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          left: "-100px",
          top: "-100px",
          width: "7px",
          height: "7px",
          borderRadius: "50%",
          background: "#C87549",
          transform: "translate3d(-50%, -50%, 0)",
          opacity: 0,
          transition: "opacity 0.2s ease, transform 0.2s ease",
          willChange: "left, top, transform",
        }}
      />

      {/* Outlined trailing ring */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          left: "-100px",
          top: "-100px",
          width: "34px",
          height: "34px",
          borderRadius: "50%",
          border: "1.5px solid rgba(200, 117, 73, 0.5)",
          transform: "translate3d(-50%, -50%, 0)",
          opacity: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition:
            "opacity 0.25s ease, width 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94), height 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94), border-color 0.25s ease, background-color 0.25s ease",
          willChange: "left, top, width, height",
        }}
      >
        {label && (
          <span
            style={{
              fontFamily: "var(--font-space-grotesk)",
              fontSize: "0.625rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#252421",
              userSelect: "none",
            }}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  )
}
