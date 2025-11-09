"use client"

import { cubicBezier, motion } from "framer-motion"
import ProductCard from "./product-card"
import { useState } from "react"

const allProducts = [
  {
    id: 1,
    title: "Mini Scrapbook",
    price: "$22",
    image: "/handmade-scrapbook-birthday-memories.jpg",
    description: "Pocket-size memories with hand-torn papers and ribbon ties.",
    category: "birthday",
  },
  {
    id: 2,
    title: "Rose Gold Frame",
    price: "$28",
    image: "/elegant-anniversary-photo-frame.jpg",
    description: "Foil-kissed frame with soft blush mat for your favourite photo.",
    category: "anniversary",
  },
  {
    id: 3,
    title: "Birthday Gift Box",
    price: "$35",
    image: "/handmade-love-gift-box.jpg",
    description: "Confetti, note cards, and a tiny ribbon bow — pure joy.",
    category: "birthday",
  },
  {
    id: 4,
    title: "Memory Jar",
    price: "$32",
    image: "/glass-jar-with-memories-notes.jpg",
    description: "Jar filled with handwritten memories",
    category: "anniversary",
  },
]

export default function FeaturedProducts() {
  const [activeCategory, setActiveCategory] = useState("all")

  const categories = [
    { id: "all", label: "All", color: "from-rose-gold" },
    { id: "birthday", label: "Birthday Gifts", color: "from-accent-warm" },
    { id: "anniversary", label: "Anniversary", color: "from-soft-pink" },
    { id: "scrapbooks", label: "Mini Scrapbooks", color: "from-blush" },
    { id: "frames", label: "Frames", color: "from-pale-peach" },
  ]

  const filteredProducts =
    activeCategory === "all" ? allProducts : allProducts.filter((p) => p.category === activeCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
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
    <section className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-linear-to-b from-pink-50 via-pink-50 to-pink-100">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-8 sm:mb-10 md:mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-script font-bold text-warm-brown mb-2 md:mb-4">
            Our Favourites
          </h2>
          <p className="text-warm-brown/70 text-sm sm:text-base md:text-lg">
            Handpicked gifts to spread joy and warmth
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-8 sm:mb-10 md:mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm md:text-base transition-all whitespace-nowrap ${
                activeCategory === cat.id
                  ? `bg-linear-to-r ${cat.color} to-transparent text-rose-700 shadow-lg`
                  : "bg-secondary text-warm-brown hover:bg-beige/80"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          key={activeCategory}
        >
          {filteredProducts.map((product) => (
            <motion.div key={product.id} variants={itemVariants}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
