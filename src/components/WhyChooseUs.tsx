import { Layers, Globe, UserCheck, Zap, BadgeDollarSign } from "lucide-react";

const reasons = [
  { icon: Layers, title: "One-Stop Solution", desc: "All travel needs under one roof" },
  { icon: Globe, title: "Global Network", desc: "Partners across 50+ countries" },
  { icon: UserCheck, title: "Experienced Team", desc: "20+ multilingual professionals" },
  { icon: Zap, title: "Fast Response", desc: "Quick turnaround on all requests" },
  { icon: BadgeDollarSign, title: "Best Pricing", desc: "Competitive rates guaranteed" },
];

const WhyChooseUs = () => (
  <section id="why-us" className="py-20 md:py-28 bg-secondary">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">Why Choose Us</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          The Solivare Advantage
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {reasons.map((r) => (
          <div key={r.title} className="text-center group">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <r.icon className="text-gold" size={28} />
            </div>
            <h3 className="font-semibold text-foreground text-sm mb-1">{r.title}</h3>
            <p className="text-muted-foreground text-xs">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
