"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ProductCard from "@/components/product-card"
import { motion } from "framer-motion"
import FlowerDivider from "@/components/flower-divider"

const allProducts = [
  {
    id: 1,
    title: "Birthday Scrapbook",
    price: "$35",
    image: "/handmade-birthday-scrapbook.jpg",
    description: "Personalized scrapbook",
    category: "birthday",
  },
  {
    id: 2,
    title: "Anniversary Frame",
    price: "$45",
    image: "/elegant-anniversary-frame.jpg",
    description: "Beautiful frame for couple",
    category: "anniversary",
  },
  {
    id: 3,
    title: "Mini Love Box",
    price: "$28",
    image: "/handmade-love-gift-box.jpg",
    description: "Cute personalized box",
    category: "custom",
  },
  {
    id: 4,
    title: "Memory Jar",
    price: "$32",
    image: "/memory-jar-with-notes.jpg",
    description: "Jar with memories",
    category: "custom",
  },
  {
    id: 5,
    title: "Date Night Box",
    price: "$50",
    image: "/romantic-date-night-gift-box.jpg",
    description: "Special date night kit",
    category: "anniversary",
  },
  {
    id: 6,
    title: "Milestone Frame",
    price: "$40",
    image: "/milestone-achievement-frame.jpg",
    description: "Achievement celebration",
    category: "birthday",
  },
  {
    id: 7,
    title: "Custom Canvas",
    price: "$55",
    image: "/custom-personalized-canvas-art.jpg",
    description: "Your story on canvas",
    category: "custom",
  },
  {
    id: 8,
    title: "Letter Set",
    price: "$25",
    image: "/handwritten-letter-stationery-set.jpg",
    description: "Vintage letter stationery",
    category: "birthday",
  },
]

const categories = [
  { id: "all", label: "All Gifts" },
  { id: "birthday", label: "Birthday" },
  { id: "anniversary", label: "Anniversary" },
  { id: "custom", label: "Custom" },
]

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredProducts =
    selectedCategory === "all" ? allProducts : allProducts.filter((p) => p.category === selectedCategory)

  return (
    <main className="w-full">
      <Navigation />

      <div className="pt-32 pb-20 px-6 bg-linear-to-b from-pink-100 via-pink-50 to-pink-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-7xl font-script font-bold text-warm-brown mb-4">Our Collection</h1>
            <p className="text-lg text-muted-foreground">Browse our curated selection of handmade gifts</p>
          </motion.div>
          <FlowerDivider/>

          {/* Filter buttons */}
          <div className="flex flex-wrap gap-4 justify-center mb-16">
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? "bg-rose-gold text-rose-950"
                    : "bg-secondary text-warm-brown hover:bg-beige"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>

          {/* Products grid */}
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" layout>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
