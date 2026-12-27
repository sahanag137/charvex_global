import type { Metadata } from "next"
import { brandAssets, servicesList, type ServiceItem } from "@/lib/charvex-source"
import type { CareerPosition } from "@/lib/careers-data"

export const DEFAULT_SITE_URL = "https://charvexglobal-charvex-prototype-silk.vercel.app"

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (!configured) {
    return DEFAULT_SITE_URL
  }
  return configured.replace(/\/+$/, "")
}

export function buildAbsoluteUrl(path = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  return `${getSiteUrl()}${normalizedPath === "/" ? "" : normalizedPath}`
}

export interface PageMetadataOptions {
  title: string
  description: string
  path: string
  keywords?: string[]
  useAbsoluteTitle?: boolean
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  useAbsoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = buildAbsoluteUrl(path)
  const ogTitle =
    useAbsoluteTitle || title.includes("Charvex Global")
      ? title
      : `${title} | ${brandAssets.legalName}`

  return {
    title: useAbsoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: ogTitle,
      description,
      url: canonicalUrl,
      siteName: brandAssets.legalName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: buildAbsoluteUrl(brandAssets.logoPath),
          alt: `${brandAssets.legalName} Official Logo`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [buildAbsoluteUrl(brandAssets.logoPath)],
    },
  }
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const siteUrl = getSiteUrl()

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: brandAssets.legalName,
    alternateName: "Charvex Global",
    url: siteUrl,
    logo: buildAbsoluteUrl(brandAssets.logoPath),
    email: brandAssets.emails.info,
    telephone: brandAssets.phones.companyRaw,
    foundingDate: "2025-05-02",
    address: {
      "@type": "PostalAddress",
      streetAddress: brandAssets.addressLines[0],
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560054",
      addressCountry: "IN",
    },
    sameAs: [
      brandAssets.socials.linkedin,
      brandAssets.socials.instagram,
      brandAssets.socials.youtube,
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: brandAssets.phones.companyRaw,
        email: brandAssets.emails.info,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English"],
      },
    ],
  }
}

export function buildWebsiteSchema(): Record<string, unknown> {
  const siteUrl = getSiteUrl()

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: brandAssets.legalName,
    description:
      "Charvex Global LLP delivers IT consulting, custom web development, ERP systems, UI/UX branding, AI & data science, and DevOps automation solutions from Bengaluru.",
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    inLanguage: "en-IN",
  }
}

export interface BreadcrumbItem {
  name: string
  path: string
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  }
}

export function buildServiceSchema(service: ServiceItem): Record<string, unknown> {
  const siteUrl = getSiteUrl()
  const serviceUrl = buildAbsoluteUrl(`/services/${service.id}`)

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription || service.description,
    url: serviceUrl,
    provider: {
      "@id": `${siteUrl}/#organization`,
    },
    areaServed: [
      {
        "@type": "City",
        name: "Bengaluru",
      },
      {
        "@type": "Country",
        name: "India",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.title} Capabilities`,
      itemListElement: service.deliverables.map((deliverable) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: deliverable,
        },
      })),
    },
  }
}

export function getRelatedServices(currentId: string): ServiceItem[] {
  return servicesList.filter((item) => item.id !== currentId).slice(0, 3)
}

export function buildJobPostingSchema(job: CareerPosition): Record<string, unknown> {
  const siteUrl = getSiteUrl()
  const jobUrl = buildAbsoluteUrl(`/careers/${job.slug}`)

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: `${job.overview} Responsibilities: ${job.responsibilities.join(" ")} Qualifications: ${job.qualifications.join(" ")}`,
    identifier: {
      "@type": "PropertyValue",
      name: brandAssets.legalName,
      value: job.id,
    },
    employmentType: job.employmentType === "full-time" ? "FULL_TIME" : "INTERN",
    hiringOrganization: {
      "@type": "Organization",
      name: brandAssets.legalName,
      sameAs: siteUrl,
      logo: buildAbsoluteUrl(brandAssets.logoPath),
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: brandAssets.addressLines[0],
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560054",
        addressCountry: "IN",
      },
    },
    skills: [...job.requiredSkills, ...job.preferredSkills].join(", "),
    url: jobUrl,
    directApply: true,
  }
}
