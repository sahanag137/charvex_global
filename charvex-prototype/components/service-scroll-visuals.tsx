"use client"

import {
  motion,
  useTransform,
  type MotionValue,
} from "framer-motion"
import { Check, Cpu, Database, Layers, Rocket, Sparkles } from "lucide-react"
import type { ServiceItem } from "@/lib/charvex-source"

interface VisualProps {
  progress: MotionValue<number>
}

/* ── 01. WEB DEVELOPMENT: Wireframe → Layout → Responsive UI ────── */
function WebDevScrollVisual({ progress }: VisualProps) {
  const wireframeOpacity = useTransform(progress, [0, 0.42, 0.65], [1, 0.35, 0])
  const uiOpacity = useTransform(progress, [0.22, 0.65], [0, 1])
  const uiY = useTransform(progress, [0.22, 0.65], [12, 0])
  const headerFill = useTransform(progress, [0.1, 0.45], [0.15, 1])
  const mobileX = useTransform(progress, [0.48, 0.95], [26, 0])
  const mobileY = useTransform(progress, [0.48, 0.95], [34, 0])
  const mobileOpacity = useTransform(progress, [0.45, 0.85], [0, 1])
  const barScale = useTransform(progress, [0.05, 0.95], [0.08, 1])

  const s1Opacity = useTransform(progress, [0, 0.35], [1, 0.5])
  const s2Opacity = useTransform(progress, [0.25, 0.55, 0.8], [0.45, 1, 0.6])
  const s3Opacity = useTransform(progress, [0.6, 0.9], [0.45, 1])

  return (
    <div className="rounded-2xl border border-[#D8D8D2] bg-[#F6F5F1] p-5 sm:p-7 space-y-4 overflow-hidden">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E4E4DF]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D8D8D2]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D8D8D2]" />
        </div>
        <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.1em]">
          <motion.span style={{ opacity: s1Opacity }} className="text-[#525866]">Wireframe</motion.span>
          <span className="text-[#C8CDD8]">→</span>
          <motion.span style={{ opacity: s2Opacity }} className="text-[#2563EB]">Build</motion.span>
          <span className="text-[#C8CDD8]">→</span>
          <motion.span style={{ opacity: s3Opacity }} className="text-[#111318] font-semibold">Responsive</motion.span>
        </div>
      </div>

      {/* Browser Stage + Mobile Companion */}
      <div className="relative h-[228px] sm:h-[240px]">
        {/* Desktop Browser Canvas */}
        <div className="relative h-full w-full rounded-xl border border-[#D8D8D2] bg-white p-4 shadow-[0_12px_30px_rgba(17,19,24,0.06)] overflow-hidden">
          {/* Layer A: Dashed Wireframe Skeleton */}
          <motion.div
            style={{ opacity: wireframeOpacity }}
            className="absolute inset-4 flex flex-col gap-3 pointer-events-none"
          >
            <div className="h-6 w-full rounded border border-dashed border-[#94A3B8]/70 bg-[#F8FAFC]" />
            <div className="grid grid-cols-12 gap-3 flex-1">
              <div className="col-span-7 rounded-lg border border-dashed border-[#94A3B8]/70 bg-[#F8FAFC] p-3 space-y-2">
                <div className="h-3 w-3/4 rounded bg-[#CBD5E1]/70" />
                <div className="h-2 w-full rounded bg-[#E2E8F0]" />
                <div className="h-2 w-2/3 rounded bg-[#E2E8F0]" />
                <div className="mt-4 h-7 w-24 rounded-full border border-dashed border-[#2563EB]/60" />
              </div>
              <div className="col-span-5 rounded-lg border border-dashed border-[#94A3B8]/70 bg-[#F8FAFC]" />
            </div>
          </motion.div>

          {/* Layer B: Polished Interface */}
          <motion.div
            style={{ opacity: uiOpacity, y: uiY }}
            className="relative z-10 flex h-full flex-col gap-3"
          >
            <motion.div
              style={{ scaleX: headerFill, transformOrigin: "left" }}
              className="flex h-6 w-full items-center justify-between rounded bg-[#F6F5F1] px-2.5 border border-[#E4E4DF]"
            >
              <span className="h-2 w-12 rounded-full bg-[#2563EB]" />
              <div className="flex gap-1.5">
                <span className="h-1.5 w-6 rounded-full bg-[#CBD5E1]" />
                <span className="h-1.5 w-6 rounded-full bg-[#CBD5E1]" />
                <span className="h-1.5 w-6 rounded-full bg-[#111318]" />
              </div>
            </motion.div>

            <div className="grid grid-cols-12 gap-3 flex-1 min-h-0">
              <div className="col-span-7 flex flex-col justify-between rounded-lg bg-[#FAF9F6] border border-[#E4E4DF] p-3">
                <div className="space-y-1.5">
                  <div className="font-mono-tech text-[9px] uppercase tracking-wider text-[#2563EB]">
                    SSR · Edge Ready
                  </div>
                  <div className="font-display font-bold text-sm text-[#111318] leading-tight">
                    Modern Web Interface
                  </div>
                  <div className="h-1.5 w-full rounded bg-[#D8D8D2]" />
                  <div className="h-1.5 w-4/5 rounded bg-[#E4E4DF]" />
                </div>
                <div className="inline-flex h-6 w-fit items-center rounded-full bg-[#111318] px-3 font-mono-tech text-[9px] text-white">
                  Launch Site
                </div>
              </div>
              <div className="col-span-5 flex flex-col gap-2">
                <div className="flex-1 rounded-lg bg-[#EEF3FB] border border-[#2563EB]/25 p-2.5 flex flex-col justify-end">
                  <div className="font-mono-tech text-[9px] text-[#2563EB]">Core Vitals</div>
                  <div className="font-display font-bold text-xs text-[#111318]">Responsive Grid</div>
                </div>
                <div className="h-11 rounded-lg bg-[#111318] p-2.5 flex items-center justify-between text-white">
                  <span className="font-mono-tech text-[9px] text-white/75">API</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Mobile Responsive Frame */}
        <motion.div
          style={{ x: mobileX, y: mobileY, opacity: mobileOpacity }}
          className="hidden sm:flex flex-col absolute right-3 bottom-3 z-20 w-[92px] h-[142px] rounded-xl border-2 border-[#111318] bg-white p-2 shadow-[0_18px_36px_rgba(17,19,24,0.2)]"
        >
          <div className="mx-auto mb-1.5 h-1 w-7 rounded-full bg-[#111318]" />
          <div className="flex-1 rounded-md bg-[#F6F5F1] border border-[#E4E4DF] p-1.5 flex flex-col justify-between">
            <div className="space-y-1">
              <div className="h-1.5 w-8 rounded bg-[#2563EB]" />
              <div className="h-2 w-full rounded bg-[#111318]" />
              <div className="h-1.5 w-4/5 rounded bg-[#CBD5E1]" />
            </div>
            <div className="h-8 rounded bg-[#EEF3FB] border border-[#2563EB]/20" />
            <div className="h-3.5 w-full rounded-full bg-[#111318]" />
          </div>
        </motion.div>
      </div>

      {/* Scroll Build Progress Hairline */}
      <div className="h-1 w-full rounded-full bg-[#E4E4DF] overflow-hidden">
        <motion.div
          style={{ scaleX: barScale, transformOrigin: "left" }}
          className="h-full bg-[#2563EB] rounded-full"
        />
      </div>
    </div>
  )
}

