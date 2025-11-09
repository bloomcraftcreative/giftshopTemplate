import type React from "react"
import type { Metadata } from "next"
import { Poppins, Dancing_Script } from "next/font/google"
import "./globals.css"
import { WishlistProvider } from "@/context/wishlist-context"

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const dancingScript = Dancing_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400", "700"],
})

export const metadata: Metadata = {
  title: "Give A Gift - Handmade Gifting",
  description: "Make every memory gift-worthy with personalized, handcrafted gifts",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${dancingScript.variable} font-sans antialiased bg-background text-foreground`}
      >
        <WishlistProvider>
          {children}
        </WishlistProvider>
      </body>
    </html>
  )
}
