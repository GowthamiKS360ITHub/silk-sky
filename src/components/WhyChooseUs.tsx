import { Layers, Globe, UserCheck, Zap, BadgeDollarSign } from "lucide-react";

const reasons = [
  { icon: Layers, title: "One-Stop Solution", desc: "All travel needs under one roof" },
  { icon: Globe, title: "Global Network", desc: "Partners across 50+ countries" },
  { icon: UserCheck, title: "Experienced Team", desc: "20+ Multilingual professionals" },
  { icon: Zap, title: "Fast Response", desc: "Quick turnaround on all requests" },
  { icon: BadgeDollarSign, title: "Best Pricing", desc: "Competitive rates guaranteed" },
];

const WhyChooseUs = () => (
  <section
    id="why-us"
    className="relative py-20 md:py-28 bg-gradient-to-b from-secondary via-background to-secondary/30 overflow-hidden"
  >

    <div className="absolute top-[-80px] right-[-80px] w-72 h-72 bg-gold/20 rounded-full blur-3xl opacity-30"></div>
    <div className="absolute bottom-[-80px] left-[-80px] w-72 h-72 bg-blue-500/20 rounded-full blur-3xl opacity-30"></div>

    <div className="container relative z-10">
     
      <div className="text-center max-w-3xl mx-auto mb-20">
        <p className="text-[#f39200] uppercase text-xl font-sans font-semibold tracking-wider mb-2">
          Why Choose Us
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-[#0f3d52] font-sans">
          The <span className="text-gold font-sans">Solivare Advantage</span>
        </h2>

        <p className="mt-5 text-muted-foreground text-base md:text-lg font-sans">
          We combine global expertise, advanced technology, and personalized service
          to deliver seamless travel experiences.
        </p>
      </div>

  
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {reasons.map((r) => (
          <div
            key={r.title}
            className="group relative p-[1px] rounded-xl bg-gradient-to-br from-gold/40 to-transparent hover:from-gold transition-all duration-500"
          >
            <div className="bg-card backdrop-blur-xl rounded-xl p-6 text-center h-full border border-white/10 shadow-md group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-300">
              
          
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 group-hover:bg-gold/20 transition-all duration-300">
                <r.icon className="text-gold" size={28} />
              </div>

              <h3 className="font-semibold text-foreground text-base mb-2 font-sans">
                {r.title}
              </h3>

         
              <div className="w-8 h-[2px] bg-gold mx-auto mb-3 opacity-70"></div>

              <p className="text-muted-foreground text-base leading-relaxed">
                {r.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;