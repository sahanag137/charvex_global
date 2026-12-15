import { Suspense } from "react"
import type { Metadata } from "next"
import { Reveal } from "@/components/motion-primitives"
import { ContactShowcase } from "@/components/contact-showcase"

export const metadata: Metadata = {
  title: "Contact Us | Charvex Global LLP - IT Services and IT Consulting",
  description:
    "Have a question or ready to start your digital transformation? Contact Charvex Global LLP in Bengaluru.",
}

export default function ContactPage() {
  return (
    <main className="w-full min-h-screen bg-[#F6F5F1]">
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
