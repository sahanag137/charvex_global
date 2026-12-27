import type { Metadata } from "next"
import "@fontsource/inter/400.css"
import "@fontsource/inter/500.css"
import "@fontsource/inter/600.css"
import "@fontsource/inter/700.css"
import "@fontsource/plus-jakarta-sans/500.css"
import "@fontsource/plus-jakarta-sans/600.css"
import "@fontsource/plus-jakarta-sans/700.css"
import "@fontsource/jetbrains-mono/400.css"
import "@fontsource/jetbrains-mono/500.css"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingActions } from "@/components/floating-actions"
import { MotionProvider } from "@/components/motion-primitives"
import { GoogleAnalytics } from "@/components/google-analytics"
import { StructuredData } from "@/components/structured-data"
import {
  buildAbsoluteUrl,
  buildOrganizationSchema,
  buildWebsiteSchema,
  getSiteUrl,
} from "@/lib/seo"

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim()
const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Charvex Global LLP — IT Consulting, Web Development, ERP & AI Solutions",
    template: "%s | Charvex Global LLP",
  },
  description:
    "Charvex Global LLP is a Bengaluru-based IT consulting and custom software engineering partner delivering web development, ERP systems, AI & data science, UI/UX design, and DevOps automation.",
  keywords: [
    "Website Development Company in Bangalore",
    "Custom Software Development",
    "ERP Software Development",
    "AI and Machine Learning Solutions",
    "Data Analytics Services",
    "UI/UX Design Services",
    "IT Consulting Services",
    "Charvex Global LLP",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Charvex Global LLP — Enterprise Software, AI & Digital Solutions",
    description:
      "Bengaluru-based IT consulting and custom software development company specializing in web platforms, ERP systems, UI/UX branding, AI & data science, and DevOps automation.",
    url: siteUrl,
    siteName: "Charvex Global LLP",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: buildAbsoluteUrl("/logo.png"),
        alt: "Charvex Global LLP Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Charvex Global LLP — IT Consulting & Software Engineering",
    description:
      "Custom web development, ERP software, UI/UX design, AI & data science, and DevOps automation from Charvex Global LLP in Bengaluru.",
    images: [buildAbsoluteUrl("/logo.png")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: googleSiteVerification
    ? {
        google: googleSiteVerification,
      }
    : undefined,
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#F6F5F1] text-[#111318]">
        <StructuredData data={[buildOrganizationSchema(), buildWebsiteSchema()]} />
        <GoogleAnalytics />
        <MotionProvider>
          <Navbar />
          {children}
          <Footer />
          <FloatingActions />
        </MotionProvider>
      </body>
    </html>
  )
}
