import { Suspense } from "react"
import type { Metadata } from "next"
import { buildBreadcrumbSchema, createPageMetadata } from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"
import { Reveal } from "@/components/motion-primitives"
import { ContactShowcase } from "@/components/contact-showcase"

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us — Start Your Web, ERP or AI Project in Bengaluru",
  description:
    "Connect with Charvex Global LLP in Yeshwanthpur, Bengaluru for custom software development, web applications, ERP systems, UI/UX design, data analytics, or IT consulting.",
  path: "/contact",
  keywords: [
    "Contact Charvex Global LLP",
    "IT Consulting Services Bengaluru",
    "Website Development Company in Bangalore",
    "Custom Software Consultation",
  ],
})

export default function ContactPage() {
  return (
    <main className="w-full min-h-screen bg-[#F6F5F1]">
      <StructuredData
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <section className="w-full pt-32 sm:pt-36 pb-16 sm:pb-20 bg-[#F6F5F1] grid-blueprint border-b border-[#E4E4DF]">
        <div className="frame-full">
          <Reveal>
            <div className="eyebrow-mono mb-4">Contact Charvex Global LLP</div>
            <h1 className="display-hero text-[#111318] max-w-[14ch] mb-6">
              Get In Touch
            </h1>
            <p className="text-lg sm:text-xl text-[#525866] leading-relaxed max-w-2xl">
              Have a question or ready to start your digital transformation? We&apos;d love to hear from you.
            </p>
          </Reveal>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="frame-full py-20 text-sm font-mono-tech text-[#717786]">
            Loading contact form...
          </div>
        }
      >
        <ContactShowcase />
      </Suspense>
    </main>
  )
}