/* ── 02. ERP SYSTEMS: Business Modules → Unified Central Hub ────── */
function ErpScrollVisual({ progress }: VisualProps) {
  const path1 = useTransform(progress, [0.1, 0.55], [0, 1])
  const path2 = useTransform(progress, [0.2, 0.65], [0, 1])
  const path3 = useTransform(progress, [0.3, 0.75], [0, 1])
  const path4 = useTransform(progress, [0.4, 0.85], [0, 1])

  const tlX = useTransform(progress, [0, 0.7], [-14, 0])
  const tlY = useTransform(progress, [0, 0.7], [-10, 0])
  const trX = useTransform(progress, [0, 0.7], [14, 0])
  const trY = useTransform(progress, [0, 0.7], [-10, 0])
  const blX = useTransform(progress, [0, 0.7], [-14, 0])
  const blY = useTransform(progress, [0, 0.7], [10, 0])
  const brX = useTransform(progress, [0, 0.7], [14, 0])
  const brY = useTransform(progress, [0, 0.7], [10, 0])

  const hubScale = useTransform(progress, [0.2, 0.85], [0.9, 1.04])
  const hubRingOpacity = useTransform(progress, [0.55, 0.95], [0, 1])
  const badgeOpacity = useTransform(progress, [0.65, 0.95], [0.35, 1])

  return (
    <div className="rounded-2xl border border-[#D8D8D2] bg-[#F6F5F1] p-5 sm:p-7 space-y-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E4E4DF]">
        <span className="font-mono-tech text-[10px] sm:text-[11px] text-[#2563EB] leading-tight">ENTERPRISE RESOURCE MATRIX</span>
        <motion.span
          style={{ opacity: badgeOpacity }}
          className="font-mono-tech text-[10px] px-2.5 py-0.5 rounded-full bg-white border border-[#2563EB]/30 text-[#111318] whitespace-nowrap shrink-0"
        >
          UNIFIED HUB
        </motion.span>
      </div>

      <div className="relative h-[268px] sm:h-[248px] flex items-center justify-center">
        {/* SVG Connecting Paths */}
        <svg
          viewBox="0 0 400 220"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full pointer-events-none"
        >
          <path d="M72 48 C134 48, 148 110, 200 110" stroke="#DCE0E8" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M328 48 C266 48, 252 110, 200 110" stroke="#DCE0E8" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M72 172 C134 172, 148 110, 200 110" stroke="#DCE0E8" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M328 172 C266 172, 252 110, 200 110" stroke="#DCE0E8" strokeWidth="1.5" strokeDasharray="4 4" />

          <motion.path d="M72 48 C134 48, 148 110, 200 110" stroke="#2563EB" strokeWidth="2.2" style={{ pathLength: path1 }} />
          <motion.path d="M328 48 C266 48, 252 110, 200 110" stroke="#2563EB" strokeWidth="2.2" style={{ pathLength: path2 }} />
          <motion.path d="M72 172 C134 172, 148 110, 200 110" stroke="#2563EB" strokeWidth="2.2" style={{ pathLength: path3 }} />
          <motion.path d="M328 172 C266 172, 252 110, 200 110" stroke="#2563EB" strokeWidth="2.2" style={{ pathLength: path4 }} />
        </svg>

        {/* Central ERP Hub */}
        <motion.div
          style={{ scale: hubScale }}
          className="relative z-10 flex flex-col items-center justify-center w-20 h-20 sm:w-28 sm:h-28 rounded-2xl bg-[#111318] text-white border border-white/10 shadow-[0_18px_40px_rgba(17,19,24,0.22)]"
        >
          <motion.span
            style={{ opacity: hubRingOpacity }}
            className="absolute -inset-2 rounded-3xl border border-[#2563EB]/45 pointer-events-none"
          />
          <Database size={18} className="text-[#93C5FD] mb-1 sm:w-5 sm:h-5" />
          <span className="font-display font-bold text-[11px] sm:text-sm tracking-tight">ERP Core</span>
          <span className="font-mono-tech text-[7px] sm:text-[8px] uppercase tracking-wider text-white/65 mt-0.5">Centralized</span>
        </motion.div>

        {/* 4 Orbiting Module Cards */}
        <motion.div
          style={{ x: tlX, y: tlY }}
          className="absolute left-0 top-1.5 sm:top-3 w-[104px] sm:w-[132px] rounded-xl bg-white border border-[#E4E4DF] p-2 sm:p-3 shadow-xs"
        >
          <div className="flex items-center gap-1.5 mb-0.5 sm:mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
            <span className="font-display font-bold text-[11px] sm:text-xs text-[#111318]">Admissions</span>
          </div>
          <span className="font-mono-tech text-[9px] text-[#717786]">Module</span>
        </motion.div>

        <motion.div
          style={{ x: trX, y: trY }}
          className="absolute right-0 top-1.5 sm:top-3 w-[104px] sm:w-[132px] rounded-xl bg-white border border-[#E4E4DF] p-2 sm:p-3 shadow-xs"
        >
          <div className="flex items-center gap-1.5 mb-0.5 sm:mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
            <span className="font-display font-bold text-[11px] sm:text-xs text-[#111318]">Finance</span>
          </div>
          <span className="font-mono-tech text-[9px] text-[#717786]">Module</span>
        </motion.div>

        <motion.div
          style={{ x: blX, y: blY }}
          className="absolute left-0 bottom-1.5 sm:bottom-3 w-[104px] sm:w-[132px] rounded-xl bg-white border border-[#E4E4DF] p-2 sm:p-3 shadow-xs"
        >
          <div className="flex items-center gap-1.5 mb-0.5 sm:mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
            <span className="font-display font-bold text-[11px] sm:text-xs text-[#111318]">Scheduling</span>
          </div>
          <span className="font-mono-tech text-[9px] text-[#717786]">Module</span>
        </motion.div>

        <motion.div
          style={{ x: brX, y: brY }}
          className="absolute right-0 bottom-1.5 sm:bottom-3 w-[104px] sm:w-[132px] rounded-xl bg-white border border-[#E4E4DF] p-2 sm:p-3 shadow-xs"
        >
          <div className="flex items-center gap-1.5 mb-0.5 sm:mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
            <span className="font-display font-bold text-[11px] sm:text-xs text-[#111318]">Reporting</span>
          </div>
          <span className="font-mono-tech text-[9px] text-[#717786]">Module</span>
        </motion.div>
      </div>
    </div>
  )
}

