"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ScanFace } from "lucide-react"

export default function VirtualTryOn() {
  return (
    <section className="relative py-24 bg-[#0a0a0a] overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image / AR Preview */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-1/2"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 bg-black/50 backdrop-blur-sm group">
              <Image
                src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=1000"
                alt="Virtual Try On Preview"
                fill
                className="object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full border border-[#d4af37]/50 bg-black/50 backdrop-blur-md flex items-center justify-center relative">
                  <div className="absolute inset-0 rounded-full border border-[#d4af37] animate-ping opacity-20"></div>
                  <ScanFace className="text-[#d4af37]" size={40} />
                </div>
              </div>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
                <span className="text-white/80 text-xs tracking-widest uppercase">AR Preview Active</span>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-[#d4af37] tracking-[0.3em] text-xs uppercase mb-4 block">
              Experience Innovation
            </span>
            <h2 className="text-4xl md:text-5xl text-white font-cinematic uppercase tracking-wide mb-6">
              Virtual <span className="italic font-serif text-white/80 lowercase">Try-On</span>
            </h2>
            <p className="text-white/60 font-light leading-relaxed mb-8 max-w-lg">
              See how our masterpieces look on you before making a purchase. 
              Our advanced AR technology precisely tracks your features to provide a hyper-realistic preview of earrings, necklaces, and rings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-[#d4af37] text-black text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300">
                Try It Now
              </button>
              <button className="px-8 py-4 border border-white/20 text-white text-xs font-bold uppercase tracking-widest hover:border-[#d4af37] hover:text-[#d4af37] transition-colors duration-300">
                Watch Demo
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
