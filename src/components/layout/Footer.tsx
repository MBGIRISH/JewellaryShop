import Link from "next/link"
import { MapPin, Phone, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#d4af37] opacity-[0.02] blur-[150px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Column */}
          <div>
            <h2 className="text-3xl text-white font-cinematic uppercase tracking-widest mb-6">Aura</h2>
            <p className="text-white/60 text-sm font-light leading-relaxed mb-8">
              Crafting timeless luxury jewellery since 1995. Every piece tells a story of elegance, purity, and unparalleled craftsmanship.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-[#d4af37] hover:border-[#d4af37] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-[#d4af37] hover:border-[#d4af37] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-[#d4af37] hover:border-[#d4af37] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-[#d4af37] hover:border-[#d4af37] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><polygon points="10 15 15 12 10 9"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-sm font-medium uppercase tracking-widest mb-6">Collections</h3>
            <ul className="space-y-4">
              {['Bridal Masterpieces', 'High Jewelry', 'Everyday Elegance', 'Men\'s Collection', 'Gifts under $1000'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-white/60 hover:text-[#d4af37] text-sm transition-colors relative group inline-block">
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#d4af37] group-hover:w-full transition-all duration-300"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-white text-sm font-medium uppercase tracking-widest mb-6">Customer Care</h3>
            <ul className="space-y-4">
              {['Book an Appointment', 'Jewellery Care', 'Ring Size Guide', 'Shipping & Returns', 'FAQ'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-white/60 hover:text-[#d4af37] text-sm transition-colors relative group inline-block">
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#d4af37] group-hover:w-full transition-all duration-300"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-sm font-medium uppercase tracking-widest mb-6">Contact Us</h3>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4">
                <MapPin className="text-[#d4af37] mt-1 shrink-0" size={18} />
                <span className="text-white/60 text-sm leading-relaxed">
                  123 Luxury Avenue, 5th Avenue, New York, NY 10022
                </span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone className="text-[#d4af37] shrink-0" size={18} />
                <span className="text-white/60 text-sm">
                  +1 (800) 123-4567
                </span>
              </li>
              <li className="flex items-center space-x-4">
                <Mail className="text-[#d4af37] shrink-0" size={18} />
                <span className="text-white/60 text-sm">
                  concierge@aurajewels.com
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/40 text-xs tracking-wider">
            &copy; {new Date().getFullYear()} AURA LUXURY JEWELLERY. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-6">
            <Link href="#" className="text-white/40 hover:text-white text-xs uppercase tracking-wider transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-white/40 hover:text-white text-xs uppercase tracking-wider transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