/* ── 03. MACHINE LEARNING: Data → Training → Prediction → Output ── */
function MlScrollVisual({ progress }: VisualProps) {
  const curveLength = useTransform(progress, [0.15, 0.78], [0, 1])
  const bar1 = useTransform(progress, [0.05, 0.35], [0, 1])
  const bar2 = useTransform(progress, [0.28, 0.62], [0, 1])
  const bar3 = useTransform(progress, [0.52, 0.85], [0, 1])
  const outOpacity = useTransform(progress, [0.68, 0.98], [0.25, 1])
  const outY = useTransform(progress, [0.68, 0.98], [10, 0])

  const steps = [
    { label: "Data Ingestion", scale: bar1 },
    { label: "Model Training", scale: bar2 },
    { label: "Prediction Serving", scale: bar3 },
  ]

  return (
    <div className="rounded-2xl border border-[#D8D8D2] bg-white p-5 sm:p-7 space-y-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E4E4DF]">
        <span className="eyebrow-mono">ML Pipeline Flow</span>
        <span className="font-mono-tech text-[10px] text-[#717786]">Data → Train → Predict → Output</span>
      </div>

      {/* Training Loss Curve */}
      <div className="rounded-xl bg-[#F6F5F1] border border-[#E4E4DF] p-3.5">
        <div className="flex items-center justify-between mb-1.5 font-mono-tech text-[9px] uppercase tracking-wider text-[#717786]">
          <span>Training Convergence</span>
          <span className="text-[#2563EB]">Loss Decreasing</span>
        </div>
        <svg viewBox="0 0 320 68" className="w-full h-14 overflow-visible" fill="none" aria-hidden="true">
          <line x1="0" y1="60" x2="320" y2="60" stroke="#DCE0E8" strokeWidth="1" />
          <line x1="0" y1="30" x2="320" y2="30" stroke="#E4E4DF" strokeWidth="1" strokeDasharray="3 3" />
          <motion.path
            d="M4 10 C42 12, 62 42, 118 46 C172 50, 214 54, 316 56"
            stroke="#2563EB"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ pathLength: curveLength }}
          />
          <motion.circle
            cx="316"
            cy="56"
            r="4"
            fill="#2563EB"
            style={{ opacity: outOpacity }}
          />
        </svg>
      </div>

      {/* Pipeline Progress Bars */}
      <div className="space-y-2.5">
        {steps.map((s) => (
          <div key={s.label} className="rounded-lg bg-[#FAF9F6] border border-[#E4E4DF] px-3 py-2">
            <div className="flex items-center justify-between text-xs font-display font-semibold text-[#111318] mb-1.5">
              <span>{s.label}</span>
              <span className="font-mono-tech text-[9px] text-[#2563EB]">Active</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#E4E4DF] overflow-hidden">
              <motion.div
                style={{ scaleX: s.scale, transformOrigin: "left" }}
                className="h-full rounded-full bg-[#2563EB]"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Output Generation Card */}
      <motion.div
        style={{ opacity: outOpacity, y: outY }}
        className="rounded-xl bg-[#111318] text-white px-4 py-3 flex items-center justify-between"
      >
        <div className="flex items-center gap-2.5">
          <Cpu size={16} className="text-[#93C5FD]" />
          <div>
            <div className="font-mono-tech text-[9px] uppercase tracking-wider text-white/65">
              Output Generation
            </div>
            <div className="font-display font-bold text-xs">Automated Decision Ready</div>
          </div>
        </div>
        <Check size={16} className="text-emerald-400" />
      </motion.div>
    </div>
  )
}

