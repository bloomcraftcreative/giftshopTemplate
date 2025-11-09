"use client"

import { motion } from "framer-motion"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"
import FlowerDivider from "@/components/flower-divider"

export default function AboutPage() {
  const values = [
    {
      title: "Handcrafted",
      description: "Every gift is made by hand with meticulous attention to detail and love",
      icon: "✨",
    },
    {
      title: "Personalized",
      description: "We believe every moment is unique, so we customize each gift",
      icon: "💝",
    },
    {
      title: "Sustainable",
      description: "Using eco-friendly materials to craft gifts that care for our planet",
      icon: "🌿",
    },
    {
      title: "Connected",
      description: "We connect hearts and memories through thoughtfully crafted gifts",
      icon: "❤️",
    },
  ]

  const team = [
    {
      name: "Sarah Chen",
      role: "Founder & Lead Artisan",
      bio: "With 10+ years in handcraft design, Sarah founded Give A Gift to make meaningful moments.",
    },
    {
      name: "Michael Torres",
      role: "Creative Director",
      bio: "Michael brings artistic vision to every design, ensuring each gift is a masterpiece.",
    },
    {
      name: "Emma Rodriguez",
      role: "Personalization Specialist",
      bio: "Emma ensures every custom touch captures the essence of your most precious memories.",
    },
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
            Our Story
          </motion.h1>
          <motion.p
            className="text-xl text-muted-foreground mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Give A Gift was born from the simple belief that every moment deserves to be celebrated with something
            thoughtful, handcrafted, and unforgettable.
          </motion.p>
        </div>
        <FlowerDivider/>
      </section>

      {/* Mission Section */}
      <section className="pb-20 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="rounded-2xl bg-secondary p-8 h-96 flex items-center justify-center">
                <img
                  src="/handmade-gift-crafting-artisan-workspace.jpg"
                  alt="Our workspace"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <h2 className="text-5xl font-script font-bold text-warm-brown mb-6">Our Mission</h2>
              <p className="text-lg text-foreground mb-4">
                We create handcrafted, personalized gifts that transform ordinary moments into cherished memories. Each
                piece is a testament to the power of thoughtfulness and the beauty of human connection.
              </p>
              <p className="text-lg text-foreground mb-6">
                Founded in 2020, Give A Gift has been dedicated to spreading warmth, joy, and love through carefully
                curated, handmade presents. We believe that the best gifts aren't bought—they're felt.
              </p>
              <Link href="/shop">
                <motion.button
                  className="px-8 py-4 bg-rose-gold text-white rounded-full font-semibold text-lg hover:animate-glow transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explore Our Collection
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-6 bg-linear-to-b from-secondary to-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl font-script font-bold text-warm-brown mb-4">Our Values</h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                className="bg-background border-2 border-beige rounded-2xl p-6 hover:border-rose-gold transition-all text-center"
                variants={itemVariants}
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-script font-bold text-warm-brown mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl font-script font-bold text-warm-brown mb-4">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground">Passionate artisans dedicated to creating magic</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {team.map((member, idx) => (
              <motion.div key={idx} className="text-center" variants={itemVariants}>
                <div className="rounded-full w-32 h-32 mx-auto mb-4 bg-secondary overflow-hidden">
                  <img
                    src={`/portrait-professional-artisan-.jpg?height=300&width=300&query=portrait professional artisan ${idx}`}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-script font-bold text-warm-brown mb-1">{member.name}</h3>
                <p className="text-rose-gold font-semibold mb-3">{member.role}</p>
                <p className="text-muted-foreground">{member.bio}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
