"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface WishlistContextType {
  likedProducts: number[]
  toggleLike: (productId: number) => void
  isLiked: (productId: number) => boolean
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [likedProducts, setLikedProducts] = useState<number[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("likedProducts")
    if (saved) {
      setLikedProducts(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("likedProducts", JSON.stringify(likedProducts))
    }
  }, [likedProducts, mounted])

  const toggleLike = (productId: number) => {
    setLikedProducts((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    )
  }

  const isLiked = (productId: number) => likedProducts.includes(productId)

  return <WishlistContext.Provider value={{ likedProducts, toggleLike, isLiked }}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error("useWishlist must be used within WishlistProvider")
  }
  return context
}
