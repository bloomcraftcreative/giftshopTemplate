"use client"

import { motion } from "framer-motion"

export default function FlowerDivider() {   
  return (
    <div className="w-full flex justify-center items-center pb-6">
      {/* Decorative line with flowers */}
      <div className="flex items-center gap-6 w-full px-4 md:px-8">
        {/* Left line */}
        <motion.div
          className="flex-1 h-0.5 bg-linear-to-r from-transparent via-pink-300 to-transparent"
          initial={{ opacity: 0.6, scaleX: 0.9 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />

        {/* Center flower cluster */}
        <motion.div
          className="shrink-0"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div className="relative w-16 h-16 md:w-20 md:h-20">
            {/* Main flower center */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-linear-to-br from-rose-400 to-pink-500 shadow-md" />
            </motion.div>

            {/* Petals - Top petal */}
            <motion.div
              className="absolute top-0 left-1/2 w-3 h-3 md:w-4 md:h-4 rounded-full bg-linear-to-b from-pink-300 to-pink-200 -translate-x-1/2 shadow-sm"
              animate={{ y: [-2, 2, -2] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
            />

            {/* Petal - Right */}
            <motion.div
              className="absolute right-0 top-1/2 w-3 h-3 md:w-4 md:h-4 rounded-full bg-linear-to-l from-pink-300 to-pink-200 -translate-y-1/2 shadow-sm"
              animate={{ x: [2, -2, 2] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.3 }}
            />

            {/* Petal - Bottom */}
            <motion.div
              className="absolute bottom-0 left-1/2 w-3 h-3 md:w-4 md:h-4 rounded-full bg-linear-to-t from-pink-300 to-pink-200 -translate-x-1/2 shadow-sm"
              animate={{ y: [2, -2, 2] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.6 }}
            />

            {/* Petal - Left */}
            <motion.div
              className="absolute left-0 top-1/2 w-3 h-3 md:w-4 md:h-4 rounded-full bg-linear-to-r from-pink-300 to-pink-200 -translate-y-1/2 shadow-sm"
              animate={{ x: [-2, 2, -2] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.9 }}
            />

            {/* Diagonal petals */}
            <motion.div
              className="absolute top-2 right-2 w-2 h-2 md:w-3 md:h-3 rounded-full bg-linear-to-br from-pink-200 to-pink-100 shadow-sm"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, delay: 0.2 }}
            />

            <motion.div
              className="absolute bottom-2 left-2 w-2 h-2 md:w-3 md:h-3 rounded-full bg-linear-to-br from-pink-200 to-pink-100 shadow-sm"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
            />
          </div>
        </motion.div>

 

        <motion.div
          className="absolute left-1/3 -translate-x-1/2"
          animate={{ opacity: [0, 0.6, 0] }}
          transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
        >
          <span className="text-pink-300 text-sm">✨</span>
        </motion.div>

        <motion.div
          className="absolute right-1/3 translate-x-1/2"
          animate={{ opacity: [0, 0.6, 0] }}
          transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
        >
          <span className="text-pink-300 text-sm">✨</span>
        </motion.div>

        {/* Right line */}
        <motion.div
          className="flex-1 h-0.5 bg-linear-to-l from-transparent via-pink-300 to-transparent"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        />
      </div>
    </div>
  )
}
