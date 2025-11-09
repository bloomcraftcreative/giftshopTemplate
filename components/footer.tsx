"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export default function Footer() {
  return (
    <footer className="bg-linear-to-br from-pink-50 via-pink-50 to-pink-100  text-rose-950 py-6 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h3 className="text-2xl font-script font-bold mb-4">Give A Gift</h3>
            <p className="text-rose-950 /80 text-sm">Handmade with love, crafted with care. Every gift tells a story.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-rose-950/50">
              <li>
                <Link href="/shop" className="hover:text-rose-300/70 transition-colors">
                  All Gifts
                </Link>
              </li>
              <li>
                <Link href="/shop?category=birthday" className="hover:text-rose-300/70 transition-colors">
                  Birthday
                </Link>
              </li>
              <li>
                <Link href="/shop?category=anniversary" className="hover:text-rose-300/70 transition-colors">
                  Anniversary
                </Link>
              </li>
              <li>
                <Link href="/shop?category=custom" className="hover:text-rose-300/70 transition-colors">
                  Custom
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-rose-950/50">
              <li>
                <Link href="/about" className="hover:text-rose-300/70 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-rose-300/70 transition-colors">
                  Stories
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-rose-300/70 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-rose-300/70 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4 text-sm text-rose-950/40">
              <a href="#" className="hover:text-rose-300/70 transition-colors">
                Instagram
              </a>
              <a href="#" className="hover:text-rose-300/70 transition-colors">
                Facebook
              </a>
              <a href="#" className="hover:text-rose-300/70 transition-colors">
                Pinterest
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-white/20 pt-8 text-center text-sm text-rose-950"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="font-script text-lg mb-2">
            From handmade hearts to heartfelt clicks — every gift tells a story.
          </p>
          <p>&copy; 2025 Give A Gift. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}
