import { Briefcase, FileText, Car, Palmtree, Users, Hotel } from 'lucide-react';

const services = [
  { icon: Briefcase, title: 'Corporate Travel', desc: 'End-to-end corporate travel solutions ensuring efficiency and seamless journeys.' },
  { icon: FileText, title: 'Visa Assistance', desc: 'Complete visa and passport support for global destinations.' },
  { icon: Car, title: 'Car Rentals', desc: 'Flexible and safe transportation services tailored to your needs.' },
  { icon: Palmtree, title: 'Holiday Packages', desc: 'Customized global holiday experiences for every traveler.' },
  { icon: Users, title: 'MICE Events', desc: 'Professional handling of meetings, conferences, and exhibitions.' },
  { icon: Hotel, title: 'Hotel Booking', desc: 'Best hotel deals worldwide with our strong network.' },
];

const ServicesSection = () => (
  <section id= "services" className="py-20 md:py-28 bg-background overflow-hidden">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-[#f39200] uppercase text-xl font-sans font-semibold tracking-wider mb-2">Our Services</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground font-sans">Explore Our Services</h2>
      </div>

    
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <div
            key={s.title}
            className="group relative rounded-2xl p-6 bg-card border border-border hover:border-gold/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold transition">
              <s.icon className="text-gold group-hover:text-black size={26}" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2 font-sans">{s.title}</h3>
            <p className="text-base text-muted-foreground leading-relaxed">{s.desc}</p>
            <div className="absolute inset-0 rounded-2xl bg-gold/10 opacity-0 group-hover:opacity-100 transition duration-300 blur-xl"></div>
          </div>
        ))}
      </div>
      
    </div>
  </section>
);

export default ServicesSection;
