"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { Search, ShoppingBag, Heart, User, Menu, X, Mic } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import Image from "next/image"

const NAV_ITEMS = [
  { name: "Gold", hasMega: true },
  { name: "Diamond", hasMega: true },
  { name: "Bridal", hasMega: true },
  { name: "Collections", hasMega: true },
  { name: "Bespoke", hasMega: false },
  { name: "Admin", hasMega: false }
]

const MEGA_MENU_DATA: Record<string, { title: string; items: string[]; image: string }> = {
  Gold: {
    title: "The Gold Collection",
    items: ["Chokers", "Antique Necklaces", "Temple Jewelry", "Gold Bangles", "Kadas", "Engagement Rings"],
    image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&q=80&w=600"
  },
  Diamond: {
    title: "Signature Diamonds",
    items: ["Solitaire Rings", "Cascade Earrings", "Tennis Bracelets", "Infinity Pendants", "Crown Tiaras"],
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600"
  },
  Bridal: {
    title: "The Bridal Edit",
    items: ["Polki Chokers", "Royal Heritage Sets", "Wedding Bands", "Maang Tikka", "Jhumkas"],
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=600"
  },
  Collections: {
    title: "Curated Masterpieces",
    items: ["Celebrity Picks", "Red Carpet Selection", "Art Deco Heritage", "Minimalist Gold"],
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600"
  }
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [wishlistCount, setWishlistCount] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Voice Search Activation
  const startVoiceListening = () => {
    setIsListening(true)
    // Simulate speech-to-text input
    setTimeout(() => {
      setSearchQuery("Royal Polki Choker")
      setIsListening(false)
    }, 2500)
  }

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b border-transparent",
          isScrolled 
            ? "bg-black/90 backdrop-blur-md border-white/10 py-4" 
            : "bg-gradient-to-b from-black/80 to-transparent py-6"
        )}
        onMouseLeave={() => setHoveredItem(null)}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white hover:text-[#d4af37] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 relative group">
            <h1 className="text-2xl md:text-3xl text-white font-cinematic tracking-widest uppercase">
              Aura
            </h1>
            <div className="absolute -bottom-2 left-0 w-0 h-[1px] luxury-gradient group-hover:w-full transition-all duration-500"></div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <div 
                key={item.name}
                onMouseEnter={() => setHoveredItem(item.hasMega ? item.name : null)}
                className="relative py-2"
              >
                <Link 
                  href={item.name === "Admin" ? "/admin" : item.name === "Bespoke" ? "/#tryon" : "/products"}
                  className="text-xs font-semibold text-white/80 hover:text-white uppercase tracking-[0.2em] transition-colors relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#d4af37] group-hover:w-full transition-all duration-300 ease-out"></span>
                </Link>
              </div>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-6 text-white/80">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="hover:text-[#d4af37] transition-colors"
            >
              <Search size={18} />
            </button>
            <Link href="/admin" className="hidden md:block hover:text-[#d4af37] transition-colors">
              <User size={18} />
            </Link>
            <button 
              onClick={() => setWishlistCount(prev => prev + 1)}
              className="hover:text-[#d4af37] transition-colors relative group"
            >
              <Heart size={18} className={wishlistCount > 0 ? "fill-[#d4af37] text-[#d4af37]" : ""} />
              {wishlistCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-[#d4af37] text-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </button>
            <button className="hover:text-[#d4af37] transition-colors relative group">
              <ShoppingBag size={18} />
              <span className="absolute -top-2 -right-2 bg-[#d4af37] text-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>

        </div>

        {/* Mega Menu Dropdown */}
        <AnimatePresence>
          {hoveredItem && MEGA_MENU_DATA[hoveredItem] && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 w-full bg-black/95 border-b border-white/10 backdrop-blur-md z-40 py-12"
              onMouseEnter={() => setHoveredItem(hoveredItem)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="container mx-auto px-12 grid grid-cols-1 md:grid-cols-3 gap-12">
                
                {/* Column 1: Links */}
                <div>
                  <h3 className="text-[#d4af37] text-xs uppercase tracking-widest mb-6 font-bold">
                    {MEGA_MENU_DATA[hoveredItem].title}
                  </h3>
                  <ul className="space-y-4">
                    {MEGA_MENU_DATA[hoveredItem].items.map((subItem) => (
                      <li key={subItem}>
                        <Link 
                          href="/products" 
                          className="text-white/60 hover:text-white text-sm transition-colors duration-300 font-light hover:underline underline-offset-4"
                        >
                          {subItem}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Highlights */}
                <div>
                  <h3 className="text-white/40 text-xs uppercase tracking-widest mb-6 font-semibold">
                    Curated Experience
                  </h3>
                  <p className="text-white/80 font-serif italic text-lg leading-relaxed mb-4">
                    &quot;Every design tells a timeless story of royalty, craftsmanship, and pure gold heritage.&quot;
                  </p>
                  <Link 
                    href="/products"
                    className="text-[#d4af37] text-xs uppercase tracking-widest font-semibold hover:underline"
                  >
                    View Selection &rarr;
                  </Link>
                </div>

                {/* Column 3: Banner/Image */}
                <div className="relative aspect-[16/10] overflow-hidden border border-white/10 rounded">
                  <Image 
                    src={MEGA_MENU_DATA[hoveredItem].image} 
                    alt="Category visual" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                    className="object-cover hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                    <span className="text-white text-xs uppercase tracking-widest font-bold">
                      Limited High-Jewelry Edition
                    </span>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "100vh" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-lg overflow-hidden border-t border-white/10"
            >
              <div className="flex flex-col items-center py-12 space-y-6">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link 
                      href={item.name === "Admin" ? "/admin" : "/products"}
                      className="text-xl font-cinematic text-white/80 hover:text-[#d4af37] uppercase tracking-widest"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Cinematic Voice/Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[999] flex flex-col justify-center items-center px-6"
          >
            {/* Close */}
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-8 right-8 text-white/60 hover:text-white transition-colors"
            >
              <X size={32} />
            </button>

            <div className="max-w-2xl w-full text-center space-y-12">
              <h2 className="text-white/40 text-xs uppercase tracking-[0.3em]">
                Discover Aura Showroom
              </h2>
              
              {/* Search Bar Input */}
              <div className="relative border-b border-white/20 pb-4 flex items-center">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for Royal Polki, Diamond Rings..." 
                  className="w-full bg-transparent text-white text-3xl font-serif placeholder-white/20 focus:outline-none pr-12"
                />
                
                {/* Voice button */}
                <button 
                  onClick={startVoiceListening}
                  className={cn(
                    "p-3 rounded-full hover:bg-white/10 transition-colors text-[#d4af37]",
                    isListening && "animate-ping bg-[#d4af37]/20 text-white"
                  )}
                >
                  {isListening ? <Mic size={24} /> : <Mic size={24} />}
                </button>
              </div>

              {/* Listening Indicator */}
              {isListening && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center justify-center gap-3 text-white/60"
                >
                  <span className="w-2.5 h-2.5 bg-[#d4af37] rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
                  <span className="w-2.5 h-2.5 bg-[#d4af37] rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                  <span className="w-2.5 h-2.5 bg-[#d4af37] rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
                  <span className="text-xs uppercase tracking-widest">Listening for search term...</span>
                </motion.div>
              )}

              {/* Suggestions */}
              <div className="text-left space-y-4">
                <h4 className="text-white/40 text-xs uppercase tracking-wider">Trending Collections</h4>
                <div className="flex flex-wrap gap-3">
                  {["Polki Choker", "Solitaire", "Emerald Bangle", "Wedding Bands"].map((term) => (
                    <button 
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="px-4 py-2 bg-white/5 border border-white/10 hover:border-[#d4af37] hover:text-[#d4af37] text-white/70 text-xs uppercase tracking-widest transition-all rounded-full"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