/* ── 04. UI/UX DESIGN & BRANDING: Wireframe → Palette → Type → Final ── */
function DesignScrollVisual({ progress }: VisualProps) {
  const swatchY = useTransform(progress, [0.1, 0.45], [14, 0])
  const swatchOpacity = useTransform(progress, [0.1, 0.45], [0.2, 1])
  const typeOpacity = useTransform(progress, [0.3, 0.65], [0.15, 1])
  const typeX = useTransform(progress, [0.3, 0.65], [-12, 0])
  const finalOpacity = useTransform(progress, [0.55, 0.92], [0.15, 1])
  const finalScale = useTransform(progress, [0.55, 0.92], [0.95, 1])
  const finalY = useTransform(progress, [0.55, 0.92], [12, 0])

  const palette = ["#F6F5F1", "#FFFFFF", "#2563EB", "#0EA5E9", "#111318"]

  return (
    <div className="rounded-2xl border border-[#D8D8D2] bg-[#F6F5F1] p-5 sm:p-7 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-[#E4E4DF]">
        <span className="eyebrow-mono">Brand &amp; Interface System</span>
        <span className="font-mono-tech text-[10px] text-[#717786]">Tokens → UI</span>
      </div>

      {/* Palette Swatches */}
      <motion.div
        style={{ y: swatchY, opacity: swatchOpacity }}
        className="grid grid-cols-5 gap-2"
      >
        {palette.map((hex) => (
          <div key={hex} className="space-y-1">
            <div className="h-11 rounded-lg border border-[#D8D8D2] shadow-2xs" style={{ background: hex }} />
            <div className="font-mono-tech text-[9px] text-center text-[#717786]">{hex}</div>
          </div>
        ))}
      </motion.div>

      {/* Typography Token Block */}
      <motion.div
        style={{ opacity: typeOpacity, x: typeX }}
        className="rounded-xl bg-white border border-[#E4E4DF] px-4 py-3 flex items-center justify-between"
      >
        <div>
          <div className="font-display font-bold text-2xl text-[#111318] leading-none">Aa Bb Cc</div>
          <div className="font-mono-tech text-[10px] text-[#717786] mt-1">
            Typography · Scale · Hierarchy
          </div>
        </div>
        <Layers size={18} className="text-[#2563EB]" />
      </motion.div>

      {/* Finished Design Component */}
      <motion.div
        style={{ opacity: finalOpacity, scale: finalScale, y: finalY }}
        className="rounded-xl bg-white border border-[#2563EB]/30 p-4 shadow-[0_14px_30px_rgba(37,99,235,0.12)] flex items-center justify-between gap-3"
      >
        <div className="space-y-1">
          <div className="font-mono-tech text-[9px] uppercase tracking-wider text-[#2563EB]">
            Final Design Component
          </div>
          <div className="font-display font-bold text-sm text-[#111318]">
            Cohesive Product Identity
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-[#2563EB] px-3.5 py-1.5 font-display text-[11px] font-semibold text-white">
          Shipped UI
        </span>
      </motion.div>
    </div>
  )
}

/* ── 05. AI & DATA SCIENCE: Raw Data → Analytics → Insights → AI Output ── */
function AiDataScrollVisual({ progress }: VisualProps) {
  const rawOpacity = useTransform(progress, [0, 0.35, 0.65], [1, 0.75, 0.45])
  const trendLength = useTransform(progress, [0.35, 0.8], [0, 1])
  const insightOpacity = useTransform(progress, [0.62, 0.95], [0.2, 1])
  const insightY = useTransform(progress, [0.62, 0.95], [12, 0])

  const bars = [38, 62, 48, 82, 68, 96, 84]
  const bar0 = useTransform(progress, [0.1, 0.45], [0.15, 1])
  const bar1 = useTransform(progress, [0.18, 0.52], [0.15, 1])
  const bar2 = useTransform(progress, [0.24, 0.58], [0.15, 1])
  const bar3 = useTransform(progress, [0.3, 0.64], [0.15, 1])
  const bar4 = useTransform(progress, [0.36, 0.7], [0.15, 1])
  const bar5 = useTransform(progress, [0.42, 0.76], [0.15, 1])
  const bar6 = useTransform(progress, [0.48, 0.82], [0.15, 1])
  const barScales = [bar0, bar1, bar2, bar3, bar4, bar5, bar6]

  return (
    <div className="rounded-2xl border border-[#D8D8D2] bg-[#F6F5F1] p-5 sm:p-7 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-[#E4E4DF]">
        <span className="font-mono-tech text-[11px] text-[#2563EB]">AI &amp; DATA INTELLIGENCE</span>
        <span className="font-mono-tech text-[10px] text-[#717786]">Raw → Analytics → AI</span>
      </div>

      {/* Raw Input Strip */}
      <motion.div
        style={{ opacity: rawOpacity }}
        className="grid grid-cols-3 gap-2 font-mono-tech text-[9px] text-[#525866]"
      >
        <div className="rounded-lg bg-white border border-[#E4E4DF] px-2.5 py-2 truncate">SRC: Operations</div>
        <div className="rounded-lg bg-white border border-[#E4E4DF] px-2.5 py-2 truncate">SRC: Analytics</div>
        <div className="rounded-lg bg-white border border-[#E4E4DF] px-2.5 py-2 truncate">SRC: Events</div>
      </motion.div>

      {/* Analytical Bars + Drawing Trend Line */}
      <div className="relative rounded-xl bg-white border border-[#E4E4DF] p-4 h-[126px] flex items-end gap-2">
        {bars.map((heightPct, idx) => (
          <motion.div
            key={idx}
            style={{
              height: `${heightPct}%`,
              scaleY: barScales[idx],
              transformOrigin: "bottom",
              background: idx === 5 ? "#1D4ED8" : idx >= 3 ? "#2563EB" : "#CBD5E1",
            }}
            className="flex-1 rounded-t-md"
          />
        ))}
        <svg
          viewBox="0 0 280 90"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-3 bottom-4"
        >
          <motion.path
            d="M8 62 L52 38 L94 50 L138 22 L182 32 L226 10 L270 18"
            stroke="#111318"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: trendLength }}
          />
        </svg>
      </div>

      {/* AI Generated Insight Output */}
      <motion.div
        style={{ opacity: insightOpacity, y: insightY }}
        className="rounded-xl bg-[#EEF3FB] border border-[#2563EB]/25 px-4 py-3 flex items-start gap-2.5"
      >
        <Sparkles size={16} className="text-[#2563EB] shrink-0 mt-0.5" />
        <div className="text-xs leading-relaxed text-[#111318]">
          <strong className="font-display">AI Insight Ready:</strong> Raw records synthesized into executive dashboards and decision summaries.
        </div>
      </motion.div>
    </div>
  )
}

