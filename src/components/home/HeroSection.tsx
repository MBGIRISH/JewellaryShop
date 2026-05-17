"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Background Image / Video */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_necklace.png"
          alt="Luxury Diamond Necklace"
          fill
          className="object-cover opacity-60 scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <span className="text-[#d4af37] tracking-[0.3em] text-xs md:text-sm uppercase mb-6 font-medium">
            The Bridal Collection 2026
          </span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-cinematic mb-8 leading-tight">
            Elegance <br /> 
            <span className="italic font-serif text-white/90">Redefined</span>
          </h1>
          
          <p className="text-white/70 max-w-xl text-sm md:text-base font-light tracking-wide mb-12">
            Discover our newest collection of meticulously crafted diamonds and pure gold pieces, designed for moments that last an eternity.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <button className="px-10 py-4 bg-white text-black font-medium tracking-widest uppercase text-xs hover:bg-[#d4af37] hover:text-white transition-all duration-500 ease-out group relative overflow-hidden">
              <span className="relative z-10">Shop Collection</span>
              <div className="absolute inset-0 h-full w-0 bg-[#d4af37] group-hover:w-full transition-all duration-500 ease-out z-0"></div>
            </button>
            <button className="px-10 py-4 border border-white/30 text-white font-medium tracking-widest uppercase text-xs hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-500 ease-out backdrop-blur-sm">
              Book Appointment
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/2 luxury-gradient"
            animate={{ top: ["-50%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  )
}
