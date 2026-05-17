"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

const CATEGORIES = [
  {
    id: "gold",
    title: "Pure Gold",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1000",
    description: "24k & 22k Hallmark Gold"
  },
  {
    id: "diamond",
    title: "Diamonds",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=1000",
    description: "Certified Natural Diamonds"
  },
  {
    id: "bridal",
    title: "Bridal",
    image: "https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&q=80&w=1000",
    description: "The Wedding Collection"
  }
]

export default function CategoryShowcase() {
  return (
    <section className="bg-[#0a0a0a] py-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#d4af37] opacity-[0.03] blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] bg-white opacity-[0.02] blur-[100px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#d4af37] tracking-[0.3em] text-xs uppercase mb-4 block"
            >
              Shop by Category
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl text-white font-cinematic uppercase tracking-wide"
            >
              Explore Our <br/> <span className="italic font-serif text-white/80 lowercase">Collections</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
             <Link href="/products" className="group flex items-center gap-4 text-white hover:text-[#d4af37] transition-colors">
              <span className="text-xs uppercase tracking-widest font-medium">View All Collections</span>
              <div className="w-12 h-[1px] bg-white group-hover:bg-[#d4af37] transition-colors"></div>
             </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative group overflow-hidden h-[500px] md:h-[600px] w-full bg-black/50"
            >
              <Image
                src={category.image}
                alt={category.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end items-center text-center">
                <span className="text-[#d4af37] text-[10px] tracking-[0.2em] uppercase mb-3 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  {category.description}
                </span>
                <h3 className="text-3xl text-white font-cinematic uppercase tracking-wider mb-6 group-hover:-translate-y-2 transition-transform duration-500">
                  {category.title}
                </h3>
                <Link 
                  href={`/products?category=${category.title}`}
                  className="px-8 py-3 border border-white/40 text-white text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0"
                >
                  Explore
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
