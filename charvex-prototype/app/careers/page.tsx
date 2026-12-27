import type { Metadata } from "next"
import { getCareerDepartments, getOpenCareers } from "@/lib/careers-data"
import { buildBreadcrumbSchema, createPageMetadata } from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"
import { CareersHero } from "@/components/careers/careers-hero"
import { CareersCulture } from "@/components/careers/careers-culture"
import { CareersJobBoard } from "@/components/careers/careers-job-board"
import { FinalCtaBand } from "@/components/home-sections"

export const metadata: Metadata = createPageMetadata({
  title: "Careers & Internships in Engineering, AI & Design",
  description:
    "Explore full-time opportunities and structured internship tracks at Charvex Global LLP in Bengaluru across Web Development, ERP Systems, Machine Learning, UI/UX Design, AI & Data Science, DevOps, and IoT.",
  path: "/careers",
  keywords: [
    "Charvex Global LLP Careers",
    "Data Scientist Jobs Bengaluru",
    "Software Engineering Internships",
    "AI and Machine Learning Internships",
    "UI/UX Design Internship Bengaluru",
  ],
})

export default function CareersPage() {
  const openPositions = getOpenCareers()
  const departments = getCareerDepartments()
  const fullTimeCount = openPositions.filter((job) => job.employmentType === "full-time").length
  const internshipCount = openPositions.filter((job) => job.employmentType === "internship").length

  return (
    <main className="w-full min-h-screen bg-[#F6F5F1]">
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />

      <CareersHero fullTimeCount={fullTimeCount} internshipCount={internshipCount} />
      <CareersCulture />
      <CareersJobBoard positions={openPositions} departments={departments} />
      <FinalCtaBand />
    </main>
  )
}
