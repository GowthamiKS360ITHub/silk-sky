import { Eye, Award, Monitor } from "lucide-react";

const cards = [
  {
    icon: Eye,
    title: "Vision",
    desc: "To be a global leader in travel services, delivering exceptional value and seamless experiences worldwide.",
  },
  {
    icon: Award,
    title: "Expertise",
    desc: "20+ multilingual professionals providing a comprehensive one-stop-shop approach to all your travel needs.",
  },
  {
    icon: Monitor,
    title: "Technology",
    desc: "Powered by Amadeus & Travelport systems for real-time booking, efficiency, and competitive pricing.",
  },
];

const AboutSection = () => (
  <section id="about" className="py-20 md:py-28 bg-background">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">About Us</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Leading Travel Management from Maputo to the World
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Solivare Trips is a leading travel management agency based in Maputo, Mozambique with global reach, dedicated to simplifying every aspect of your travel.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((card) => (
          <div
            key={card.title}
            className="group bg-card border border-border rounded-lg p-8 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/20 transition-colors">
              <card.icon className="text-gold" size={26} />
            </div>
            <h3 className="text-xl font-display font-semibold text-foreground mb-3">{card.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
