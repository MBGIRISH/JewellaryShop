import HeroSection from "@/components/home/HeroSection";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import TrendingCollections from "@/components/home/TrendingCollections";
import CelebrityCollection from "@/components/home/CelebrityCollection";
import VirtualTryOn from "@/components/home/VirtualTryOn";
import AiRecommendation from "@/components/home/AiRecommendation";
import Testimonials from "@/components/home/Testimonials";
import StoreLocatorPreview from "@/components/home/StoreLocatorPreview";
import FloatingParticles from "@/components/ui/FloatingParticles";

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-hidden relative">
      <FloatingParticles />
      <HeroSection />
      <CategoryShowcase />
      <TrendingCollections />
      <CelebrityCollection />
      <VirtualTryOn />
      <AiRecommendation />
      <Testimonials />
      <StoreLocatorPreview />
      
      {/* Luxury Membership Banner */}
      <section className="py-24 bg-black border-t border-white/5 relative">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl text-white font-cinematic uppercase tracking-wide mb-8">
            Experience the <span className="italic font-serif text-white/80 lowercase">Extraordinary</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto font-light leading-relaxed mb-12">
            Join our exclusive membership program to access private collections, bespoke design services, and VIP event invitations.
          </p>
          <button className="px-12 py-4 bg-[#d4af37] text-black text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors duration-500">
            Join the Aura Club
          </button>
        </div>
      </section>
    </main>
  );
}
