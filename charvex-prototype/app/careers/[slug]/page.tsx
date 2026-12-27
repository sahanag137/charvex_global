import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from "lucide-react"
import {
  getCareerBySlug,
  getOpenCareers,
  getRelatedCareers,
} from "@/lib/careers-data"
import {
  buildBreadcrumbSchema,
  buildJobPostingSchema,
  createPageMetadata,
} from "@/lib/seo"
import { brandAssets } from "@/lib/charvex-source"
import { StructuredData } from "@/components/structured-data"
import { Reveal } from "@/components/motion-primitives"
import { FinalCtaBand } from "@/components/home-sections"

interface CareerDetailPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getOpenCareers().map((job) => ({ slug: job.slug }))
}

export async function generateMetadata({
  params,
}: CareerDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const job = getCareerBySlug(slug)

  if (!job) {
    return createPageMetadata({
      title: "Position Not Found",
      description: "The requested position could not be found or is no longer open.",
      path: `/careers/${slug}`,
    })
  }

  return createPageMetadata({
    title: `${job.title} — ${job.department}`,
    description: job.summary,
    path: `/careers/${job.slug}`,
    keywords: [job.title, job.department, ...job.requiredSkills, "Charvex Global LLP Careers"],
  })
}

export default async function CareerDetailPage({ params }: CareerDetailPageProps) {
  const { slug } = await params
  const job = getCareerBySlug(slug)

  if (!job) {
    notFound()
  }

  const related = getRelatedCareers(job.slug, 3)

  return (
    <main className="w-full min-h-screen bg-[#F6F5F1] text-[#111318]">
      <StructuredData
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Careers", path: "/careers" },
            { name: job.title, path: `/careers/${job.slug}` },
          ]),
          buildJobPostingSchema(job),
        ]}
      />

      {/* Role Header */}
      <section className="w-full pt-32 sm:pt-36 pb-14 sm:pb-20 bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF]">
        <div className="frame-full space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[#525866]"
          >
            <Link href="/" className="hover:text-[#111318] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/careers" className="hover:text-[#111318] transition-colors">
              Careers
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#2563EB] font-medium">{job.title}</span>
          </nav>

          <Reveal className="max-w-4xl space-y-5">
            <dl className="grid grid-cols-1 sm:grid-cols-2 max-w-2xl gap-x-8 gap-y-2.5 pt-2 pb-1 text-sm border-y border-[#E4E4DF] py-4">
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <dt className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#717786] min-w-[125px]">
                  Location
                </dt>
                <dd className="font-semibold text-[#111318]">{job.location}</dd>
              </div>
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <dt className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#717786] min-w-[125px]">
                  Employment Type
                </dt>
                <dd className="font-semibold text-[#111318]">{job.employmentLabel}</dd>
              </div>
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <dt className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#717786] min-w-[125px]">
                  Department
                </dt>
                <dd className="font-semibold text-[#111318]">{job.department}</dd>
              </div>
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <dt className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#717786] min-w-[125px]">
                  Experience
                </dt>
                <dd className="font-semibold text-[#111318]">{job.experience}</dd>
              </div>
            </dl>

            <h1 className="font-display font-bold text-[#111318] tracking-[-0.03em] leading-[1.06] text-4xl sm:text-5xl lg:text-6xl">
              {job.title}
            </h1>

            <p className="text-base sm:text-lg text-[#525866] leading-relaxed max-w-3xl">
              {job.overview}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link href={`/careers/${job.slug}/apply`} className="cta-pill-dark group">
                Apply Now
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/careers#open-positions" className="cta-pill-outline">
                <ArrowLeft className="w-4 h-4" />
                All Open Positions
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Details + Sticky Apply Sidebar */}
      <section className="w-full py-16 sm:py-24 bg-[#F6F5F1] border-b border-[#E4E4DF]">
        <div className="frame-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-8">
            <Reveal className="rounded-3xl bg-white border border-[#E4E4DF] p-7 sm:p-10 space-y-5">
              <h2 className="font-display font-bold text-2xl text-[#111318]">
                Key Responsibilities
              </h2>
              <ul className="space-y-3.5">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#525866] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="rounded-3xl bg-white border border-[#E4E4DF] p-7 sm:p-10 space-y-5">
              <h2 className="font-display font-bold text-2xl text-[#111318]">
                Qualifications
              </h2>
              <ul className="space-y-3.5">
                {job.qualifications.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#525866] leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0 mt-2.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="rounded-3xl bg-white border border-[#E4E4DF] p-7 sm:p-10 space-y-6">
              <div>
                <h2 className="font-display font-bold text-xl text-[#111318] mb-3">
                  Required Technical Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {job.requiredSkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-[#111318] text-white font-mono-tech text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {job.preferredSkills.length > 0 && (
                <div className="pt-4 border-t border-[#E4E4DF]">
                  <h2 className="font-display font-bold text-xl text-[#111318] mb-3">
                    Preferred Skills
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {job.preferredSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg bg-[#F6F5F1] border border-[#E4E4DF] text-[#525866] font-mono-tech text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </Reveal>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="rounded-3xl bg-white border border-[#E4E4DF] p-7 shadow-[0_14px_34px_rgba(17,19,24,0.06)] space-y-6">
              <div className="space-y-4 text-sm">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#2563EB]">
                  Role Summary · {job.id}
                </div>
                <dl className="divide-y divide-[#E4E4DF]">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#717786]">Location</dt>
                    <dd className="font-medium text-[#111318] text-right">{job.location}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#717786]">Employment Type</dt>
                    <dd className="font-medium text-[#111318] text-right">{job.employmentLabel}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#717786]">Department</dt>
                    <dd className="font-medium text-[#111318] text-right">{job.department}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#717786]">Experience</dt>
                    <dd className="font-medium text-[#111318] text-right">{job.experience}</dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-3">
                <Link
                  href={`/careers/${job.slug}/apply`}
                  className="cta-pill-dark w-full justify-center group"
                >
                  Apply Now
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                {job.externalPortalUrl && (
                  <a
                    href={job.externalPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-pill-outline w-full justify-center text-xs"
                  >
                    Open Internship Portal
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <p className="text-xs text-[#717786] leading-relaxed">
                Questions about this role? Contact{" "}
                <a href={`mailto:${brandAssets.emails.hr}`} className="text-[#2563EB] hover:underline">
                  {brandAssets.emails.hr}
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Positions */}
      <section className="w-full py-16 sm:py-20 bg-[var(--surface-primary)] border-b border-[#E4E4DF]">
        <div className="frame-full space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111318]">
              Explore More Opportunities
            </h2>
            <Link
              href="/careers#open-positions"
              className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB] hover:underline"
            >
              View All Roles
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/careers/${item.slug}`}
                className="group rounded-2xl border border-[#E4E4DF] bg-white p-6 space-y-3 hover:border-[#2563EB]/45 transition-colors"
              >
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#717786]">
                  {item.employmentLabel} · {item.department}
                </div>
                <h3 className="font-display font-bold text-lg text-[#111318] group-hover:text-[#2563EB] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#525866] leading-relaxed line-clamp-2">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand tone="page" />
    </main>
  )
}
