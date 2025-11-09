"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useWishlist } from "@/context/wishlist-context"
import { useState } from "react"

interface Product {
  id: number
  title: string
  price: string
  image: string
  description: string
}

export default function ProductCard({ product }: { product: Product }) {
  const { isLiked, toggleLike } = useWishlist()
  const liked = isLiked(product.id)
  const [showWhatsapp, setShowWhatsapp] = useState(false)

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const message = `Hi! I'm interested in "${product.title}" ($${product.price}). Can you help me with the details?`
    const whatsappUrl = `https://wa.me/919999999999?text=${encodeURIComponent(message)}`  
    window.open(whatsappUrl, "_blank")
  }

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="group cursor-pointer h-full relative">
        <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-pink-200 via-pink-100 to-pink-50 -z-10 blur-sm opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="relative overflow-hidden rounded-3xl bg-white border-2 border-pink-200 h-72 mb-6 shadow-md hover:shadow-2xl transition-all duration-300 group-hover:border-pink-300">
          <motion.img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-linear-to-t from-warm-brown/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <motion.button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toggleLike(product.id)
            }}
            className="absolute top-4 right-4 z-10 bg-white rounded-full p-2.5 shadow-lg hover:shadow-xl transition-all"
            style={{
              width:"40px",
              display:"flex",
              justifyContent:"center",
              alignItems:"center",
              height:"38px"
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }} 
          >
            <motion.span
              className={`text-[26px] my-[3px] transition-colors duration-300 ${liked ? "text-pink-500" : "text-pink-300"}`}
              animate={liked ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              {liked ? "♥" : "♡"}
            </motion.span>
          </motion.button>
        </div>

        <div className="px-1">
          <h3 className="text-xl font-script font-bold text-warm-brown mb-2 group-hover:text-rose-gold transition-colors duration-200">
            {product.title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2 leading-relaxed">{product.description}</p>

          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl font-script font-bold bg-linear-to-r from-pink-500 to-rose-gold bg-clip-text text-transparent">
              {product.price}
            </span>
          </div>

          <motion.button
            onClick={handleWhatsAppClick}
            className="w-full py-3 bg-linear-to-r from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white rounded-full text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>💬</span> WhatsApp
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
