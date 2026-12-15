import { Suspense } from "react"
import type { Metadata } from "next"
import { ContactHero } from "@/components/contact-hero"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Charvex Global LLP in Bengaluru for web development, ERP systems, AI & data science, UI/UX design, and consulting inquiries.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-charvex-primary">
      <ContactHero />
      <Suspense fallback={<div className="container-main py-16 text-sm text-[#74716B]">Loading contact form...</div>}>
        <ContactForm />
      </Suspense>
    </main>
  )
}
