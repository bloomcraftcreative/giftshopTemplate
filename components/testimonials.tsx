"use client"

import { cubicBezier, motion } from "framer-motion"
import { useState, useEffect } from "react"

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ananya",
      text: "She cried happy tears. The details, the textures — perfection!",
      role: "Customer",
      color: "from-rose-gold",
    },
    {
      name: "Rohan",
      text: "Felt like opening a box of memories. So warm and personal!",
      role: "Customer",
      color: "from-accent-warm",
    },
    {
      name: "Mira",
      text: "The scrapbook looked straight out of a dream.",
      role: "Customer",
      color: "from-soft-pink",
    },
    {
      name: "Kabir",
      text: "Every corner had lc Worth every smile!",
      role: "Customer",
      color: "from-blush",
    },
  ]

  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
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

  return (
    <section className="py-20 px-6 bg-linear-to-b from-background via-pale-peach to-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-6xl md:text-7xl font-script font-bold text-warm-brown mb-4">
            Real stories.
            <br />
            <span className="text-gray-400 text-[43px] ">
              Real smiles.
            </span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial, idx) => (
            <motion.div key={idx} variants={itemVariants} whileHover={{ y: -8 }} className="h-full">
              <div className="bg-white border border-beige rounded-2xl p-6 h-full hover:border-rose-gold/50 hover:shadow-lg transition-all duration-300 group cursor-pointer">
                {/* Quote Icon */}
                <motion.div
                  className={`inline-block mb-4 text-3xl bg-linear-to-r ${testimonial.color} to-transparent bg-clip-text text-transparent`}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  ❝
                </motion.div>

                {/* Name & Text */}
                <h3 className="text-xl font-script font-bold text-warm-brown mb-2">{testimonial.name}</h3>
                <p className="text-rose-gold font-medium text-sm leading-relaxed mb-6">{testimonial.text}</p>

                {/* Decorative Stars */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <motion.span
                      key={i}
                      className="text-rose-800 text-sm"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.8, delay: i * 0.1, repeat: Number.POSITIVE_INFINITY }}
                    >
                      ★
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-4xl md:text-5xl font-script font-bold text-warm-brown mb-4">
            Want to Gift Someone?
            <br />
            <span className="text-rose-gold">Let's wrap it with love.</span>
          </h3>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Message us for quick orders, custom requests, or just to say hi!
          </p>
          <motion.a
            href="/contact"
            className="inline-block px-8 py-3.5 bg-linear-to-r from-teal-400 to-emerald-400 text-white font-bold rounded-full text-lg shadow-lg hover:shadow-xl transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            💬 Send a Smile
          </motion.a>
        </motion.div> 
      </div>
    </section>
  )
}
