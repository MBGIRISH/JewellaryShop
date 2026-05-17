// src/components/home/AiRecommendation.tsx
"use client"

import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

export default function AiRecommendation() {
  return (
    <section className="relative py-24 bg-black/80 overflow-hidden">
      {/* Decorative particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#d4af37] opacity-10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-white opacity-5 blur-3xl rounded-full"></div>
      </div>
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center mb-6"
        >
          <Sparkles className="text-[#d4af37] mr-3" size={28} />
          <h2 className="text-3xl md:text-4xl text-white font-cinematic uppercase tracking-wide">
            AI‑Powered Jewellery Matchmaker
          </h2>
        </motion.div>
        <p className="text-white/70 max-w-2xl mx-auto mb-8">
          Answer a few quick questions and let our AI curate a personalized collection just for you – discover pieces that perfectly suit your style, occasion, and budget.
        </p>
        <button className="px-8 py-3 bg-[#d4af37] text-black uppercase font-medium tracking-widest hover:bg-white transition-colors">
          Start Your Journey
        </button>
      </div>
    </section>
  )
}
