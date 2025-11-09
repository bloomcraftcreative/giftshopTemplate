"use client"

import { motion } from "framer-motion"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"
import { useState } from "react"

export default function CustomizePage() {
  const [customization, setCustomization] = useState({
    recipientName: "",
    occasion: "birthday",
    message: "",
    colors: "rose-gold",
    style: "classic",
  })

  const [step, setStep] = useState(1)

  const occasions = [
    { id: "birthday", label: "Birthday", icon: "🎂" },
    { id: "anniversary", label: "Anniversary", icon: "💕" },
    { id: "wedding", label: "Wedding", icon: "💍" },
    { id: "baby", label: "Baby", icon: "👶" },
    { id: "graduation", label: "Graduation", icon: "🎓" },
    { id: "other", label: "Other", icon: "🎁" },
  ]

  const colorOptions = [
    { id: "rose-gold", label: "Rose Gold", hex: "#d4a5a0" },
    { id: "blush", label: "Blush", hex: "#f5e6e0" },
    { id: "warm-brown", label: "Warm Brown", hex: "#8b6f47" },
    { id: "accent", label: "Warm Orange", hex: "#e8a87c" },
  ]

  const styles = [
    { id: "classic", label: "Classic", description: "Timeless elegance" },
    { id: "modern", label: "Modern", description: "Contemporary vibes" },
    { id: "vintage", label: "Vintage", description: "Nostalgic charm" },
    { id: "minimalist", label: "Minimalist", description: "Simple beauty" },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <main className="w-full">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-linear-to-b from-blush to-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            className="text-6xl md:text-7xl font-script font-bold text-warm-brown mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Create Your Custom Gift
          </motion.h1>
          <motion.p
            className="text-xl text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Make it personal, make it special. Design your perfect gift from scratch.
          </motion.p>
        </div>
      </section>

      {/* Progress Bar */}
      <section className="px-6 bg-background">
        <div className="max-w-4xl mx-auto mb-20">
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3, 4].map((s) => (
              <motion.div
                key={s}
                className={`flex-1 h-2 rounded-full mx-1 transition-all ${s <= step ? "bg-rose-gold" : "bg-beige"}`}
                initial={{ scale: 0.8 }}
                animate={{ scale: s === step ? 1.1 : 1 }}
              />
            ))}
          </div>
          <p className="text-center text-muted-foreground text-sm">Step {step} of 4</p>
        </div>
      </section>

      {/* Customization Steps */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-4xl mx-auto">
          {/* Step 1: Occasion */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl font-script font-bold text-warm-brown mb-8">What's the occasion?</h2>

                <motion.div
                  className="grid grid-cols-2 md:grid-cols-3 gap-4"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {occasions.map((occ) => (
                    <motion.button
                      key={occ.id}
                      onClick={() => setCustomization({ ...customization, occasion: occ.id })}
                      className={`p-6 rounded-2xl border-2 transition-all text-center ${
                        customization.occasion === occ.id
                          ? "bg-rose-gold/10 border-rose-gold"
                          : "bg-secondary border-beige hover:border-rose-gold"
                      }`}
                      variants={itemVariants}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="text-4xl mb-2">{occ.icon}</div>
                      <p className="font-semibold text-warm-brown">{occ.label}</p>
                    </motion.button>
                  ))}
                </motion.div>
              </div>

              <motion.button
                onClick={() => setStep(2)}
                className="w-full px-8 py-4 bg-rose-gold text-white rounded-full font-bold text-lg hover:animate-glow transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Next Step
              </motion.button>
            </motion.div>
          )}

          {/* Step 2: Recipient & Message */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <h2 className="text-4xl font-script font-bold text-warm-brown mb-8">Tell us more</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Recipient's Name</label>
                  <input
                    type="text"
                    value={customization.recipientName}
                    onChange={(e) => setCustomization({ ...customization, recipientName: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-beige rounded-lg focus:outline-none focus:border-rose-gold focus:ring-2 focus:ring-rose-gold/30 transition-all"
                    placeholder="Enter name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Personalized Message</label>
                  <textarea
                    value={customization.message}
                    onChange={(e) => setCustomization({ ...customization, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-beige rounded-lg focus:outline-none focus:border-rose-gold focus:ring-2 focus:ring-rose-gold/30 transition-all resize-none"
                    placeholder="Share your heartfelt message..."
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <motion.button
                  onClick={() => setStep(1)}
                  className="flex-1 px-8 py-4 border-2 border-rose-gold text-rose-gold rounded-full font-bold text-lg hover:bg-rose-gold/10 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Back
                </motion.button>
                <motion.button
                  onClick={() => setStep(3)}
                  className="flex-1 px-8 py-4 bg-rose-gold text-white rounded-full font-bold text-lg hover:animate-glow transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Next Step
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Colors */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <h2 className="text-4xl font-script font-bold text-warm-brown mb-8">Choose your colors</h2>

              <motion.div
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {colorOptions.map((color) => (
                  <motion.button
                    key={color.id}
                    onClick={() => setCustomization({ ...customization, colors: color.id })}
                    className={`p-6 rounded-2xl border-2 transition-all ${
                      customization.colors === color.id
                        ? "border-warm-brown scale-105"
                        : "border-beige hover:border-rose-gold"
                    }`}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div
                      className="w-full h-24 rounded-lg mb-3 border-4 border-white shadow-md"
                      style={{ backgroundColor: color.hex }}
                    />
                    <p className="font-semibold text-warm-brown text-sm">{color.label}</p>
                  </motion.button>
                ))}
              </motion.div>

              <div className="flex gap-4">
                <motion.button
                  onClick={() => setStep(2)}
                  className="flex-1 px-8 py-4 border-2 border-rose-gold text-rose-gold rounded-full font-bold text-lg hover:bg-rose-gold/10 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Back
                </motion.button>
                <motion.button
                  onClick={() => setStep(4)}
                  className="flex-1 px-8 py-4 bg-rose-gold text-white rounded-full font-bold text-lg hover:animate-glow transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Next Step
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Style & Complete */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <h2 className="text-4xl font-script font-bold text-warm-brown mb-8">Select your style</h2>

              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {styles.map((style) => (
                  <motion.button
                    key={style.id}
                    onClick={() => setCustomization({ ...customization, style: style.id })}
                    className={`p-6 rounded-2xl border-2 transition-all text-left ${
                      customization.style === style.id
                        ? "bg-rose-gold/10 border-rose-gold"
                        : "bg-secondary border-beige hover:border-rose-gold"
                    }`}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <h3 className="text-2xl font-script font-bold text-warm-brown mb-2">{style.label}</h3>
                    <p className="text-muted-foreground">{style.description}</p>
                  </motion.button>
                ))}
              </motion.div>

              <div className="flex gap-4">
                <motion.button
                  onClick={() => setStep(3)}
                  className="flex-1 px-8 py-4 border-2 border-rose-gold text-rose-gold rounded-full font-bold text-lg hover:bg-rose-gold/10 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Back
                </motion.button>
                <Link href="/cart" className="flex-1">
                  <motion.button
                    className="w-full px-8 py-4 bg-rose-gold text-white rounded-full font-bold text-lg hover:animate-glow transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Add to Cart
                  </motion.button>
                </Link>
              </div>

              {/* Order Summary */}
              <motion.div
                className="mt-12 pt-12 border-t-2 border-beige"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-2xl font-script font-bold text-warm-brown mb-6">Your Custom Gift</h3>
                <div className="bg-secondary rounded-2xl p-6 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Occasion:</span>
                    <span className="font-semibold text-warm-brown capitalize">{customization.occasion}</span>
                  </div>
                  {customization.recipientName && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">For:</span>
                      <span className="font-semibold text-warm-brown">{customization.recipientName}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Color:</span>
                    <span className="font-semibold text-warm-brown capitalize">{customization.colors}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Style:</span>
                    <span className="font-semibold text-warm-brown capitalize">{customization.style}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
