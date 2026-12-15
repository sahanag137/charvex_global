import type React from "react"
import type { Metadata } from "next"
import "@fontsource/inter/latin-400.css"
import "@fontsource/inter/latin-500.css"
import "@fontsource/inter/latin-600.css"
import "@fontsource/inter/latin-700.css"
import "@fontsource/space-grotesk/latin-300.css"
import "@fontsource/space-grotesk/latin-400.css"
import "@fontsource/space-grotesk/latin-500.css"
import "@fontsource/space-grotesk/latin-600.css"
import "@fontsource/space-grotesk/latin-700.css"
import "@fontsource/dm-sans/latin-400.css"
import "@fontsource/dm-sans/latin-500.css"
import "@fontsource/dm-sans/latin-600.css"
import "@fontsource/dm-sans/latin-700.css"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CustomCursor } from "@/components/custom-cursor"
import { Preloader } from "@/components/preloader"
import { FloatingContact } from "@/components/floating-contact"
import { PageTransitionProvider } from "@/components/page-transition"

export const metadata: Metadata = {
  title: {
    default: "Charvex Global LLP — Intelligent Digital Experiences & IT Consulting",
    template: "%s | Charvex Global LLP",
  },
  description:
    "Charvex Global LLP is a Bengaluru-based technology company building intelligent digital experiences through Web Development, ERP Systems, Machine Learning, UI/UX Design, AI & Data Science, and Automation & DevOps.",
  keywords: [
    "Charvex Global LLP",
    "IT Consulting Bengaluru",
    "Web Development",
    "ERP Systems",
    "School Management System",
    "Machine Learning",
    "UI/UX Design & Branding",
    "AI & Data Science",
    "Automation & DevOps",
    "Afravex",
  ],
  authors: [{ name: "Charvex Global LLP" }],
  creator: "Charvex Global LLP",
  metadataBase: new URL("https://www.charvexglobal.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.charvexglobal.com",
    siteName: "Charvex Global LLP",
    title: "Charvex Global LLP — Transforming Ideas into Intelligent Digital Experiences",
    description:
      "We build technology that helps businesses think bigger, work smarter, and grow faster.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Charvex Global LLP — Technology & Digital Engineering",
    description:
      "We build technology that helps businesses think bigger, work smarter, and grow faster.",
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-body antialiased bg-charvex-primary text-charvex-text">
        <Preloader />
        <CustomCursor />
        <Navbar />
        <PageTransitionProvider>{children}</PageTransitionProvider>
        <Footer />
        <FloatingContact />
        <Analytics />
      </body>
    </html>
  )
}