/* ── 06. AUTOMATION & DEVOPS: Commit → Build → Verify → Deploy ──── */
function DevopsScrollVisual({ progress }: VisualProps) {
  const railScale = useTransform(progress, [0.08, 0.88], [0, 1])
  const node0 = useTransform(progress, [0.05, 0.25], [0.45, 1])
  const node1 = useTransform(progress, [0.25, 0.45], [0.45, 1])
  const node2 = useTransform(progress, [0.45, 0.65], [0.45, 1])
  const node3 = useTransform(progress, [0.65, 0.88], [0.45, 1])
  const deployBg = useTransform(progress, [0.72, 0.92], ["#F6F5F1", "#111318"])
  const deployColor = useTransform(progress, [0.72, 0.92], ["#111318", "#FFFFFF"])
  const statusOpacity = useTransform(progress, [0.7, 0.95], [0.2, 1])

  const stages = [
    { label: "Commit", op: node0, note: "Git Push" },
    { label: "Build", op: node1, note: "Compile" },
    { label: "Verify", op: node2, note: "Tests Pass" },
  ]

  return (
    <div className="rounded-2xl border border-[#D8D8D2] bg-white p-5 sm:p-7 space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-[#E4E4DF]">
        <span className="eyebrow-mono">CI / CD Pipeline</span>
        <span className="font-mono-tech text-[10px] text-[#717786]">Automated Delivery</span>
      </div>

      {/* Horizontal Progress Rail */}
      <div className="space-y-3">
        <div className="relative h-1.5 w-full rounded-full bg-[#E4E4DF] overflow-hidden">
          <motion.div
            style={{ scaleX: railScale, transformOrigin: "left" }}
            className="h-full rounded-full bg-[#2563EB]"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {stages.map((s) => (
            <motion.div
              key={s.label}
              style={{ opacity: s.op }}
              className="rounded-xl border border-[#E4E4DF] bg-[#F6F5F1] p-3 text-center space-y-1"
            >
              <div className="font-display font-bold text-xs text-[#111318]">{s.label}</div>
              <div className="font-mono-tech text-[9px] text-[#525866]">{s.note}</div>
            </motion.div>
          ))}

          <motion.div
            style={{ opacity: node3, backgroundColor: deployBg, color: deployColor }}
            className="rounded-xl border border-[#111318]/20 p-3 text-center space-y-1"
          >
            <div className="font-display font-bold text-xs inline-flex items-center gap-1 justify-center">
              <Rocket size={12} />
              Deploy
            </div>
            <div className="font-mono-tech text-[9px] opacity-80">Production</div>
          </motion.div>
        </div>
      </div>

      {/* Live Pipeline Summary */}
      <motion.div
        style={{ opacity: statusOpacity }}
        className="rounded-xl bg-[#F6F5F1] border border-[#E4E4DF] px-4 py-3 flex items-center justify-between text-xs"
      >
        <span className="text-[#525866]">Checks passed · Zero-downtime rollout</span>
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold text-emerald-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          LIVE
        </span>
      </motion.div>
    </div>
  )
}

export function ScrollDrivenServiceVisual({
  service,
  progress,
}: {
  service: ServiceItem
  progress: MotionValue<number>
}) {
  switch (service.visualKind) {
    case "web":
      return <WebDevScrollVisual progress={progress} />
    case "erp":
      return <ErpScrollVisual progress={progress} />
    case "ml":
      return <MlScrollVisual progress={progress} />
    case "design":
      return <DesignScrollVisual progress={progress} />
    case "ai":
      return <AiDataScrollVisual progress={progress} />
    case "devops":
    default:
      return <DevopsScrollVisual progress={progress} />
  }
}
