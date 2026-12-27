import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { getCareerBySlug, getOpenCareers } from "@/lib/careers-data"
import { buildBreadcrumbSchema, createPageMetadata } from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"
import { CareersApplicationForm } from "@/components/careers/careers-application-form"

interface ApplyPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getOpenCareers().map((job) => ({ slug: job.slug }))
}

export async function generateMetadata({
  params,
}: ApplyPageProps): Promise<Metadata> {
  const { slug } = await params
  const job = getCareerBySlug(slug)

  if (!job) {
    return createPageMetadata({
      title: "Application Unavailable",
      description: "The requested position is no longer accepting applications.",
      path: `/careers/${slug}/apply`,
    })
  }

  return createPageMetadata({
    title: `Apply — ${job.title}`,
    description: `Submit your multi-step application and resume for ${job.title} at Charvex Global LLP in Bengaluru.`,
    path: `/careers/${job.slug}/apply`,
  })
}

export default async function CareerApplyPage({ params }: ApplyPageProps) {
  const { slug } = await params
  const job = getCareerBySlug(slug)

  if (!job) {
    notFound()
  }

  return (
    <main className="w-full min-h-screen bg-[#F6F5F1] grid-blueprint pt-28 sm:pt-32 pb-20 sm:pb-28">
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
          { name: job.title, path: `/careers/${job.slug}` },
          { name: "Apply", path: `/careers/${job.slug}/apply` },
        ])}
      />

      <div className="frame-full max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/careers/${job.slug}`}
            className="inline-flex items-center gap-2 font-display text-xs sm:text-sm font-semibold text-[#525866] hover:text-[#111318] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {job.title}
          </Link>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#717786]">
            Charvex Recruitment Portal
          </span>
        </div>

        <CareersApplicationForm job={job} />
      </div>
    </main>
  )
}
