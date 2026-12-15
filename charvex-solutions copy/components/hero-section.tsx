"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { ArrowUpRight, ArrowDown, Layers, Cpu, Sparkles } from "lucide-react"
import { AnimatedHeading, MagneticButton } from "./ui-primitives"

/* ── SUBTLE AMBIENT PARTICLE FIELD ───────────────────────────── */
function AmbientField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (window.innerWidth < 768) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = (canvas.width = canvas.offsetWidth)
    let height = (canvas.height = canvas.offsetHeight)
    let rafId = 0

    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: (i % 3) + 1.2,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: 0.14 + Math.random() * 0.22,
    }))

    const onResize = () => {
      if (!canvas) return
      width = canvas.width = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
    }

    window.addEventListener("resize", onResize)

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200, 117, 73, ${p.alpha})`
        ctx.fill()
      }

      // Connect nearby dots softly
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.hypot(dx, dy)
          if (dist < 130) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(200, 117, 73, ${(1 - dist / 130) * 0.08})`
            ctx.lineWidth = 0.75
            ctx.stroke()
          }
        }
      }

      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)
    return () => {
      window.removeEventListener("resize", onResize)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  )
}

/* ── INTERACTIVE 3D-FEEL GEOMETRIC SCULPTURE ─────────────────── */
function HeroSculpture({
  smoothX,
  smoothY,
}: {
  smoothX: ReturnType<typeof useSpring>
  smoothY: ReturnType<typeof useSpring>
}) {
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12])
  const translateX = useTransform(smoothX, [-0.5, 0.5], [-16, 16])
  const translateY = useTransform(smoothY, [-0.5, 0.5], [-12, 12])
  const deepTranslateX = useTransform(smoothX, [-0.5, 0.5], [22, -22])
  const deepTranslateY = useTransform(smoothY, [-0.5, 0.5], [18, -18])

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: "460px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: "1100px",
      }}
    >
      {/* Ambient Warm Radial Aura */}
      <div
        style={{
          position: "absolute",
          width: "420px",
          height: "420px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(200, 117, 73, 0.16) 0%, rgba(231, 177, 141, 0.06) 45%, transparent 72%)",
          filter: "blur(12px)",
          pointerEvents: "none",
        }}
      />

      {/* Orbital Precision Rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          width: "min(92%, 440px)",
          aspectRatio: "1",
          borderRadius: "50%",
          border: "1px solid rgba(37, 36, 33, 0.08)",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: "-4px",
            left: "50%",
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "#C87549",
            transform: "translateX(-50%)",
          }}
        />
      </motion.div>

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          width: "min(72%, 340px)",
          aspectRatio: "1",
          borderRadius: "50%",
          border: "1px dashed rgba(200, 117, 73, 0.3)",
        }}
      />

      {/* Main 3D Architectural Core */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          position: "relative",
          width: "260px",
          height: "260px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Translucent Back Plane */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            width: "220px",
            height: "220px",
            borderRadius: "28px",
            background: "linear-gradient(135deg, rgba(255,255,255,0.72), rgba(232,223,209,0.42))",
            border: "1px solid rgba(227, 222, 213, 0.9)",
            boxShadow: "0 24px 60px rgba(37, 36, 33, 0.08)",
            transform: "translateZ(-30px) rotate(-10deg)",
            backdropFilter: "blur(10px)",
          }}
        />

        {/* Sculpted Terracotta Sphere Core */}
        <motion.div
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "168px",
            height: "168px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 30% 28%, #FAF8F3 0%, #E7B18D 42%, #C87549 82%, #A65A35 100%)",
            boxShadow:
              "0 28px 60px rgba(200, 117, 73, 0.25), inset 0 -10px 24px rgba(37, 36, 33, 0.14)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: "translateZ(20px)",
          }}
        >
          <svg width="68" height="68" viewBox="0 0 44 44" fill="none">
            <path
              d="M30 14C27.9 11.9 25.1 10.6 22 10.6C15.7 10.6 10.6 15.7 10.6 22C10.6 28.3 15.7 33.4 22 33.4C25.1 33.4 27.9 32.1 30 30"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="30" cy="22" r="2.6" fill="#252421" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Floating Glass Module Cards */}
      <motion.div
        style={{
          x: translateX,
          y: translateY,
          position: "absolute",
          top: "12%",
          left: "2%",
          background: "rgba(255, 255, 255, 0.88)",
          backdropFilter: "blur(12px)",
          border: "1px solid #E3DED5",
          borderRadius: "14px",
          padding: "0.75rem 1rem",
          boxShadow: "0 12px 32px rgba(37, 36, 33, 0.08)",
          display: "flex",
          alignItems: "center",
          gap: "0.65rem",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "8px",
            background: "rgba(200, 117, 73, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Layers size={15} style={{ color: "#C87549" }} />
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-space-grotesk)", fontSize: "0.78rem", fontWeight: 700, color: "#252421" }}>
            Web &amp; ERP
          </div>
          <div style={{ fontSize: "0.68rem", color: "#74716B" }}>Scalable platforms</div>
        </div>
      </motion.div>

      <motion.div
        style={{
          x: deepTranslateX,
          y: deepTranslateY,
          position: "absolute",
          bottom: "15%",
          right: "0%",
          background: "rgba(255, 255, 255, 0.88)",
          backdropFilter: "blur(12px)",
          border: "1px solid #E3DED5",
          borderRadius: "14px",
          padding: "0.75rem 1rem",
          boxShadow: "0 12px 32px rgba(37, 36, 33, 0.08)",
          display: "flex",
          alignItems: "center",
          gap: "0.65rem",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "8px",
            background: "rgba(37, 36, 33, 0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Cpu size={15} style={{ color: "#252421" }} />
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-space-grotesk)", fontSize: "0.78rem", fontWeight: 700, color: "#252421" }}>
            AI &amp; Automation
          </div>
          <div style={{ fontSize: "0.68rem", color: "#74716B" }}>Applied intelligence</div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        style={{
          position: "absolute",
          top: "18%",
          right: "8%",
          background: "#FAF8F3",
          border: "1px solid #E3DED5",
          borderRadius: "9999px",
          padding: "0.4rem 0.85rem",
          boxShadow: "0 8px 20px rgba(37, 36, 33, 0.06)",
          display: "flex",
          alignItems: "center",
          gap: "0.4rem",
          fontSize: "0.72rem",
          fontWeight: 600,
          color: "#252421",
        }}
      >
        <Sparkles size={12} style={{ color: "#C87549" }} />
        <span>UI/UX Craft</span>
      </motion.div>
    </div>
  )
}

