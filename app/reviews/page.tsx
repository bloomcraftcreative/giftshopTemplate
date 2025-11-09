"use client"

import { motion } from "framer-motion"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { useState } from "react"
import Image from "next/image"
import FlowerDivider from "@/components/flower-divider"

export default function ReviewsPage() {
  const reviews = [
    {
      name: "Jessica Miller",
      rating: 5,
      title: "Absolutely Perfect!",
      text: "The scrapbook was more beautiful than I could have imagined. My partner cried when she saw it. Give A Gift truly delivers gifts from the heart.",
      product: "Birthday Scrapbook",
      image: "/happy-customer-review.jpg",
    },
    {
      name: "James Park",
      rating: 5,
      title: "Exceeded Expectations",
      text: "Ordered the anniversary frame for our 20-year milestone. The personalization was exquisite, and it arrived beautifully packaged. Highly recommend!",
      product: "Anniversary Frame",
      image: "/satisfied-customer-testimonial.jpg",
    },
    {
      name: "Amanda Chen",
      rating: 5,
      title: "Best Gift Ever",
      text: "The custom canvas with our family photos was delivered perfectly. It now hangs proudly in our living room. Worth every penny!",
      product: "Custom Canvas",
      image: "/delighted-gift-recipient.jpg",
    },
    {
      name: "Robert & Susan",
      rating: 5,
      title: "Love Story Preserved",
      text: "We ordered the memory jar filled with love notes. It's become our most treasured possession. Give A Gift made our hearts so happy.",
      product: "Memory Jar",
      image: "/couple-with-handmade-gift.jpg",
    },
    {
      name: "Linda Thompson",
      rating: 5,
      title: "Thoughtful & Beautiful",
      text: "The mini love box arrived with such care and attention to detail. My daughter absolutely loved it. Thank you for making her smile!",
      product: "Mini Love Box",
      image: "/surprised-gift-recipient-joy.jpg",
    },
    {
      name: "David Martinez",
      rating: 5,
      title: "Craftsmanship on Display",
      text: "The quality of handwork is evident in every detail. I've never seen anything quite like it. Will definitely order again!",
      product: "Date Night Box",
      image: "/premium-handcrafted-package.jpg",
    },
  ]

  const [selectedRating, setSelectedRating] = useState<number | null>(null)

  const filteredReviews = selectedRating ? reviews.filter((r) => r.rating === selectedRating) : reviews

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

  const renderStars = (rating: number) => (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={i < rating ? "text-rose-gold" : "text-beige"}>
          ★
        </span>
      ))}
    </div>
  )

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
            Customer Stories
          </motion.h1>
          <motion.p
            className="text-xl text-muted-foreground mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Hear from our happy customers about their unforgettable gift moments
          </motion.p>

          <FlowerDivider/>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="pb-20 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredReviews.map((review, idx) => (
              <motion.div
                key={idx}
                className="bg-white border-2 border-beige rounded-2xl p-6 hover:border-rose-gold transition-all hover:shadow-lg"
                variants={itemVariants}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-warm-brown">{review.name}</h3>
                    <p className="text-sm text-muted-foreground">{review.product}</p>
                  </div>
                </div>

                <div className="mb-4">{renderStars(review.rating)}</div>

                <h4 className="text-xl font-script font-bold text-warm-brown mb-3">{review.title}</h4>

                <p className="text-foreground mb-6 leading-relaxed">{review.text}</p>

                <div className="rounded-lg overflow-hidden h-40 bg-secondary">
                  <Image
                  height={"10"}
                  width={"10"}
                    src={review.image || "/placeholder.svg"}
                    alt={review.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-linear-to-r from-[#E6B7C2] to-[#F7A8B8]">
        <div className="max-w-2xl mx-auto text-center">
          <motion.h2
            className="text-5xl md:text-6xl font-script font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Create Your Own Story
          </motion.h2>

          <motion.p
            className="text-xl text-white/90 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Join thousands of customers who have chosen Give A Gift to celebrate their most precious moments.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <button className="px-8 py-4 bg-white text-rose-gold rounded-full font-bold text-lg hover:shadow-2xl transition-all">
              Shop Now
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white/20 transition-all">
              Customize Gift
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
