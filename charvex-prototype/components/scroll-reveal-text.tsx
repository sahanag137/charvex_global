"use client"

import { useMemo, useRef } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion"
import { cn } from "@/lib/utils"

const MUTED = "#D2D3D8"
const DARK = "#111318"

/** How many neighbouring characters share the grey -> dark blend (soft leading edge). */
const BLEND_CHARS = 3

interface ScrollRevealTextProps {
  text: string
  className?: string
}

interface CharProps {
  char: string
  index: number
  total: number
  progress: MotionValue<number>
}

/**
 * One character. Its colour is a pure function of the shared scroll progress, so scrolling
 * down turns it dark and scrolling back up returns it to grey. No state, no timers.
 */
function Char({ char, index, total, progress }: CharProps) {
  const start = index / (total + BLEND_CHARS)
  const end = (index + BLEND_CHARS) / (total + BLEND_CHARS)
  const color = useTransform(progress, [start, end], [MUTED, DARK])
  return <motion.span style={{ color }}>{char}</motion.span>
}

/**
 * Centered paragraph whose characters progressively change from light grey to near-black
 * as the paragraph travels through the viewport. Fully reversible.
 *
 * - Words are rendered as non-breaking groups, so natural line wrapping happens only at
 *   spaces and punctuation stays attached to its word.
 * - Screen readers get one visually hidden copy of the text; the split glyphs are aria-hidden.
 * - With prefers-reduced-motion the text is simply rendered in its final dark colour.
 */
export function ScrollRevealText({ text, className }: ScrollRevealTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    // 0 when the paragraph's top reaches 80% of the viewport, 1 when its bottom reaches 45%.
    offset: ["start 0.8", "end 0.45"],
  })

  const words = useMemo(() => text.trim().split(/\s+/), [text])
  const total = useMemo(() => words.reduce((sum, w) => sum + w.length, 0), [words])

  if (reduceMotion) {
    return (
      <p ref={ref} className={cn("text-[#111318]", className)}>
        {text}
      </p>
    )
  }

  let offset = 0
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wi) => {
          const chars = Array.from(word)
          const base = offset
          offset += chars.length
          return (
            <span key={`${word}-${wi}`}>
              <span className="inline-block whitespace-nowrap">
                {chars.map((char, ci) => (
                  <Char
                    key={ci}
                    char={char}
                    index={base + ci}
                    total={total}
                    progress={scrollYProgress}
                  />
                ))}
              </span>
              {wi < words.length - 1 ? " " : null}
            </span>
          )
        })}
      </span>
    </p>
  )
}