"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { MaskHeading, Reveal } from "./motion-primitives"

/** Drop the founder's real recording at public/audio/founder-message.mp3 */
const AUDIO_SRC = "/audio/founder-message.mp3"
const BAR_COUNT = 56

// Fixed, deterministic bar heights (no Math.random, so server and client always match).
const BAR_HEIGHTS = Array.from({ length: BAR_COUNT }, (_, i) =>
  (0.3 + 0.7 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.53 + 1))).toFixed(3)
)

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00"
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, "0")}`
}

type Status = "loading" | "ready" | "unavailable"

function Waveform({ className }: { className?: string }) {
  return (
    <div className={`wave-bars ${className ?? ""}`} aria-hidden="true">
      {BAR_HEIGHTS.map((h, i) => (
        <span key={i} className="wave-bar" style={{ "--h": h, "--i": i } as React.CSSProperties} />
      ))}
    </div>
  )
}

export function FounderVoice() {
  const [mounted, setMounted] = useState(false)
  const [status, setStatus] = useState<Status>("loading")
  const [playing, setPlaying] = useState(false)

  const audioRef = useRef<HTMLAudioElement>(null)
  const rangeRef = useRef<HTMLInputElement>(null)
  const barFillRef = useRef<HTMLDivElement>(null)
  const waveFillRef = useRef<HTMLDivElement>(null)
  const currentRef = useRef<HTMLSpanElement>(null)
  const durationRef = useRef<HTMLSpanElement>(null)
  const rafRef = useRef(0)

  // The <audio> element is created after hydration so its load/error events are never missed.
  useEffect(() => setMounted(true), [])

  /** Updates the progress bar, waveform fill and clock directly in the DOM: no React re-render per frame. */
  const paint = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    const duration = audio.duration
    const progress = duration > 0 ? Math.min(1, audio.currentTime / duration) : 0
    if (barFillRef.current) barFillRef.current.style.transform = `scaleX(${progress})`
    if (waveFillRef.current) waveFillRef.current.style.clipPath = `inset(0 ${(1 - progress) * 100}% 0 0)`
    if (currentRef.current) currentRef.current.textContent = formatTime(audio.currentTime)
    if (rangeRef.current) rangeRef.current.value = String(audio.currentTime)
  }, [])

  const stopLoop = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = 0
  }, [])

  const startLoop = useCallback(() => {
    stopLoop()
    const tick = () => {
      paint()
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [paint, stopLoop])

  useEffect(() => stopLoop, [stopLoop])

  const onLoadedMetadata = () => {
    const audio = audioRef.current
    if (!audio) return
    if (durationRef.current) durationRef.current.textContent = formatTime(audio.duration)
    if (rangeRef.current) rangeRef.current.max = String(audio.duration)
    setStatus("ready")
  }

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio || status === "unavailable") return
    if (audio.paused) {
      try {
        await audio.play()
      } catch {
        // A rejected play() with a media error means the file is missing or unreadable.
        if (audio.error) setStatus("unavailable")
      }
    } else {
      audio.pause()
    }
  }

  const onSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = Number(e.target.value)
    paint()
  }

  const unavailable = status === "unavailable"

  return (
    <section
      aria-label="A message from our founder"
      className="w-full border-b border-[#E4E4DF] bg-[#F6F5F1] py-20 sm:py-24"
    >
      <div className="frame-full grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-5 lg:col-span-5">
          <Reveal y={8}>
            <div className="eyebrow-mono">A Message from Our Founder</div>
          </Reveal>
          <MaskHeading as="h2" delay={0.05} className="display-section text-[#111318]">
            Hear it from our Founder.
          </MaskHeading>
          <Reveal delay={0.15} y={14}>
            <p className="max-w-md text-base leading-relaxed text-[#525866] sm:text-[1.0625rem]">
              A personal message sharing the vision, values and journey behind Charvex Global.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.2} y={22}>
            <div
              data-playing={playing}
              className="rounded-2xl border border-[#E4E4DF] bg-white p-6 transition-colors duration-300 hover:border-[#2563EB]/40 sm:p-8"
            >
              {mounted && (
                <audio
                  ref={audioRef}
                  src={AUDIO_SRC}
                  preload="metadata"
                  onLoadedMetadata={onLoadedMetadata}
                  onError={() => setStatus("unavailable")}
                  onPlay={() => {
                    setPlaying(true)
                    startLoop()
                  }}
                  onPause={() => {
                    setPlaying(false)
                    stopLoop()
                    paint()
                  }}
                  onEnded={() => {
                    setPlaying(false)
                    stopLoop()
                    paint()
                  }}
                  onSeeked={paint}
                />
              )}

              <div className="mb-6 flex items-center justify-between gap-3">
                <span className="eyebrow-mono">Founder&rsquo;s voice message</span>
                <span className="font-mono-tech text-xs text-[#717786]" role="status">
                  {unavailable ? "Not available yet" : playing ? "Playing" : "Ready to play"}
                </span>
              </div>

              <div className="flex items-center gap-5 sm:gap-6">
                <button
                  type="button"
                  onClick={toggle}
                  disabled={unavailable || !mounted}
                  aria-label={playing ? "Pause founder message" : "Play founder message"}
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#111318] text-white transition-[background-color,transform] duration-300 hover:bg-[#2563EB] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#111318] sm:h-16 sm:w-16"
                >
                  {playing ? <Pause size={22} aria-hidden="true" /> : <Play size={22} className="translate-x-0.5" aria-hidden="true" />}
                </button>

                {/* Waveform doubles as the seek control: an invisible range input sits on top of it. */}
                <div className="relative h-16 min-w-0 flex-1 rounded-lg [&:has(input:focus-visible)]:ring-2 [&:has(input:focus-visible)]:ring-[#2563EB]/50">
                  <Waveform className="absolute inset-0 text-[#D8D8D2]" />
                  <div
                    ref={waveFillRef}
                    className="absolute inset-0 text-[#2563EB]"
                    style={{ clipPath: "inset(0 100% 0 0)" }}
                    aria-hidden="true"
                  >
                    <Waveform className="h-full" />
                  </div>
                  <input
                    ref={rangeRef}
                    type="range"
                    min={0}
                    max={1}
                    step="any"
                    defaultValue={0}
                    onChange={onSeek}
                    disabled={status !== "ready"}
                    aria-label="Seek through the founder message"
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="mt-6">
                <div className="h-1 overflow-hidden rounded-full bg-[#E4E4DF]" aria-hidden="true">
                  <div
                    ref={barFillRef}
                    className="h-full origin-left rounded-full bg-[#2563EB]"
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>
                <div className="mt-2.5 flex justify-between font-mono-tech text-xs tabular-nums text-[#717786]">
                  <span ref={currentRef}>0:00</span>
                  <span ref={durationRef}>–:––</span>
                </div>
              </div>

              {unavailable && (
                <p className="mt-5 text-sm leading-relaxed text-[#525866]">
                  The founder&rsquo;s voice message is not available right now. Please check back soon.
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
