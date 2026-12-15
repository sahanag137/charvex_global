"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ArrowRight, Quote } from "lucide-react"
import { SectionContainer, SectionHeading } from "./ui-primitives"
import { testimonialsData } from "@/lib/company-data"

export function TestimonialsSection() {
  const [page, setPage] = useState(0)
  const pageSize = 3
  const totalPages = Math.ceil(testimonialsData.length / pageSize)

  const currentItems = testimonialsData.slice(page * pageSize, page * pageSize + pageSize)

  const next = () => setPage((p) => (p + 1) % totalPages)
  const prev = () => setPage((p) => (p - 1 + totalPages) % totalPages)

  return (
    <SectionContainer bg="primary" id="testimonials">
      <div className="container-main">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Client Voices"
            title="Verified feedback from partners we serve"
            subtitle="Authentic perspectives shared by Charvex Global clients across technology, education, and corporate engagements."
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonials"
              className="w-11 h-11 rounded-full border border-[#E3DED5] bg-white flex items-center justify-center text-[#252421] hover:border-[#C87549] hover:text-[#C87549] transition-colors"
              data-cursor="button"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonials"
              className="w-11 h-11 rounded-full border border-[#E3DED5] bg-white flex items-center justify-center text-[#252421] hover:border-[#C87549] hover:text-[#C87549] transition-colors"
              data-cursor="button"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -55) next()
              else if (info.offset.x > 55) prev()
            }}
            className="grid grid-cols-1 md:grid-cols-3 cursor-grab active:cursor-grabbing"
            style={{ gap: "clamp(1rem, 2vw, 1.5rem)" }}
            data-cursor="drag"
          >
            {currentItems.map((item) => (
              <blockquote
                key={item.name}
                className="card-premium p-7 flex flex-col justify-between"
                style={{ minHeight: "220px" }}
              >
                <div>
                  <Quote size={24} style={{ color: "#C87549", opacity: 0.55, marginBottom: "1rem" }} />
                  <p
                    className="font-editorial"
                    style={{
                      fontSize: "1.0625rem",
                      lineHeight: 1.65,
                      color: "#252421",
                      fontWeight: 500,
                    }}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="pt-5 mt-6 border-t border-[#EDE8E0]">
                  <div className="font-heading font-bold text-sm text-[#252421]">{item.name}</div>
                  <div className="text-xs text-[#74716B] mt-0.5">{item.context}</div>
                </footer>
              </blockquote>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setPage(i)}
              aria-label={`Show testimonial group ${i + 1}`}
              className="h-2 rounded-full transition-all"
              style={{
                width: page === i ? "28px" : "8px",
                background: page === i ? "#C87549" : "#D9D2C7",
              }}
            />
          ))}
        </div>
      </div>
    </SectionContainer>
  )
}
