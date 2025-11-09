"use client"

import { useWishlist } from "@/context/wishlist-context"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ProductCard from "@/components/product-card"
import { motion } from "framer-motion"
import Link from "next/link"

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

export default function LikedProductsPage() {
  const { likedProducts } = useWishlist()

  const likedItems = allProducts.filter((product) => likedProducts.includes(product.id))

  return (
    <main className="w-full">
      <Navigation />

      <div className="min-h-screen pt-32 pb-20 px-6 bg-gradient-to-b from-pink-100 via-pink-50 to-pink-100">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-7xl font-script font-bold text-warm-brown mb-4">Your Liked Products</h1>
            <p className="text-lg text-muted-foreground">
              {likedItems.length === 0
                ? "No liked products yet. Start adding your favorites!"
                : `You have ${likedItems.length} liked item${likedItems.length !== 1 ? "s" : ""}`}
            </p>
          </motion.div>

          {likedItems.length > 0 ? (
            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" layout>
              {likedItems.map((product) => (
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
          ) : (
            <motion.div
              className="text-center py-20"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-2xl text-muted-foreground mb-8">Start liking products to see them here!</p>
              <Link href="/shop">
                <motion.button
                  className="px-8 py-4 bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explore Products
                </motion.button>
              </Link>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}
