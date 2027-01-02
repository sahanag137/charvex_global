import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CheckCircle2, Layers } from "lucide-react"
import { brandAssets, clientProjects, servicesList } from "@/lib/charvex-source"
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
  createPageMetadata,
} from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"
import {
  ServiceBackLink,
  ServiceHeroMotion,
  ServiceReadingProgress,
  ServiceRevealCard,
  ServiceStaggerItem,
  ServiceStaggerList,
} from "@/components/service-detail-motion"
import { FinalCtaBand } from "@/components/home-sections"

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return servicesList.map((service) => ({ slug: service.id }))
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const service = servicesList.find((item) => item.id === slug)

  if (!service) {
    return createPageMetadata({
      title: "Service Not Found",
      description: "The requested service page could not be found.",
      path: `/services/${slug}`,
    })
  }

  return createPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.id}`,
    keywords: service.keywords,
    useAbsoluteTitle: true,
  })
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params
  const service = servicesList.find((item) => item.id === slug)

  if (!service) {
    notFound()
  }

  const featuredProjects = clientProjects.slice(0, 3)

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.id}` },
  ])
  const serviceSchema = buildServiceSchema(service)

  return (
    <main className="w-full min-h-screen bg-[#F6F5F1] text-[#111318]">
      <ServiceReadingProgress />
      <StructuredData data={[breadcrumbSchema, serviceSchema]} />

      {/* Header & Service Overview */}
      <section className="w-full pt-28 sm:pt-32 pb-14 sm:pb-20 bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF] overflow-x-clip">
        <div className="frame-full space-y-6">
          <ServiceBackLink />

          <ServiceHeroMotion
            title={service.title}
            headline={service.headline}
            description={service.seoDescription}
          />
        </div>
      </section>

      {/* Capabilities, Stack & Engineering Approach */}
      <section className="w-full py-16 sm:py-24 bg-[#F6F5F1] border-b border-[#E4E4DF]">
        <div className="frame-full grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <ServiceRevealCard
              delay={0.04}
              liftOnHover
              className="bg-white rounded-3xl border border-[#E4E4DF] p-8 sm:p-10 space-y-5 shadow-[0_8px_24px_rgba(17,19,24,0.03)] transition-[border-color,box-shadow] duration-300 hover:border-[#2563EB]/30 hover:shadow-[0_18px_40px_rgba(17,19,24,0.07)]"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111318] tracking-[-0.02em]">
                How We Deliver {service.title}
              </h2>
              {service.overviewParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-[#525866] text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </ServiceRevealCard>

            <ServiceRevealCard
              delay={0.1}
              liftOnHover
              className="bg-white rounded-3xl border border-[#E4E4DF] p-8 sm:p-10 space-y-6 shadow-[0_8px_24px_rgba(17,19,24,0.03)] transition-[border-color,box-shadow] duration-300 hover:border-[#2563EB]/30 hover:shadow-[0_18px_40px_rgba(17,19,24,0.07)]"
            >
              <h2 className="font-display text-2xl font-bold text-[#111318] tracking-[-0.02em]">
                Key Deliverables &amp; Use Cases
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#717786] mb-3">
                    Core Capabilities
                  </h3>
                  <ServiceStaggerList className="space-y-3" stagger={0.055}>
                    {service.deliverables.map((item) => (
                      <ServiceStaggerItem
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#111318] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </ServiceStaggerItem>
                    ))}
                  </ServiceStaggerList>
                </div>
                <div>
                  <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#717786] mb-3">
                    Practical Applications
                  </h3>
                  <ServiceStaggerList className="space-y-3" stagger={0.055} delay={0.08}>
                    {service.useCases.map((useCase) => (
                      <ServiceStaggerItem
                        key={useCase}
                        className="flex items-start gap-2.5 text-sm text-[#525866] leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0 mt-2" />
                        <span>{useCase}</span>
                      </ServiceStaggerItem>
                    ))}
                  </ServiceStaggerList>
                </div>
              </div>
            </ServiceRevealCard>
          </div>

          <aside className="lg:col-span-5 space-y-8">
            <ServiceRevealCard
              delay={0.08}
              liftOnHover
              className="bg-white rounded-3xl border border-[#E4E4DF] p-8 space-y-5 shadow-[0_8px_24px_rgba(17,19,24,0.03)] transition-[border-color,box-shadow] duration-300 hover:border-[#2563EB]/30 hover:shadow-[0_18px_40px_rgba(17,19,24,0.07)]"
            >
              <div className="flex items-center gap-2 text-[#2563EB]">
                <Layers className="w-5 h-5" />
                <h2 className="font-display text-xl font-bold text-[#111318]">
                  Technology Stack &amp; Focus
                </h2>
              </div>
              <ServiceStaggerList className="flex flex-wrap gap-2" stagger={0.045}>
                {service.stack.map((tech) => (
                  <ServiceStaggerItem key={tech}>
                    <span className="inline-block px-3 py-1.5 rounded-lg bg-[#F6F5F1] border border-[#E4E4DF] font-mono-tech text-xs text-[#111318]">
                      {tech}
                    </span>
                  </ServiceStaggerItem>
                ))}
              </ServiceStaggerList>
              <div className="pt-4 border-t border-[#E4E4DF] space-y-2 text-sm text-[#525866]">
                <p>
                  <strong className="text-[#111318]">Location:</strong> {brandAssets.locationShort}
                </p>
                <p>
                  <strong className="text-[#111318]">Direct Contact:</strong>{" "}
                  <a href={`mailto:${brandAssets.emails.info}`} className="text-[#2563EB] hover:underline">
                    {brandAssets.emails.info}
                  </a>
                </p>
              </div>
            </ServiceRevealCard>

            <ServiceRevealCard
              delay={0.14}
              liftOnHover
              className="bg-white rounded-3xl border border-[#E4E4DF] p-8 space-y-5 shadow-[0_8px_24px_rgba(17,19,24,0.03)] transition-[border-color,box-shadow] duration-300 hover:border-[#2563EB]/30 hover:shadow-[0_18px_40px_rgba(17,19,24,0.07)]"
            >
              <h2 className="font-display text-xl font-bold text-[#111318]">
                Selected Delivered Work
              </h2>
              <p className="text-sm text-[#525866]">
                Explore real client platforms and websites delivered by Charvex Global.
              </p>
              <ul className="space-y-3">
                {featuredProjects.map((project) => (
                  <li key={project.slug} className="border-b border-[#E4E4DF] last:border-b-0 pb-3 last:pb-0">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display font-semibold text-sm text-[#111318]">
                        {project.name}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#717786]">
                        {project.category}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB] hover:underline"
              >
                Explore All Client Projects
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </ServiceRevealCard>
          </aside>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="w-full py-16 sm:py-20 bg-[var(--surface-primary)] border-b border-[#E4E4DF]">
        <div className="frame-full max-w-4xl space-y-8">
          <ServiceRevealCard>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111318] tracking-[-0.02em]">
              Frequently Asked Questions
            </h2>
          </ServiceRevealCard>
          <ServiceStaggerList stagger={0.075} className="grid gap-4">
            {service.faqs.map((faq) => (
              <ServiceStaggerItem key={faq.question}>
                <article className="rounded-2xl border border-[#E4E4DF] bg-[var(--surface-card)] p-6 space-y-2 shadow-[0_6px_18px_rgba(17,19,24,0.03)] transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:border-[#2563EB]/35 hover:shadow-[0_14px_30px_rgba(17,19,24,0.06)]">
                  <h3 className="font-display font-semibold text-lg text-[#111318]">
                    {faq.question}
                  </h3>
                  <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
                    {faq.answer}
                  </p>
                </article>
              </ServiceStaggerItem>
            ))}
          </ServiceStaggerList>
        </div>
      </section>

      <FinalCtaBand tone="page" />
    </main>
  )
}
