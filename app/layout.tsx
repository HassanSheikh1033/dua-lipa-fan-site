import type React from "react"
import type { Metadata } from "next"
import { Orbitron, Montserrat } from "next/font/google"
import "./globals.css"

const orbitron = Orbitron({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-orbitron",
  weight: ["400", "700", "900"],
})

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Dua's World ✨ | Official Fan Site",
  description: "Welcome to the ultimate Dua Lipa fan experience - Future Nostalgia vibes!",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${montserrat.variable} antialiased dark`}>
      <body className="font-sans bg-black text-white overflow-x-hidden">{children}</body>
    </html>
  )
}
