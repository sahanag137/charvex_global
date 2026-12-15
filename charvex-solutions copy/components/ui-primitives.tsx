"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionContainerProps {
  children: React.ReactNode
  className?: string
  bg?: "primary" | "secondary" | "white" | "cream" | "sand" | "charcoal" | "accent-light"
  py?: "lg" | "md" | "sm"
  id?: string
  style?: React.CSSProperties
}

const bgMap = {
  primary: "#F7F5F0",
  secondary: "#EFEBE3",
  white: "#FFFFFF",
  cream: "#FAF8F3",
  sand: "#E8DFD1",
  charcoal: "#30302C",
  "accent-light": "#F2E5DB",
}

export function SectionContainer({
  children,
  className,
  bg = "primary",
  py = "lg",
  id,
  style,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn(
        py === "lg" ? "section-py" : py === "md" ? "section-py-sm" : "py-10",
        "relative overflow-x-clip",
        className
      )}
      style={{ background: bgMap[bg], ...style }}
    >
      {children}
    </section>
  )
}

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: "left" | "center" | "right"
  className?: string
  titleClass?: string
  dark?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
  titleClass,
  dark = false,
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })

  const textAlign = align === "center" ? "center" : align === "right" ? "right" : "left"
  const alignItems = align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start"

  return (
    <div
      ref={ref}
      className={className}
      style={{ display: "flex", flexDirection: "column", alignItems, textAlign }}
    >
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="text-eyebrow"
          style={{ marginBottom: "0.9rem" }}
        >
          {eyebrow}
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: eyebrow ? 0.08 : 0, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={cn("text-section-heading", titleClass)}
        style={{ color: dark ? "#FFFFFF" : "#252421", maxWidth: "24ch" }}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-body-lg"
          style={{
            marginTop: "1rem",
            maxWidth: "54ch",
            color: dark ? "rgba(255,255,255,0.68)" : "#74716B",
          }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}

interface ScrollRevealProps {
  children: React.ReactNode
  delay?: number
  direction?: "up" | "left" | "right" | "none"
  className?: string
  style?: React.CSSProperties
}

export function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className,
  style,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-35px" })

  const initial = {
    up: { opacity: 0, y: 32 },
    left: { opacity: 0, x: 32 },
    right: { opacity: 0, x: -32 },
    none: { opacity: 0 },
  }[direction]

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

interface AnimatedHeadingProps {
  children: string
  as?: "h1" | "h2" | "h3"
  className?: string
  delay?: number
  style?: React.CSSProperties
}

export function AnimatedHeading({
  children,
  as: Tag = "h1",
  className,
  delay = 0,
  style,
}: AnimatedHeadingProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-25px" })
  const words = children.split(" ")

  return (
    <div ref={ref}>
      <Tag className={className} style={{ display: "flex", flexWrap: "wrap", columnGap: "0.26em", rowGap: "0.06em", ...style }}>
        {words.map((word, i) => (
          <span key={`${word}-${i}`} style={{ overflow: "hidden", display: "inline-block" }}>
            <motion.span
              style={{ display: "inline-block" }}
              initial={{ y: "105%", opacity: 0 }}
              animate={inView ? { y: "0%", opacity: 1 } : {}}
              transition={{
                duration: 0.6,
                delay: delay + i * 0.055,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  )
}

interface ImageMaskRevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
  style?: React.CSSProperties
}

export function ImageMaskReveal({ children, delay = 0, className, style }: ImageMaskRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })

  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.4 }}
      animate={inView ? { clipPath: "inset(0 0% 0 0)", opacity: 1 } : {}}
      transition={{ duration: 0.85, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

export function MagneticButton({ children, className, style }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    if (window.matchMedia("(pointer: coarse)").matches) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    ref.current.style.transform = `translate3d(${x * 0.16}px, ${y * 0.16}px, 0)`
  }

  const handleMouseLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = "translate3d(0, 0, 0)"
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        display: "inline-block",
        transition: "transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        ...style,
      }}
      data-cursor="button"
    >
      {children}
    </div>
  )
}
