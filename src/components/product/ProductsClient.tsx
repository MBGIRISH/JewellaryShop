"use client";

import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import FilterSidebar from "@/components/product/FilterSidebar";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function ProductsClient() {
  const [displayed, setDisplayed] = useState(PRODUCTS.slice(0, 12));
  const [page, setPage] = useState(1);
  const loader = useRef<HTMLDivElement>(null);

  const loadMore = () => {
    const next = page + 1;
    const newItems = PRODUCTS.slice(0, next * 12);
    setDisplayed(newItems);
    setPage(next);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "200px" }
    );
    if (loader.current) observer.observe(loader.current);
    return () => observer.disconnect();
  }, [page, loadMore]);

  return (
    <div className="container mx-auto px-6 flex gap-8">
      {/* Sidebar */}
      <aside className="hidden lg:block w-64">
        <FilterSidebar />
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        {/* Sorting */}
        <div className="flex justify-end mb-6">
          <select className="bg-[#0a0a0a] text-white px-4 py-2 rounded border border-white/20 focus:outline-none">
            <option value="popularity">Popularity</option>
            <option value="priceLowHigh">Price – Low to High</option>
            <option value="priceHighLow">Price – High to Low</option>
          </select>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {displayed.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
              category={product.category}
            />
          ))}
        </motion.div>

        {/* Sentinel for infinite scroll */}
        <div ref={loader} className="h-16" />
      </div>
    </div>
  );
}
