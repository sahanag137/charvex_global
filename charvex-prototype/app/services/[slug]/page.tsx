import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from "lucide-react"
import { brandAssets, clientProjects, servicesList } from "@/lib/charvex-source"
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
  createPageMetadata,
  getRelatedServices,
} from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"
import { Reveal, Stagger, StaggerItem } from "@/components/motion-primitives"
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

  const relatedServices = getRelatedServices(service.id)
  const featuredProjects = clientProjects.slice(0, 3)

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.id}` },
  ])
  const serviceSchema = buildServiceSchema(service)

  return (
    <main className="w-full min-h-screen bg-[#F6F5F1] text-[#111318]">
      <StructuredData data={[breadcrumbSchema, serviceSchema]} />

      {/* Header & Service Overview */}
      <section className="w-full pt-32 sm:pt-36 pb-16 sm:pb-24 bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF]">
        <div className="frame-full space-y-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono-tech text-xs text-[#525866]">
            <Link href="/" className="hover:text-[#111318] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-[#111318] transition-colors">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#2563EB] font-medium">{service.title}</span>
          </nav>

          <Reveal className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E4E4DF] font-mono-tech text-xs uppercase tracking-[0.14em] text-[#2563EB]">
              <span>Service {service.index}</span>
              <span>·</span>
              <span>{brandAssets.legalName}</span>
            </div>

            <h1 className="font-display font-bold text-[#111318] tracking-[-0.03em] leading-[1.06] text-4xl sm:text-5xl lg:text-6xl">
              {service.title}
            </h1>

            <p className="font-display text-xl sm:text-2xl font-semibold text-[#111318] leading-snug">
              {service.headline}
            </p>

            <p className="text-base sm:text-lg text-[#525866] leading-relaxed max-w-3xl">
              {service.seoDescription}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="cta-pill-dark group"
              >
                Discuss {service.title}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="cta-pill-outline"
              >
                <ArrowLeft className="w-4 h-4" />
                All Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Capabilities, Stack & Engineering Approach */}
      <section className="w-full py-16 sm:py-24 bg-[#F6F5F1] border-b border-[#E4E4DF]">
        <div className="frame-full grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <Reveal className="bg-white rounded-3xl border border-[#E4E4DF] p-8 sm:p-10 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111318] tracking-[-0.02em]">
                How We Deliver {service.title}
              </h2>
              {service.overviewParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-[#525866] text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal className="bg-white rounded-3xl border border-[#E4E4DF] p-8 sm:p-10 space-y-6">
              <h2 className="font-display text-2xl font-bold text-[#111318] tracking-[-0.02em]">
                Key Deliverables &amp; Use Cases
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#717786] mb-3">
                    Core Capabilities
                  </h3>
                  <ul className="space-y-3">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#111318] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#717786] mb-3">
                    Practical Applications
                  </h3>
                  <ul className="space-y-3">
                    {service.useCases.map((useCase) => (
                      <li key={useCase} className="flex items-start gap-2.5 text-sm text-[#525866] leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0 mt-2" />
                        <span>{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-5 space-y-8">
            <Reveal className="bg-white rounded-3xl border border-[#E4E4DF] p-8 space-y-5">
              <div className="flex items-center gap-2 text-[#2563EB]">
                <Layers className="w-5 h-5" />
                <h2 className="font-display text-xl font-bold text-[#111318]">
                  Technology Stack &amp; Focus
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-[#F6F5F1] border border-[#E4E4DF] font-mono-tech text-xs text-[#111318]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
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
            </Reveal>

            <Reveal className="bg-white rounded-3xl border border-[#E4E4DF] p-8 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#111318]">
                Selected Delivered Work
              </h2>
              <p className="text-sm text-[#525866]">
                Explore real client platforms and websites delivered by Charvex Global LLP.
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
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="w-full py-16 sm:py-20 bg-[var(--surface-primary)] border-b border-[#E4E4DF]">
        <div className="frame-full max-w-4xl space-y-8">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111318] tracking-[-0.02em]">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Stagger stagger={0.08} className="grid gap-4">
            {service.faqs.map((faq) => (
              <StaggerItem key={faq.question}>
                <article className="rounded-2xl border border-[#E4E4DF] bg-[var(--surface-card)] p-6 space-y-2">
                  <h3 className="font-display font-semibold text-lg text-[#111318]">
                    {faq.question}
                  </h3>
                  <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
                    {faq.answer}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Related Services Internal Links */}
      <section className="w-full py-16 sm:py-20 bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF]">
        <div className="frame-full space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111318] tracking-[-0.02em]">
              Explore More Capabilities
            </h2>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#111318] hover:text-[#2563EB]"
            >
              View Service Overview
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedServices.map((item) => (
              <Link
                key={item.id}
                href={`/services/${item.id}`}
                className="group rounded-2xl border border-[#E4E4DF] bg-white p-6 space-y-3 hover:border-[#2563EB] transition-colors"
              >
                <span className="font-mono-tech text-xs text-[#2563EB]">{item.index}</span>
                <h3 className="font-display font-bold text-xl text-[#111318] group-hover:text-[#2563EB] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#525866] leading-relaxed">{item.description}</p>
                <span className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-[#111318] group-hover:text-[#2563EB] pt-1">
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand tone="page" />
    </main>
  )
}
