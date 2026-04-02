import { Check, Users, Gift, Presentation, LayoutGrid } from "lucide-react";
import corporateImg from "@/assets/corporate-travel.jpg";

const ctmFeatures = [
  "Travel desk setup",
  "Cost control & reporting",
  "Dedicated account manager",
  "SLA-based services",
  "24/7 emergency support",
];

const miceCards = [
  { icon: Users, title: "Meetings", desc: "Professional meeting coordination and venue sourcing" },
  { icon: Gift, title: "Incentives", desc: "Reward programs and incentive travel planning" },
  { icon: Presentation, title: "Conferences", desc: "End-to-end conference management and logistics" },
  { icon: LayoutGrid, title: "Exhibitions", desc: "Exhibition planning, booth setup, and attendee management" },
];

const FeaturedServices = () => (
  <section className="py-20 md:py-28 bg-background">
    <div className="container">
      {/* Corporate Travel Management */}
      <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
        <div>
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">Featured</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
            Corporate Travel Management
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            We provide end-to-end corporate travel solutions, ensuring your business trips are efficient, cost-effective, and hassle-free.
          </p>
          <ul className="space-y-4">
            {ctmFeatures.map((f) => (
              <li key={f} className="flex items-center gap-3 text-foreground">
                <div className="w-6 h-6 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0">
                  <Check className="text-gold" size={14} />
                </div>
                <span className="text-sm">{f}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl overflow-hidden shadow-2xl">
          <img
            src={corporateImg}
            alt="Corporate travel management"
            className="w-full h-full object-cover"
            loading="lazy"
            width={800}
            height={600}
          />
        </div>
      </div>

      {/* MICE */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">MICE</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Meetings, Incentives, Conferences & Exhibitions
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {miceCards.map((card) => (
          <div
            key={card.title}
            className="group bg-primary rounded-lg p-7 text-center hover:bg-navy-light transition-colors duration-300"
          >
            <card.icon className="text-gold mx-auto mb-4" size={32} />
            <h3 className="text-lg font-display font-semibold text-primary-foreground mb-2">{card.title}</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedServices;
