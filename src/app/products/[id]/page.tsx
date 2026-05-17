import { PRODUCTS } from "@/data/products"
import { notFound } from "next/navigation"
import ProductGallery from "@/components/home/ProductGallery"
import Link from "next/link"
import { ChevronRight, Star, Truck, ShieldCheck, MapPin } from "lucide-react"

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params
  const product = PRODUCTS.find((p) => p.id === resolvedParams.id)
  
  if (!product) {
    notFound()
  }

  // Mock additional images for gallery
  const images = [
    product.image,
    "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800"
  ]

  return (
    <div className="min-h-screen bg-black pt-32 pb-24">
      <div className="container mx-auto px-6">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-white/50 uppercase tracking-widest mb-12">
          <Link href="/" className="hover:text-[#d4af37] transition-colors">Home</Link>
          <ChevronRight size={14} className="mx-2" />
          <Link href="/products" className="hover:text-[#d4af37] transition-colors">Collections</Link>
          <ChevronRight size={14} className="mx-2" />
          <span className="text-white">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Gallery */}
          <div>
            <ProductGallery images={images} />
          </div>

          {/* Product Info (Sticky Purchase Card logic applied here) */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-[#d4af37]">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#d4af37" />)}
              </div>
              <span className="text-white/50 text-xs">(124 Reviews)</span>
            </div>

            <h1 className="text-4xl md:text-5xl text-white font-cinematic mb-4">{product.name}</h1>
            <p className="text-2xl text-[#d4af37] font-serif mb-6">{product.price}</p>
            
            <p className="text-white/70 font-light leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-4 mb-8 border-y border-white/10 py-6">
              <div>
                <span className="block text-white/50 text-xs uppercase tracking-widest mb-1">Purity</span>
                <span className="text-white font-medium">{product.purity || "18K Gold"}</span>
              </div>
              <div>
                <span className="block text-white/50 text-xs uppercase tracking-widest mb-1">Weight</span>
                <span className="text-white font-medium">{product.weight || "10g"}</span>
              </div>
              <div>
                <span className="block text-white/50 text-xs uppercase tracking-widest mb-1">Making Charges</span>
                <span className="text-white font-medium">8%</span>
              </div>
              <div>
                <span className="block text-white/50 text-xs uppercase tracking-widest mb-1">Availability</span>
                <span className="text-green-400 font-medium">In Stock</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-4 mb-10">
              <button className="w-full py-4 bg-[#d4af37] text-black font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300">
                Add to Cart
              </button>
              <button className="w-full py-4 border border-white/20 text-white font-medium uppercase tracking-widest hover:border-[#d4af37] hover:text-[#d4af37] transition-colors duration-300">
                Book Virtual Try-On
              </button>
            </div>

            {/* Trust Badges */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-white/70">
                <Truck className="text-[#d4af37]" size={20} />
                <span className="text-sm">Free Insured Shipping globally</span>
              </div>
              <div className="flex items-center gap-4 text-white/70">
                <ShieldCheck className="text-[#d4af37]" size={20} />
                <span className="text-sm">Lifetime Authenticity Guarantee</span>
              </div>
              <div className="flex items-center gap-4 text-white/70">
                <MapPin className="text-[#d4af37]" size={20} />
                <span className="text-sm">Available in 50+ Boutiques</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
