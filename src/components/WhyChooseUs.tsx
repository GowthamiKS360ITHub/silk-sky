import { Layers, Globe, UserCheck, Zap, BadgeDollarSign } from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";
import whyChooseUsBg from "../assets/why-choose-us-bg.png";

const reasons = [
  {
    icon: Layers,
    title: "One-Stop Solution",
    desc: "All travel needs under one roof",
  },
  {
    icon: Globe,
    title: "Global Network",
    desc: "Partners across 50+ countries",
  },
  {
    icon: UserCheck,
    title: "Experienced Team",
    desc: "20+ Multilingual professionals",
  },
  {
    icon: Zap,
    title: "Fast Response",
    desc: "Quick turnaround on all requests",
  },
  {
    icon: BadgeDollarSign,
    title: "Best Pricing",
    desc: "Competitive rates guaranteed",
  },
];

const WhyChooseUs = () => {
  return (
    <section
      id="why-us"
      className="relative bg-[#061626] py-20 md:py-28 overflow-hidden"
    >
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 pointer-events-none animate-slow-zoom"
        style={{ backgroundImage: `url(${whyChooseUsBg})` }}
      />

      {/* Ambient Glows */}
      <div className="absolute top-12 left-1/4 w-80 h-80 rounded-full bg-[#0038A8]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 w-96 h-96 rounded-full bg-[#00B592]/10 blur-[130px] pointer-events-none" />

      {/* Floating WhatsApp Icon */}
      <a
        //href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed left-5 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-green-500/50 animate-bounce"
      >
        <FaWhatsapp size={34} className="text-white" />
      </a>

      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#00CEA6]/30 bg-[#00CEA6]/10 backdrop-blur-md text-xs md:text-sm tracking-[0.2em] text-[#00CEA6] uppercase mb-6 font-semibold font-['Poppins'] shadow-lg shadow-[#00CEA6]/5">
            Why Choose Us
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-white leading-tight font-['Poppins']">
            The Silksky
            <span className="bg-gradient-to-r from-[#00CEA6] to-[#00B592] bg-clip-text text-transparent">
              {" "}Advantage
            </span>
          </h2>

          <p className="mt-6 text-white/70 text-lg leading-relaxed font-['Poppins']">
            We combine global expertise, advanced technology, and personalized
            service to deliver seamless travel experiences worldwide.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02] backdrop-blur-xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:bg-white/[0.07] hover:border-[#00B592]/30 hover:shadow-[0_20px_50px_-15px_rgba(0,181,146,0.2)]"
            >
              {/* Top Glow */}
              <div className="absolute top-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#0038A8] to-[#00B592] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              {/* Icon */}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.04] border border-white/5 group-hover:bg-[#00B592] group-hover:border-[#00B592] group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(0,181,146,0.4)] transition-all duration-300">
                <reason.icon
                  size={28}
                  className="text-[#00B592] group-hover:text-white transition-all duration-300"
                />
              </div>

              {/* Title */}
              <h3 className="mt-6 text-xl font-semibold text-white/90 group-hover:text-white transition-colors duration-300 font-['Poppins']">
                {reason.title}
              </h3>

              {/* Divider */}
              <div className="mx-auto mt-4 h-[2px] w-10 rounded-full bg-[#00B592] group-hover:w-16 transition-all duration-300" />

              {/* Description */}
              <p className="mt-4 text-sm leading-relaxed text-white/60 group-hover:text-white/80 transition-colors duration-300 font-['Poppins']">
                {reason.desc}
              </p>

              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0038A8]/0 to-[#00B592]/0 group-hover:from-[#0038A8]/5 group-hover:to-[#00B592]/10 pointer-events-none transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
