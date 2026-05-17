"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const TRENDING_ITEMS = [
  {
    id: 1,
    name: "Royal Polki Choker",
    price: "$12,500",
    image: "/images/trending-1.jpg",
    category: "Bridal"
  },
  {
    id: 2,
    name: "Diamond Solitaire Ring",
    price: "$8,200",
    image: "/images/trending-2.jpg",
    category: "Rings"
  },
  {
    id: 3,
    name: "Emerald Gold Bangle",
    price: "$4,500",
    image: "/images/trending-3.jpg",
    category: "Bracelets"
  },
  {
    id: 4,
    name: "Pearl Drop Earrings",
    price: "$3,100",
    image: "/images/trending-4.jpg",
    category: "Earrings"
  }
]

export default function TrendingCollections() {
  return (
    <section className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#d4af37] tracking-[0.3em] text-xs uppercase mb-4"
          >
            Curated Excellence
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl text-white font-cinematic uppercase tracking-wide"
          >
            Trending <span className="italic font-serif text-white/80 lowercase">Masterpieces</span>
          </motion.h2>
          <div className="w-16 h-[1px] bg-[#d4af37] mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRENDING_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-white/5 border border-white/10 mb-6">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <Image
                  src={`https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800`}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-0 left-0 w-full p-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <button className="w-full py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs uppercase tracking-widest hover:bg-[#d4af37] hover:border-[#d4af37] transition-colors">
                    Quick View
                  </button>
                </div>
              </div>
              <div className="text-center">
                <p className="text-white/50 text-[10px] uppercase tracking-widest mb-2">{item.category}</p>
                <h3 className="text-white font-serif text-lg mb-2">{item.name}</h3>
                <p className="text-[#d4af37] font-medium">{item.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center">
          <button className="px-8 py-3 border border-white/20 text-white text-xs uppercase tracking-widest hover:border-[#d4af37] hover:text-[#d4af37] transition-colors">
            View All Trending
          </button>
        </div>
      </div>
    </section>
  )
}
