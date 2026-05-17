import { Metadata } from "next";
import ProductsClient from "@/components/product/ProductsClient";

export const metadata: Metadata = {
  title: "All Collections | Aura Luxury Jewellery",
  description: "Explore the curated selection of premium jewellery collections, featuring diamonds, gold, and bespoke designs.",
};

export default function ProductsPage() {
  return (
    <section className="min-h-screen bg-black py-32 overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        <h1 className="text-4xl md:text-5xl text-white font-cinematic uppercase tracking-wide text-center">
          Our Collections
        </h1>
        <p className="text-white/40 text-center font-serif italic mt-2">
          Handcrafted masterpieces from our private vault
        </p>
      </div>
      <ProductsClient />
    </section>
  );
}
