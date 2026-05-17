// src/components/home/ProductGallery.tsx
"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { RotateCcw } from "lucide-react"

interface ProductGalleryProps {
  images: string[]
}

export default function ProductGallery({ images }: ProductGalleryProps) {
  const [active, setActive] = useState(0)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Main Image */}
      <motion.div
        key={active}
        className="relative aspect-[4/5] rounded-lg overflow-hidden border border-white/10 bg-black"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src={images[active]}
          alt={`Product image ${active + 1}`}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {/* 360° button placeholder */}
        <button
          className="absolute top-4 right-4 bg-[#d4af37] text-black p-2 rounded-full hover:bg-white transition-colors"
          title="View 360° preview (coming soon)"
        >
          <RotateCcw size={20} />
        </button>
      </motion.div>

      {/* Thumbnails */}
      <div className="flex flex-col space-y-4 overflow-y-auto max-h-[600px]">
        {images.map((src, idx) => (
          <button
            key={idx}
            onClick={() => setActive(idx)}
            className={`relative w-full pt-[150%] rounded overflow-hidden border ${idx === active ? "border-[#d4af37]" : "border-white/10"}`}
          >
            <Image
              src={src}
              alt={`Thumbnail ${idx + 1}`}
              fill
              className="object-cover hover:opacity-90 transition-opacity"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
