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

  <section  id="about" className="py-20 md:py-28 bg-gradient-to-b from-background to-muted/30">
    <div className="container grid lg:grid-cols-2 gap-16 items-center">

      <div className="relative group">
        <img
          src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1"
          alt="Travel"
          className="rounded-2xl shadow-xl object-cover w-full h-[400px] group-hover:scale-105 transition duration-500"
        />

        
      </div>

      <div>
        <p className="text-gold font-semibold text-xl uppercase tracking-widest mb-3">
          About Us
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-foreground leading-tight font-sans">
          Leading Travel Management
          <span className="block text-gold mt-2 font-sans">
            From Maputo to the World
          </span>
        </h2>

        <p className="mt-8 text-gray-700 text-lg leading-relaxed font-medium font-sans">
          Solivare Trips is a leading travel management agency based in Maputo,
          Mozambique with global reach, dedicated to simplifying every aspect of
          your travel experience.
        </p>

        <div className="mt-10 space-y-6">
          {cards.map((card) => (
            <div
              key={card.title}
              className="flex items-start gap-4 group"
            >
              <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center group-hover:bg-gold transition">
                <card.icon className="text-gold group-hover:text-white" size={22} />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground font-sans">
                  {card.title}
                </h3>
                <p className="text-muted-foreground text-base">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  </section>
);

export default AboutSection;