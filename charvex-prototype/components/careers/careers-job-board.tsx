"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  Briefcase,
  ExternalLink,
  GraduationCap,
  MapPin,
  RotateCcw,
  Search,
} from "lucide-react"
import type { CareerDepartment, CareerPosition, EmploymentType } from "@/lib/careers-data"

interface CareersJobBoardProps {
  positions: CareerPosition[]
  departments: CareerDepartment[]
}

type CategoryTab = "all" | EmploymentType

export function CareersJobBoard({ positions, departments }: CareersJobBoardProps) {
  const prefersReduced = useReducedMotion()
  const [activeCategory, setActiveCategory] = useState<CategoryTab>("all")
  const [activeDepartment, setActiveDepartment] = useState<string>("All")
  const [searchQuery, setSearchQuery] = useState("")

  const fullTimeCount = useMemo(
    () => positions.filter((job) => job.employmentType === "full-time").length,
    [positions]
  )
  const internshipCount = useMemo(
    () => positions.filter((job) => job.employmentType === "internship").length,
    [positions]
  )

  const filteredPositions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return positions.filter((job) => {
      if (activeCategory !== "all" && job.employmentType !== activeCategory) {
        return false
      }
      if (activeDepartment !== "All" && job.department !== activeDepartment) {
        return false
      }
      if (!query) return true

      const haystack = [
        job.title,
        job.department,
        job.summary,
        job.employmentLabel,
        job.location,
        ...job.requiredSkills,
        ...job.preferredSkills,
      ]
        .join(" ")
        .toLowerCase()

      return haystack.includes(query)
    })
  }, [positions, activeCategory, activeDepartment, searchQuery])

  const hasFilters =
    activeCategory !== "all" || activeDepartment !== "All" || searchQuery.trim().length > 0

  const resetFilters = () => {
    setActiveCategory("all")
    setActiveDepartment("All")
    setSearchQuery("")
  }

  const tabs: Array<{ id: CategoryTab; label: string; count: number }> = [
    { id: "all", label: "All Opportunities", count: positions.length },
    { id: "full-time", label: "Full-Time", count: fullTimeCount },
    { id: "internship", label: "Internships", count: internshipCount },
  ]

  return (
    <section
      id="open-positions"
      aria-labelledby="open-positions-heading"
      className="w-full bg-[#F6F5F1] grid-blueprint py-20 sm:py-28 border-b border-[#E4E4DF]"
    >
      <div className="frame-full space-y-10">
        {/* Heading & External Internship Portal shortcut */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E4E4DF] pb-8">
          <div className="space-y-2.5">
            <div className="eyebrow-mono">02 / Open Opportunities</div>
            <h2
              id="open-positions-heading"
              className="font-display font-bold text-3xl sm:text-5xl text-[#111318] tracking-[-0.03em]"
            >
              Find your next role.
            </h2>
            <p className="text-sm sm:text-base text-[#525866] max-w-2xl">
              Explore full-time openings and structured internship tracks at Charvex Global LLP. Select any position to review full details and submit your application.
            </p>
          </div>

          <a
            href="https://internships.charvexglobal.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-4 py-2.5 rounded-full bg-white border border-[#E4E4DF] text-xs font-display font-semibold text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
          >
            Internship Portal
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Animated Category Tabs + Search + Department Filters */}
        <div className="space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Job category"
              className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-white border border-[#E4E4DF] self-start"
            >
              {tabs.map((tab) => {
                const active = activeCategory === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`relative px-4 py-2 rounded-xl font-display text-xs sm:text-sm font-semibold transition-colors ${
                      active ? "text-white" : "text-[#525866] hover:text-[#111318]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="careers-category-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 32 }
                        }
                        className="absolute inset-0 rounded-xl bg-[#111318]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      {tab.label}
                      <span
                        className={`font-mono-tech text-[10px] px-1.5 py-0.5 rounded-md ${
                          active ? "bg-white/15 text-white" : "bg-[#F6F5F1] text-[#525866]"
                        }`}
                      >
                        {tab.count}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:max-w-md">
              <Search
                className="w-4 h-4 text-[#717786] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search by title, department, or skill..."
                aria-label="Search open positions"
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#E4E4DF] text-sm text-[#111318] placeholder:text-[#717786] focus:outline-none focus:border-[#2563EB] transition-colors"
              />
            </div>
          </div>

          {/* Department Filters + Reset */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {["All", ...departments].map((dept) => {
                const active = activeDepartment === dept
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setActiveDepartment(dept)}
                    className={`px-3.5 py-1.5 rounded-full font-display text-xs font-medium border transition-colors ${
                      active
                        ? "bg-[#2563EB] text-white border-[#2563EB]"
                        : "bg-white text-[#525866] border-[#E4E4DF] hover:border-[#111318] hover:text-[#111318]"
                    }`}
                  >
                    {dept}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs text-[#717786]">
                Showing {filteredPositions.length} of {positions.length}
              </span>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E4E4DF] text-xs font-medium text-[#111318] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Job Cards Grid */}
        {filteredPositions.length === 0 ? (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl bg-white border border-[#E4E4DF] p-12 text-center space-y-4"
          >
            <div className="font-display font-bold text-xl text-[#111318]">
              No matching positions found
            </div>
            <p className="text-sm text-[#525866] max-w-md mx-auto">
              Try adjusting your search keywords or switching category and department filters to view all currently open roles and internships.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="cta-pill-dark inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Show All Opportunities
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredPositions.map((job, index) => {
                const isFullTime = job.employmentType === "full-time"
                return (
                  <motion.article
                    key={job.id}
                    layout={!prefersReduced}
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{
                      duration: 0.35,
                      delay: prefersReduced ? 0 : Math.min(index * 0.04, 0.2),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex flex-col justify-between rounded-3xl bg-white border border-[#E4E4DF] p-6 sm:p-7 shadow-[0_10px_28px_rgba(17,19,24,0.04)] hover:border-[#2563EB]/45 hover:shadow-[0_22px_50px_rgba(17,19,24,0.09)] hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono-tech text-[10px] uppercase tracking-[0.12em] font-medium ${
                            isFullTime
                              ? "bg-[#111318] text-white"
                              : "bg-[#EEF3FB] text-[#2563EB]"
                          }`}
                        >
                          {isFullTime ? (
                            <Briefcase className="w-3 h-3" />
                          ) : (
                            <GraduationCap className="w-3 h-3" />
                          )}
                          {job.employmentLabel}
                        </span>
                        <span className="font-mono-tech text-[11px] text-[#717786]">
                          {job.department}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111318] tracking-[-0.02em] group-hover:text-[#2563EB] transition-colors">
                          <Link href={`/careers/${job.slug}`} className="focus:outline-none">
                            {job.title}
                          </Link>
                        </h3>
                        <dl className="mt-3 pt-3 border-t border-[#E4E4DF] space-y-1.5 text-xs sm:text-sm">
                          <div className="flex items-center justify-between gap-4">
                            <dt className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#717786]">
                              Location
                            </dt>
                            <dd className="font-medium text-[#111318] inline-flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                              {job.location}
                            </dd>
                          </div>
                          <div className="flex items-center justify-between gap-4">
                            <dt className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#717786]">
                              Employment Type
                            </dt>
                            <dd className="font-medium text-[#111318]">{job.employmentLabel}</dd>
                          </div>
                          <div className="flex items-center justify-between gap-4">
                            <dt className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#717786]">
                              Department
                            </dt>
                            <dd className="font-medium text-[#111318] text-right">{job.department}</dd>
                          </div>
                          <div className="flex items-center justify-between gap-4">
                            <dt className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#717786]">
                              Experience
                            </dt>
                            <dd className="font-medium text-[#111318] text-right">{job.experience}</dd>
                          </div>
                        </dl>
                      </div>

                      <p className="text-sm text-[#525866] leading-relaxed">
                        {job.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {job.requiredSkills.slice(0, 5).map((skill) => (
                          <span
                            key={skill}
                            className="font-mono-tech text-[10px] px-2.5 py-1 rounded-md bg-[#F6F5F1] border border-[#E4E4DF] text-[#525866]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-6 border-t border-[#E4E4DF]">
                      <Link
                        href={`/careers/${job.slug}`}
                        className="inline-flex items-center gap-1.5 font-display text-xs sm:text-sm font-semibold text-[#111318] hover:text-[#2563EB] transition-colors"
                      >
                        View Details
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>

                      <Link
                        href={`/careers/${job.slug}/apply`}
                        className="cta-pill-dark"
                        style={{ padding: "0.6rem 1.2rem", fontSize: "0.8rem" }}
                      >
                        Apply Now
                      </Link>
                    </div>
                  </motion.article>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  )
}
