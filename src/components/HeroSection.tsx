import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import { Globe, ArrowRight } from "lucide-react";

const HeroSection = () => (
  <section
    id="home"
    className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
  >

    <div className="absolute inset-0">
      <img
        src={heroBg}
        alt="Travel and Destinations"
        className="w-full h-full object-cover max-w-none"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f3d52]/90 to-[#0f3d52]/60" />
    </div>

    <div className="w-full max-w-7xl mx-auto px-4 relative z-10 text-center md:text-left py-20">
      <div className="max-w-4xl">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight animate-fade-in font-sans">
          Your Complete Travel <br />
          <span className="text-[#f39200]">Management Partner</span>
        </h1>

        <p className="mt-8 text-lg md:text-2xl text-white/80 max-w-2xl leading-relaxed font-sans">
          From corporate travel and visa assistance to MICE events, transportation, and hotel bookings — we navigate the world for you.
        </p>


        <div className="mt-16 flex items-center gap-3 text-white/60 text-sm tracking-widest uppercase">
          <Globe size={18} className="text-[#f39200]" />
          <span>Mozambique <span className="mx-2">|</span> India <span className="mx-2">|</span> Global</span>
        </div>
      </div>
    </div>



  </section>
);

export default HeroSection;