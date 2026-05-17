"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const CELEBRITY_DATA = [
  {
    id: 1,
    name: "Aura Signature Choker",
    celeb: "Worn by Zendaya",
    image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 2,
    name: "Diamond Cascade Earrings",
    celeb: "Worn by Priyanka Chopra",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=1000",
  }
]

export default function CelebrityCollection() {
  return (
    <section className="py-24 bg-[#0a0a0a] relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#d4af37] tracking-[0.3em] text-xs uppercase mb-4 block"
          >
            Red Carpet Ready
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl text-white font-cinematic uppercase tracking-wide"
          >
            The Celebrity <span className="italic font-serif text-white/80 lowercase">Edit</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CELEBRITY_DATA.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="relative group cursor-pointer aspect-[4/3] overflow-hidden"
            >
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[#d4af37] text-xs uppercase tracking-widest block mb-2">{item.celeb}</span>
                <h3 className="text-2xl text-white font-serif mb-4">{item.name}</h3>
                <button className="px-6 py-2 border border-white/40 text-white text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-colors opacity-0 group-hover:opacity-100 duration-300">
                  Shop the Look
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
