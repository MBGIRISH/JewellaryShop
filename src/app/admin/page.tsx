"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { PRODUCTS, Product } from "@/data/products"
import { 
  TrendingUp, 
  Package, 
  ShoppingBag, 
  Users, 
  Plus, 
  Trash2, 
  Sparkles, 
  BarChart3, 
  Map, 
  Eye, 
  Sliders 
} from "lucide-react"
import Image from "next/image"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"analytics" | "products" | "orders" | "heatmaps">("analytics")
  const [productList, setProductList] = useState<Product[]>(PRODUCTS)
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: "",
    price: "",
    category: "Gold",
    purity: "22K Gold",
    weight: "10g",
    description: "",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800"
  })

  // Simulated Orders
  const [orders, setOrders] = useState([
    { id: "ORD-0891", customer: "Lady Evelyn Cavendish", item: "Royal Polki Choker", price: "$12,500", status: "Transit", date: "May 17, 2026" },
    { id: "ORD-0892", customer: "Countess Sofia Romanov", item: "Diamond Solitaire Ring", price: "$8,200", status: "Preparing", date: "May 16, 2026" },
    { id: "ORD-0893", customer: "Duchess Sarah Churchill", item: "Emerald Gold Bangle", price: "$4,500", status: "Delivered", date: "May 15, 2026" }
  ])

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newProduct.name || !newProduct.price) return
    const id = (productList.length + 1).toString()
    const addedProduct: Product = {
      id,
      name: newProduct.name,
      price: newProduct.price,
      image: newProduct.image || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
      category: newProduct.category || "Gold",
      description: newProduct.description || "A masterfully crafted signature creation.",
      purity: newProduct.purity,
      weight: newProduct.weight
    }
    setProductList([addedProduct, ...productList])
    setNewProduct({
      name: "",
      price: "",
      category: "Gold",
      purity: "22K Gold",
      weight: "10g",
      description: "",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800"
    })
  }

  const handleDeleteProduct = (id: string) => {
    setProductList(productList.filter(p => p.id !== id))
  }

  return (
    <div className="min-h-screen bg-[#070707] text-white pt-28 pb-16 font-sans">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 border-b border-white/5 pb-8">
          <div>
            <h1 className="text-3xl md:text-4xl text-white font-cinematic uppercase tracking-widest flex items-center gap-3">
              Maison <span className="text-[#d4af37]">Aura</span> Admin
            </h1>
            <p className="text-white/40 text-xs tracking-widest uppercase mt-1">Real-time luxury suite & inventory controls</p>
          </div>
          
          {/* Tabs */}
          <div className="flex bg-white/5 border border-white/10 rounded-full p-1 self-stretch md:self-auto overflow-x-auto">
            {(["analytics", "products", "orders", "heatmaps"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300 ${
                  activeTab === tab 
                    ? "bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/20" 
                    : "text-white/60 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content Tabs */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            
            {/* 1. ANALYTICS / OVERVIEW */}
            {activeTab === "analytics" && (
              <div className="space-y-8">
                {/* Metric Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { title: "Maison Valuation", value: "$4.82M", change: "+14.2%", icon: TrendingUp },
                    { title: "Bespoke Vault Pieces", value: productList.length, change: "Active CMS", icon: Package },
                    { title: "Active Transactions", value: "148 Today", change: "+8.3%", icon: ShoppingBag },
                    { title: "Boutique Visitors", value: "1,290", change: "92 Live", icon: Users }
                  ].map((card, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-lg relative overflow-hidden group hover:border-[#d4af37]/50 transition-all duration-300">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-[#d4af37]/5 rounded-full blur-2xl group-hover:bg-[#d4af37]/10 transition-colors" />
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-white/50 text-xs uppercase tracking-widest">{card.title}</span>
                        <card.icon className="text-[#d4af37] w-5 h-5" />
                      </div>
                      <h3 className="text-3xl font-serif text-white mb-2">{card.value}</h3>
                      <span className="text-xs text-green-400 font-medium">{card.change}</span>
                    </div>
                  ))}
                </div>

                {/* Simulated Chart */}
                <div className="bg-white/5 border border-white/10 p-8 rounded-lg">
                  <h3 className="text-lg uppercase tracking-wider font-semibold mb-6 flex items-center gap-2">
                    <BarChart3 className="text-[#d4af37]" size={18} /> Performance Trajectory
                  </h3>
                  <div className="h-64 flex items-end justify-between gap-4 pt-10 border-b border-white/10 relative">
                    {[35, 48, 62, 55, 78, 90, 85, 110, 98, 120, 140, 135].map((val, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                        <div className="text-[10px] text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity font-bold">{`$${val}k`}</div>
                        <div 
                          className="w-full bg-gradient-to-t from-[#d4af37]/10 to-[#d4af37] rounded-t-sm transition-all duration-1000 origin-bottom"
                          style={{ height: `${val / 1.5}%` }}
                        />
                        <span className="text-[10px] text-white/40 uppercase mt-2">{["J","F","M","A","M","J","J","A","S","O","N","D"][i]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. PRODUCT CMS */}
            {activeTab === "products" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Form to Add Product */}
                <div className="bg-white/5 border border-white/10 p-8 rounded-lg h-fit">
                  <h3 className="text-lg uppercase tracking-wider font-semibold mb-6 flex items-center gap-2">
                    <Sparkles className="text-[#d4af37]" size={18} /> Register Masterpiece
                  </h3>
                  <form onSubmit={handleAddProduct} className="space-y-4">
                    <div>
                      <label className="block text-white/50 text-[10px] uppercase tracking-widest mb-1">Creation Name</label>
                      <input 
                        type="text" 
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        placeholder="e.g. Sapphire Cascade Tiara" 
                        className="w-full bg-black/40 border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/50 text-[10px] uppercase tracking-widest mb-1">Price (USD)</label>
                        <input 
                          type="text" 
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                          placeholder="$18,500" 
                          className="w-full bg-black/40 border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-white/50 text-[10px] uppercase tracking-widest mb-1">Category</label>
                        <select 
                          value={newProduct.category}
                          onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                          className="w-full bg-[#0d0d0d] border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
                        >
                          <option value="Gold">Gold</option>
                          <option value="Diamond">Diamond</option>
                          <option value="Bridal">Bridal</option>
                          <option value="Rings">Rings</option>
                          <option value="Earrings">Earrings</option>
                          <option value="Bracelets">Bracelets</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/50 text-[10px] uppercase tracking-widest mb-1">Gold Purity</label>
                        <input 
                          type="text" 
                          value={newProduct.purity}
                          onChange={(e) => setNewProduct({ ...newProduct, purity: e.target.value })}
                          placeholder="22K Gold" 
                          className="w-full bg-black/40 border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-white/50 text-[10px] uppercase tracking-widest mb-1">Net Weight</label>
                        <input 
                          type="text" 
                          value={newProduct.weight}
                          onChange={(e) => setNewProduct({ ...newProduct, weight: e.target.value })}
                          placeholder="18.5g" 
                          className="w-full bg-black/40 border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/50 text-[10px] uppercase tracking-widest mb-1">Visual Image URL</label>
                      <input 
                        type="text" 
                        value={newProduct.image}
                        onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                        placeholder="https://unsplash.com/..." 
                        className="w-full bg-black/40 border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#d4af37] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-white/50 text-[10px] uppercase tracking-widest mb-1">Historical Description</label>
                      <textarea 
                        value={newProduct.description}
                        onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                        placeholder="Describe craftsmanship details..." 
                        rows={3}
                        className="w-full bg-black/40 border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-[#d4af37] transition-colors resize-none"
                      />
                    </div>

                    <button className="w-full py-3 bg-[#d4af37] text-black font-bold uppercase tracking-widest text-xs rounded hover:bg-white transition-colors duration-300 flex items-center justify-center gap-2 mt-4">
                      <Plus size={16} /> Publish to Showroom
                    </button>
                  </form>
                </div>

                {/* Showroom Catalog Table */}
                <div className="bg-white/5 border border-white/10 p-8 rounded-lg lg:col-span-2">
                  <h3 className="text-lg uppercase tracking-wider font-semibold mb-6 flex items-center justify-between">
                    <span>Maison Catalogue ({productList.length})</span>
                    <Sliders size={18} className="text-white/40" />
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 text-white/40 text-[10px] uppercase tracking-widest">
                          <th className="pb-4">Product Details</th>
                          <th className="pb-4">Category</th>
                          <th className="pb-4">Weight & Purity</th>
                          <th className="pb-4">Price</th>
                          <th className="pb-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {productList.map((product) => (
                          <tr key={product.id} className="group">
                            <td className="py-4 flex items-center gap-3">
                              <div className="relative w-12 h-12 rounded overflow-hidden bg-white/10">
                                <Image src={product.image} alt={product.name} fill sizes="48px" className="object-cover" />
                              </div>
                              <div>
                                <h4 className="font-serif text-white group-hover:text-[#d4af37] transition-colors">{product.name}</h4>
                                <span className="text-[10px] text-white/40 uppercase tracking-widest">ID: #{product.id}</span>
                              </div>
                            </td>
                            <td className="py-4 text-sm text-white/70">{product.category}</td>
                            <td className="py-4 text-sm">
                              <div className="text-white font-medium">{product.purity || "18K Gold"}</div>
                              <div className="text-white/40 text-xs">{product.weight || "10g"}</div>
                            </td>
                            <td className="py-4 font-serif text-[#d4af37]">{product.price}</td>
                            <td className="py-4 text-right">
                              <button 
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-400 hover:text-red-600 p-2 hover:bg-white/5 rounded transition-all"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* 3. LUXURY ORDERS & STEPPERS */}
            {activeTab === "orders" && (
              <div className="bg-white/5 border border-white/10 p-8 rounded-lg">
                <h3 className="text-lg uppercase tracking-wider font-semibold mb-6 flex items-center gap-2">
                  <ShoppingBag className="text-[#d4af37]" size={18} /> High-Jewelry Transactions
                </h3>
                <div className="space-y-6">
                  {orders.map((order, idx) => (
                    <div key={order.id} className="border border-white/10 p-6 rounded-lg bg-black/40 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span className="text-[#d4af37] font-bold text-sm tracking-widest">{order.id}</span>
                          <span className="text-white/40 text-xs">{order.date}</span>
                        </div>
                        <h4 className="text-xl font-serif">{order.customer}</h4>
                        <p className="text-white/60 text-xs uppercase tracking-widest">{order.item} — {order.price}</p>
                      </div>

                      {/* Luxurious Order Progress Stepper */}
                      <div className="flex items-center gap-2 flex-1 max-w-md w-full justify-between relative">
                        {["Preparing", "Transit", "Delivered"].map((step, sIdx) => {
                          const currentStepIdx = ["Preparing", "Transit", "Delivered"].indexOf(order.status)
                          const isDone = sIdx <= currentStepIdx
                          return (
                            <div key={step} className="flex flex-col items-center relative z-10">
                              <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs transition-colors duration-500 ${
                                isDone 
                                  ? "bg-[#d4af37] border-[#d4af37] text-black shadow-lg shadow-[#d4af37]/35" 
                                  : "bg-black border-white/20 text-white/40"
                              }`}>
                                {sIdx + 1}
                              </div>
                              <span className={`text-[10px] uppercase tracking-widest mt-2 font-medium ${
                                isDone ? "text-[#d4af37]" : "text-white/40"
                              }`}>{step}</span>
                            </div>
                          )
                        })}
                      </div>

                      <div className="flex gap-2">
                        {order.status !== "Delivered" && (
                          <button 
                            onClick={() => {
                              const updated = [...orders]
                              updated[idx].status = order.status === "Preparing" ? "Transit" : "Delivered"
                              setOrders(updated)
                            }}
                            className="px-4 py-2 bg-white/5 border border-white/10 hover:border-[#d4af37] hover:text-[#d4af37] transition-all text-xs uppercase tracking-widest font-semibold"
                          >
                            Advance Status
                          </button>
                        )}
                        <button className="p-2 hover:bg-white/5 border border-transparent hover:border-white/10 rounded transition-all text-white/60 hover:text-white">
                          <Eye size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. WEB HEATMAPS OVERLAY SIMULATOR */}
            {activeTab === "heatmaps" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="bg-white/5 border border-white/10 p-8 rounded-lg lg:col-span-2">
                  <h3 className="text-lg uppercase tracking-wider font-semibold mb-4 flex items-center gap-2">
                    <Map className="text-[#d4af37]" size={18} /> Boutique Showroom Traffic Heatmap
                  </h3>
                  <p className="text-white/50 text-xs mb-6 max-w-lg leading-relaxed">
                    Interactive simulated map visualizing consumer interaction hotspots across our active showcase categories and luxury product galleries.
                  </p>
                  
                  {/* Heatmap Grid Simulator */}
                  <div className="relative aspect-[16/9] border border-white/10 rounded-lg overflow-hidden bg-black/80">
                    <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
                      backgroundImage: "radial-gradient(circle at center, #d4af37 1px, transparent 1px)",
                      backgroundSize: "20px 20px"
                    }}></div>
                    
                    {/* Simulated heat map spots */}
                    {[
                      { x: "25%", y: "30%", size: "180px", color: "rgba(212,175,55,0.45)", label: "Bridal Sets (98%)" },
                      { x: "70%", y: "40%", size: "140px", color: "rgba(212,175,55,0.3)", label: "Solitaire Rings (85%)" },
                      { x: "45%", y: "70%", size: "120px", color: "rgba(212,175,55,0.25)", label: "Bespoke Bangles (74%)" }
                    ].map((spot, idx) => (
                      <div 
                        key={idx}
                        className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center flex-col group cursor-pointer"
                        style={{ left: spot.x, top: spot.y }}
                      >
                        <div 
                          className="rounded-full blur-2xl animate-pulse"
                          style={{ 
                            width: spot.size, 
                            height: spot.size, 
                            backgroundColor: spot.color,
                            animationDuration: `${3 + idx}s`
                          }}
                        />
                        <div className="absolute bg-black/90 border border-[#d4af37]/40 px-3 py-1.5 rounded text-[10px] tracking-widest uppercase font-bold text-white shadow-lg backdrop-blur-md">
                          {spot.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 p-8 rounded-lg h-fit">
                  <h3 className="text-lg uppercase tracking-wider font-semibold mb-4">Engagement Index</h3>
                  <div className="space-y-4 mt-6">
                    {[
                      { name: "Royal Polki Choker", value: "98% Hotspot" },
                      { name: "Diamond Solitaire Ring", value: "85% Hotspot" },
                      { name: "Emerald Gold Bangle", value: "74% Hotspot" },
                      { name: "Pearl Drop Earrings", value: "62% Warmspot" }
                    ].map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-3">
                        <span className="text-white/80 font-serif">{item.name}</span>
                        <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  )
}
