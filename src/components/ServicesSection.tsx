import { Briefcase, FileText, Car, Palmtree, Users, Hotel } from "lucide-react";

const services = [
  {
    icon: Briefcase,
    title: "Corporate Travel",
    desc: "End-to-end corporate travel solutions ensuring efficiency and seamless journeys.",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: FileText,
    title: "Visa Assistance",
    desc: "Complete visa and passport support for global destinations.",
    img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: Car,
    title: "Car Rentals",
    desc: "Flexible and safe transportation services tailored to your needs.",
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: Palmtree,
    title: "Holiday Packages",
    desc: "Customized global holiday experiences for every traveler.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: Users,
    title: "MICE Events",
    desc: "Professional handling of meetings, conferences, and exhibitions.",
    img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: Hotel,
    title: "Hotel Booking",
    desc: "Best hotel deals worldwide with our strong network.",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="bg-white py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#00CEA6] bg-[#00CEA6]/10 backdrop-blur-sm text-sm md:text-base tracking-[0.20em] text-[#00CEA6] uppercase mb-5 font-['Poppins'] shadow-md">
            Our Services
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#061626] leading-tight tracking-tight font-['Poppins']">
            Travel Solutions Designed
            <br />
            For Every Journey
          </h2>

          <p className="mt-6 text-[#6B7A90] text-lg leading-relaxed font-['Poppins']">
            From corporate travel and visa assistance to luxury holidays and
            hotel bookings, we provide seamless travel experiences worldwide.
          </p>
        </div>

        {/* Scrollable Services */}
        <div className="mt-20 overflow-hidden">
          <div
            className="flex w-max animate-services gap-8 font-['Poppins']
                       hover:[animation-play-state:paused]"
          >
            {[...services, ...services].map((service, index) => (
              <div
                key={index}
                className="
                  group
                  relative
                  w-[340px]
                  h-[420px]
                  flex-shrink-0
                  overflow-hidden
                  rounded-[2rem]
                  transition-all duration-500
                  hover:scale-105
                  hover:-translate-y-4
                  hover:z-20
                  hover:shadow-2xl
                "
              >
                {/* Background Image */}
                <img
                  src={service.img}
                  alt={service.title}
                  className="
                    absolute inset-0 w-full h-full object-cover
                    transition duration-700 ease-out
                    group-hover:scale-125
                  "
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#061626]/95 via-[#061626]/70 to-[#061626]/20" />

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-end h-full p-8">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center group-hover:bg-[#00B592] transition-all duration-300">
                    <service.icon size={28} className="text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="mt-6 text-2xl font-semibold text-white font-['Poppins']">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 text-white/75 leading-relaxed font-['Poppins']">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes servicesScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-services {
          animation: servicesScroll 30s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default ServicesSection;
