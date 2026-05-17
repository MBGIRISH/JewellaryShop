"use client"

import { motion } from "framer-motion"
import { MapPin } from "lucide-react"

export default function StoreLocatorPreview() {
  return (
    <section className="py-24 bg-black relative border-t border-white/5 overflow-hidden">
      {/* Background Map Placeholder */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
        backgroundImage: "radial-gradient(circle at center, #d4af37 1px, transparent 1px)",
        backgroundSize: "30px 30px"
      }}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-white/5 border border-white/10 p-12 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <MapPin className="text-[#d4af37] mb-6" size={40} />
            <h2 className="text-3xl md:text-4xl text-white font-cinematic uppercase tracking-wide mb-4">
              Find a <span className="italic font-serif text-white/80 lowercase">Boutique</span>
            </h2>
            <p className="text-white/60 font-light leading-relaxed mb-8 max-w-md">
              Experience our masterpieces in person. Visit one of our global flagship boutiques for a private viewing and bespoke consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="text" 
                placeholder="Enter City or Zip Code" 
                className="bg-transparent border border-white/20 text-white px-6 py-3 focus:outline-none focus:border-[#d4af37] transition-colors"
              />
              <button className="px-8 py-3 bg-[#d4af37] text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-colors duration-300">
                Locate
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 flex flex-col gap-6"
          >
            {[
              { city: "New York", address: "5th Avenue, NY 10022" },
              { city: "London", address: "New Bond Street, W1S" },
              { city: "Dubai", address: "The Dubai Mall, Downtown" }
            ].map((store, i) => (
              <div key={i} className="flex justify-between items-center border-b border-white/10 pb-4 group cursor-pointer hover:border-[#d4af37] transition-colors">
                <div>
                  <h4 className="text-white font-serif text-xl mb-1 group-hover:text-[#d4af37] transition-colors">{store.city}</h4>
                  <p className="text-white/50 text-sm font-light">{store.address}</p>
                </div>
                <span className="text-[#d4af37] text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  View Details
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
