"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, SlidersHorizontal, X } from "lucide-react"

const FILTERS = [
  {
    category: "Category",
    options: ["Rings", "Necklaces", "Earrings", "Bracelets", "Bridal Sets"]
  },
  {
    category: "Metal",
    options: ["18K Gold", "22K Gold", "24K Gold", "Platinum", "Rose Gold"]
  },
  {
    category: "Gemstone",
    options: ["Diamonds", "Emeralds", "Rubies", "Sapphires", "Pearls"]
  },
  {
    category: "Price Range",
    options: ["Under $1,000", "$1,000 - $5,000", "$5,000 - $10,000", "Above $10,000"]
  }
]

export default function FilterSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const [expandedSection, setExpandedSection] = useState<string | null>("Category")

  return (
    <>
      {/* Mobile Trigger */}
      <button 
        onClick={() => setIsOpen(true)}
        className="lg:hidden flex items-center gap-2 px-4 py-2 border border-white/20 text-white text-xs uppercase tracking-widest hover:border-[#d4af37] transition-colors mb-6"
      >
        <SlidersHorizontal size={16} /> Filters
      </button>

      {/* Sidebar Content */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-full max-w-xs bg-[#0a0a0a] border-r border-white/10 p-6 transform transition-transform duration-500 ease-in-out overflow-y-auto
        lg:relative lg:translate-x-0 lg:block lg:w-64 lg:p-0 lg:bg-transparent lg:border-none lg:z-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="flex justify-between items-center mb-8 lg:hidden">
          <h3 className="text-white font-cinematic text-xl uppercase tracking-widest">Filters</h3>
          <button onClick={() => setIsOpen(false)} className="text-white hover:text-[#d4af37] transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-6">
          {FILTERS.map((filter) => (
            <div key={filter.category} className="border-b border-white/10 pb-4">
              <button 
                onClick={() => setExpandedSection(expandedSection === filter.category ? null : filter.category)}
                className="flex items-center justify-between w-full text-white text-sm uppercase tracking-widest font-medium hover:text-[#d4af37] transition-colors"
              >
                {filter.category}
                <ChevronDown 
                  size={16} 
                  className={`transition-transform duration-300 ${expandedSection === filter.category ? "rotate-180" : ""}`} 
                />
              </button>
              
              <AnimatePresence>
                {expandedSection === filter.category && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 space-y-3">
                      {filter.options.map((option) => (
                        <label key={option} className="flex items-center gap-3 cursor-pointer group">
                          <div className="relative flex items-center justify-center w-4 h-4 border border-white/30 group-hover:border-[#d4af37] transition-colors">
                            <input type="checkbox" className="opacity-0 absolute inset-0 cursor-pointer peer" />
                            <div className="w-2 h-2 bg-[#d4af37] scale-0 peer-checked:scale-100 transition-transform duration-200"></div>
                          </div>
                          <span className="text-white/70 text-sm group-hover:text-white transition-colors">{option}</span>
                        </label>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  )
}