/* ── CINEMATIC HERO SECTION ──────────────────────────────────── */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(nx)
    mouseY.set(ny)
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden architectural-grid"
      style={{
        minHeight: "100svh",
        backgroundColor: "#F7F5F0",
        backgroundImage:
          "radial-gradient(ellipse 75% 55% at 68% 15%, rgba(200, 117, 73, 0.11) 0%, transparent 62%), radial-gradient(ellipse 55% 45% at 15% 85%, rgba(231, 177, 141, 0.08) 0%, transparent 55%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <AmbientField />

      <div
        className="container-main relative z-10"
        style={{
          paddingTop: "clamp(7rem, 11vh, 9rem)",
          paddingBottom: "clamp(4rem, 7vh, 5.5rem)",
        }}
      >
        <div
          className="grid grid-cols-1 lg:grid-cols-12 items-center"
          style={{ gap: "clamp(2.5rem, 5vw, 4.5rem)" }}
        >
          {/* Left Column: Editorial Typography & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#E3DED5] bg-[#FAF8F3] mb-7"
            >
              <span className="w-2 h-2 rounded-full bg-[#C87549]" />
              <span className="text-eyebrow" style={{ color: "#252421", letterSpacing: "0.14em" }}>
                Charvex Global LLP · Bengaluru
              </span>
            </motion.div>

            <div className="mb-6">
              <AnimatedHeading as="h1" className="text-hero" delay={0.1} style={{ color: "#252421" }}>
                Transforming ideas into intelligent digital
              </AnimatedHeading>
              <div style={{ overflow: "hidden", marginTop: "0.08em" }}>
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="text-hero"
                  style={{ display: "inline-block", color: "#C87549" }}
                >
                  experiences.
                </motion.span>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="text-body-lg font-editorial mb-9"
              style={{ maxWidth: "48ch" }}
            >
              We build technology that helps businesses think bigger, work smarter and grow faster — uniting full-stack engineering, ERP systems, applied AI, and refined design.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <Link href="/projects" className="btn-primary">
                  Explore Our Work
                  <ArrowUpRight size={16} />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link href="/contact" className="btn-secondary">
                  Let&apos;s Talk
                </Link>
              </MagneticButton>
            </motion.div>

            {/* Verified Credential Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-12 pt-7 border-t border-[#E3DED5] grid grid-cols-2 sm:grid-cols-3 gap-6"
            >
              <div>
                <div className="text-eyebrow mb-1">Capabilities</div>
                <div className="font-heading font-bold text-lg text-[#252421]">6 Core Domains</div>
              </div>
              <div>
                <div className="text-eyebrow mb-1">Registration</div>
                <div className="font-heading font-bold text-lg text-[#252421]">LLPIN ACW-4414</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-eyebrow mb-1">Headquarters</div>
                <div className="font-heading font-bold text-lg text-[#252421]">Bengaluru, India</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Geometric Sculpture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:col-span-5 hidden md:block"
          >
            <HeroSculpture smoothX={smoothX} smoothY={smoothY} />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#brand-intro"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
        aria-label="Scroll to brand introduction"
        className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-7 left-1/2 -translate-x-1/2 z-10 group"
        data-cursor="link"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#74716B] group-hover:text-[#C87549] transition-colors">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} style={{ color: "#C87549" }} />
        </motion.div>
      </motion.a>
    </section>
  )
}
