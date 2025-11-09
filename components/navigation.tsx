"use client"

import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"
import { useWishlist } from "@/context/wishlist-context"
import { usePathname } from "next/navigation"


export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { likedProducts } = useWishlist()
  const pathname = usePathname()

   const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/about", label: "About" },
    { href: "/reviews", label: "Stories" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 w-full z-50 bg-linear-to-r from-pink-50 via-pink-50 to-pink-100 backdrop-blur-xl border-b border-pink-200 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-script font-bold bg-linear-to-r from-rose-gold via-accent-warm to-rose-gold bg-clip-text  hover:from-accent-warm hover:to-rose-gold transition-all duration-300"
        >
          Give A Gift
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-rose-500 font-semibold underline underline-offset-4 decoration-rose-300"
                  : "text-gray-700 hover:text-rose-400"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Liked Button */}
          <Link href="/liked">
            <motion.button
              className="px-6 py-2.5 bg-linear-to-r from-rose-400 to-pink-400 text-white rounded-full hover:animate-soft-glow transition-all text-sm font-semibold shadow-md"
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>♡</span> Liked ({likedProducts.length})
            </motion.button>
          </Link>
        </div>

        <button className="md:hidden text-2xl" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-16 left-0 right-0 bg-linear-to-r from-pink-50 to-pink-100 border-b border-pink-200 md:hidden flex flex-col gap-4 p-6 shadow-lg backdrop-blur-md"
          >
            <Link href="/" className="text-foreground hover:text-rose-gold transition-colors font-medium">
              Home
            </Link>
            <Link href="/shop" className="text-foreground hover:text-rose-gold transition-colors font-medium">
              Shop
            </Link>
            <Link href="/about" className="text-foreground hover:text-rose-gold transition-colors font-medium">
              About
            </Link>
            <Link href="/reviews" className="text-foreground hover:text-rose-gold transition-colors font-medium">
              Stories
            </Link>
            <Link href="/contact" className="text-foreground hover:text-rose-gold transition-colors font-medium">
              Contact
            </Link>
            <Link
              href="/liked"
              className="text-foreground hover:text-rose-gold transition-colors font-medium flex items-center gap-1"
            >
              <span>♡</span> Liked ({likedProducts.length})
            </Link>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
