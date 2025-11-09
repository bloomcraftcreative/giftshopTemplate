"use client"

import { motion } from "framer-motion"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { useState } from "react"

export default function FAQPage() {
  const [expandedId, setExpandedId] = useState<number | null>(0)

  const faqs = [
    {
      id: 0,
      question: "How long does it take to create a custom gift?",
      answer:
        "Custom gifts typically take 5-7 business days to create and prepare for shipping. We start working on your order immediately after purchase. During peak seasons, it may take up to 10 business days. We'll keep you updated on your progress!",
    },
    {
      id: 1,
      question: "Can I customize an existing product?",
      answer:
        "Every product in our collection can be customized. You can personalize them with names, dates, messages, colors, and more. Visit our Customize page to get started, or contact us for specific requests.",
    },
    {
      id: 2,
      question: "Do you offer rush orders?",
      answer:
        "Yes, we offer rush orders for an additional fee. Rush orders can be completed in 2-3 business days. Please contact us to arrange a rush order and for pricing details.",
    },
    {
      id: 3,
      question: "What's your return/refund policy?",
      answer:
        "We want you to be completely satisfied! If you're not happy with your gift, we offer returns within 30 days of delivery for a full refund or exchange. Customized items must be unworn and in original condition.",
    },
    {
      id: 4,
      question: "Do you offer gift wrapping?",
      answer:
        "Yes! All our gifts come beautifully packaged. We also offer premium gift wrapping options for an additional fee. Select your wrapping preference at checkout.",
    },
    {
      id: 5,
      question: "Can I send a gift directly to someone else?",
      answer:
        "Of course! At checkout, simply provide the recipient's address instead of yours. We can also include a personalized note in the package for no extra charge.",
    },
    {
      id: 6,
      question: "Do you ship internationally?",
      answer:
        "Currently, we ship within the United States. International shipping is coming soon! Sign up for our newsletter to be notified when it launches.",
    },
    {
      id: 7,
      question: "How do I track my order?",
      answer:
        "Once your order ships, you'll receive a tracking number via email. You can use this to monitor your package's journey. We also send updates at each stage of production.",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <main className="w-full">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-blush to-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            className="text-6xl md:text-7xl font-script font-bold text-warm-brown mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Frequently Asked Questions
          </motion.h1>
          <motion.p
            className="text-xl text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Find answers to common questions about our gifts and services
          </motion.p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="space-y-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {faqs.map((faq) => (
              <motion.div
                key={faq.id}
                className="bg-secondary rounded-2xl overflow-hidden border-2 border-beige hover:border-rose-gold transition-all"
                variants={itemVariants}
              >
                <motion.button
                  onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-beige/50 transition-all"
                >
                  <h3 className="text-lg font-semibold text-warm-brown text-left">{faq.question}</h3>
                  <motion.div
                    animate={{ rotate: expandedId === faq.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-2xl text-rose-gold flex-shrink-0 ml-4"
                  >
                    ↓
                  </motion.div>
                </motion.button>

                <motion.div
                  initial={false}
                  animate={{
                    height: expandedId === faq.id ? "auto" : 0,
                    opacity: expandedId === faq.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 py-4 border-t-2 border-beige bg-background/50">
                    <p className="text-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-rose-gold to-accent-warm">
        <div className="max-w-2xl mx-auto text-center">
          <motion.h2
            className="text-5xl md:text-6xl font-script font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Still have questions?
          </motion.h2>

          <motion.p
            className="text-xl text-white/90 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Our friendly team is here to help. Reach out to us anytime.
          </motion.p>

          <motion.button
            className="px-8 py-4 bg-white text-rose-gold rounded-full font-bold text-lg hover:shadow-2xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Us
          </motion.button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
