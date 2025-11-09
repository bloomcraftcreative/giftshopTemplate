"use client"

import { motion, cubicBezier } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Search, ShoppingCart } from "lucide-react"

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("")

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: cubicBezier(0.34, 1.56, 0.64, 1) },
    },
  }



  const stats = [
    { value: "85%", label: "Best Gift Platform" },
    { value: "29M", label: "Gifts Sent Last Year" },
    { value: "25+", label: "Years of Experience" },
  ]

  return (
    <section className="relative w-full bg-linear-to-br from-pink-50 via-pink-50 to-pink-100 overflow-hidden pt-24 pb-16 md:pt-32 md:pb-20 px-4 md:px-6">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-10 left-5 md:top-20 md:left-10 w-48 md:w-72 h-48 md:h-72 bg-rose-gold/10 rounded-full blur-3xl"
          animate={{ y: [-30, 30], x: [-20, 20] }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        />
        <motion.div
          className="absolute bottom-10 right-5 md:bottom-20 md:right-20 w-48 md:w-80 h-48 md:h-80 bg-soft-pink/10 rounded-full blur-3xl"
          animate={{ y: [30, -30], x: [20, -20] }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        />


      </div>

      <div className="max-w-7xl w-full mx-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mb-12 md:mb-16">
          {/* Left Column - Text Content */}
          <motion.div
            className="flex flex-col justify-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4 md:mb-6"
            >
              <span className="block text-warm-brown">Made with Love</span>


              <span className="bg-linear-to-r text-pink-300 font-bold">
                For Those You Cherish Most 💝

              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-warm-brown/70 leading-relaxed mb-6 md:mb-8 max-w-xl"
            >
              The best gifts for those you love. Fresh flower delivery daily and around a clock.
            </motion.p>



            <div className="flex flex-col sm:flex-row items-start sm:items-center">
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 mb-4 sm:mb-0 sm:mr-6"
              >
                <Link href="/shop" className="w-full sm:w-auto">
                  <motion.button
                    className="w-full px-6 md:px-8 py-3 md:py-4 bg-linear-to-r from-rose-400 to-rose-500 text-white rounded-full font-bold text-base shadow-lg hover:shadow-2xl hover:brightness-110 active:scale-95 transition-all duration-300"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ShoppingCart className="inline mr-2" size={18} />
                    Shop Now
                  </motion.button>
                </Link>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex items-center gap-2 text-warm-brown font-semibold text-sm md:text-base mt-2 sm:mt-0"
              >
                <span>✨</span>
                <span>Handmade with love</span>
              </motion.div>
            </div>

          </motion.div>

          {/* Right Column - Hero Image (hidden on mobile, shown on lg) */}
          <motion.div
            variants={itemVariants}
            className="hidden lg:block relative"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.4 }}
          >
            <div className=" w-[493px] relative aspect-square rounded-3xl overflow-hidden shadow-2xl bg-linear-to-br from-rose-gold/20 to-soft-pink/20 border-4 border-white/60">
              <Image
                src="/handmade-gift-artisan-workspace.jpg"
                alt="Handmade gift for beloved"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/5 to-transparent" />
            </div>

            <motion.div
              className="absolute -bottom-5 right-1  bg-white rounded-2xl shadow-xl p-4 max-w-xs border-2 border-pink-200"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              <p className="text-warm-brown font-semibold text-sm">
                Because love deserves effort <span className="ml-1">✨</span>
              </p>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 md:p-8 text-center border border-white/40 hover:border-rose-gold/40 transition-all"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-3xl md:text-4xl font-bold bg-linear-to-r text-rose-300 bg-clip-text mb-2">
                {stat.value}
              </div>
              <p className="text-warm-brown/70 text-sm md:text-base font-semibold">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
