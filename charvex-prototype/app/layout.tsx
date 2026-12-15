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

export const metadata: Metadata = {
  title: {
    default: "Charvex Global - IT Services and IT Consulting",
    template: "%s | Charvex Global LLP",
  },
  description:
    "Charvex Global delivers cutting-edge IT consulting, AI-powered solutions, and enterprise infrastructure to drive your digital transformation.",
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
