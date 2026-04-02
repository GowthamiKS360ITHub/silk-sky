import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";
import { Globe } from "lucide-react";

const HeroSection = () => (
  <section
    id="home"
    className="relative min-h-screen flex items-center justify-center pt-20"
  >
    <div className="absolute inset-0">
      <img src={heroBg} alt="Business skyline with airplane" className="w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 bg-navy-dark/75" />
    </div>

    <div className="container relative z-10 text-center py-20 md:py-32">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-tight max-w-4xl mx-auto animate-fade-in-up">
        Your Complete Travel{" "}
        <span className="text-gradient-gold">Management Partner</span>
      </h1>
      <p className="mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed" style={{ animationDelay: "0.15s" }}>
        From corporate travel and visa assistance to MICE events, transportation, and hotel bookings — we handle everything seamlessly.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center" style={{ animationDelay: "0.3s" }}>
        <a href="#contact">
          <Button size="lg" className="bg-gold text-accent-foreground hover:bg-gold-dark font-semibold px-8 text-base">
            Get a Quote
          </Button>
        </a>
        <a href="#contact">
          <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 text-base">
            Contact Us
          </Button>
        </a>
      </div>

      <div className="mt-12 flex items-center justify-center gap-2 text-primary-foreground/60 text-sm">
        <Globe size={16} />
        <span>Serving clients globally from Mozambique to India</span>
      </div>
    </div>
  </section>
);

export default HeroSection;
