import { Send, ListChecks, ThumbsUp, Plane } from "lucide-react";

const steps = [
  { icon: Send, step: "01", title: "Submit Request", desc: "Share your travel requirements with us" },
  { icon: ListChecks, step: "02", title: "Get Best Options", desc: "We curate the best options for you" },
  { icon: ThumbsUp, step: "03", title: "Approve & Book", desc: "Choose and confirm your preferred option" },
  { icon: Plane, step: "04", title: "Travel with Support", desc: "Enjoy 24/7 support throughout your trip" },
];

const HowItWorks = () => (
  <section className="py-20 md:py-28 bg-background">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">Process</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">How It Works</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((s, i) => (
          <div key={s.step} className="relative text-center">
            <div className="text-5xl font-display font-bold text-gold/15 mb-2">{s.step}</div>
            <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
              <s.icon className="text-gold" size={24} />
            </div>
            <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm">{s.desc}</p>
            {i < steps.length - 1 && (
              <div className="hidden lg:block absolute top-14 -right-4 w-8 border-t-2 border-dashed border-gold/30" />
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
