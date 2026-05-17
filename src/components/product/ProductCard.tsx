// src/components/product/ProductCard.tsx
"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

interface ProductCardProps {
  id: string
  name: string
  price: string
  image: string
  category: string
}

export default function ProductCard({ id, name, price, image, category }: ProductCardProps) {
  return (
    <Link href={`/products/${id}`} className="group block bg-black/20 backdrop-blur-sm border border-white/10 rounded-lg overflow-hidden">
      <motion.div
        className="relative aspect-[4/5]"
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:opacity-90 transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70" />
      </motion.div>
      <div className="p-4">
        <p className="text-white/50 text-xs uppercase tracking-wider mb-1">{category}</p>
        <h3 className="text-white font-serif text-lg mb-2 truncate">{name}</h3>
        <p className="text-[#d4af37] font-medium">{price}</p>
      </div>
    </Link>
  )
}
