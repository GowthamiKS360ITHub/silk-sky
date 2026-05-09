import {
  Briefcase,
  FileText,
  Car,
  Palmtree,
  Users,
  Hotel,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Briefcase,
    title: "Corporate Travel",
    desc: "End-to-end corporate travel solutions ensuring efficiency and seamless journeys.",
  },
  {
    icon: FileText,
    title: "Visa Assistance",
    desc: "Complete visa and passport support for global destinations.",
  },
  {
    icon: Car,
    title: "Car Rentals",
    desc: "Flexible and safe transportation services tailored to your needs.",
  },
  {
    icon: Palmtree,
    title: "Holiday Packages",
    desc: "Customized global holiday experiences for every traveler.",
  },
  {
    icon: Users,
    title: "MICE Events",
    desc: "Professional handling of meetings, conferences, and exhibitions.",
  },
  {
    icon: Hotel,
    title: "Hotel Booking",
    desc: "Best hotel deals worldwide with our strong network.",
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="bg-white py-20 md:py-28 overflow-hidden"
    >
      <div className="container mx-auto px-6">
        {/* Top Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[#00C2CB] uppercase tracking-[0.1em] text-xl font-semibold">
            Our Services
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#061626] leading-tight">
            Travel Solutions Designed
            <br />
            For Every Journey
          </h2>

          <p className="mt-6 text-slate-600 text-lg leading-relaxed">
            From corporate travel and visa assistance to luxury holidays and
            hotel bookings, we provide seamless travel experiences worldwide.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative rounded-[2rem] border border-slate-100 bg-[#f8fbff] p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Hover Top Border */}
              <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#0038A8] to-[#00C2CB] rounded-full transition-all duration-500 group-hover:w-full" />

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center transition-all duration-300 group-hover:bg-[#0038A8]">
                <service.icon
                  size={28}
                  className="text-[#00C2CB] group-hover:text-white"
                />
              </div>

              {/* Title */}
              <h3 className="mt-8 text-2xl font-semibold text-[#061626]">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-slate-600 leading-relaxed text-base">
                {service.desc}
              </p>

              {/* Background Glow */}
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-[#0038A8]/0 to-[#00C2CB]/0 group-hover:from-[#0038A8]/5 group-hover:to-[#00C2CB]/10 transition-all duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;