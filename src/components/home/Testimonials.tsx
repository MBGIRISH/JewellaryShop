"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

const TESTIMONIALS = [
  {
    id: 1,
    text: "The craftsmanship is unparalleled. My bespoke engagement ring exceeds every expectation, catching the light in ways I didn't know were possible.",
    author: "Elena R.",
    location: "New York"
  },
  {
    id: 2,
    text: "A truly luxurious experience from the moment I entered the boutique to the unboxing of my diamond necklace. Exceptional quality.",
    author: "Sophia M.",
    location: "London"
  },
  {
    id: 3,
    text: "Their Bridal collection is breathtaking. Every piece feels like it was made with royal heritage in mind. Absolutely stunning.",
    author: "Aisha K.",
    location: "Dubai"
  }
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-black relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#d4af37] tracking-[0.3em] text-xs uppercase mb-4 block"
          >
            Client Diaries
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl text-white font-cinematic uppercase tracking-wide"
          >
            Words of <span className="italic font-serif text-white/80 lowercase">Elegance</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="bg-white/5 border border-white/10 p-8 relative group hover:border-[#d4af37]/50 transition-colors duration-500"
            >
              <Quote className="text-[#d4af37] opacity-20 absolute top-6 right-6" size={48} />
              <div className="flex gap-1 mb-6 text-[#d4af37]">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-white/80 font-light leading-relaxed mb-8 italic">
                &quot;{item.text}&quot;
              </p>
              <div>
                <span className="text-white font-serif block text-lg">{item.author}</span>
                <span className="text-[#d4af37] text-xs tracking-widest uppercase">{item.location}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
