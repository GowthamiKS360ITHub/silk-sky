import { Briefcase, FileText, Car, Palmtree, Users, Hotel, Shield } from "lucide-react";

const services = [
  { icon: Briefcase, title: "Corporate Travel Management" },
  { icon: FileText, title: "Visa & Passport Assistance" },
  { icon: Car, title: "Car Rental Services" },
  { icon: Palmtree, title: "Holiday Packages" },
  { icon: Users, title: "MICE Events" },
  { icon: Hotel, title: "Hotel Booking" },
  { icon: Shield, title: "Travel Insurance" },
];

const ServicesSection = () => (
  <section id="services" className="py-20 md:py-28 bg-secondary">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">Our Services</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
          Comprehensive Travel Solutions
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {services.map((s) => (
          <div
            key={s.title}
            className="group bg-card border border-border rounded-lg p-6 text-center hover:border-gold/40 hover:shadow-lg transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/10 transition-colors">
              <s.icon className="text-primary group-hover:text-gold transition-colors" size={24} />
            </div>
            <h3 className="text-sm font-semibold text-foreground">{s.title}</h3>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
