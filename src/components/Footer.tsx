import {
  ArrowUp,
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

import amadeus from "@/assets/amadeus_logo.png";
import silksky_logo from "@/assets/silkSkyGIF.gif";
import sabre from "@/assets/sabre_logo.png";
import travel_port from "@/assets/travelport_logo.png";
import ita from "@/assets/ita_logo.png"

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const partnerLogos = [
    { src: amadeus, alt: "Amadeus", customWidth: "max-w-[100px]" },
    { src: ita, alt: "ITA", customWidth: "max-w-[100px]" },
    { src: travel_port, alt: "Travelport", customWidth: "max-w-[100px]" },
    { src: sabre, alt: "Sabre", customWidth: "max-w-[100px]" },
     
  ];
  const quickLinks = ["Home", "About", "Services", "Contact"];

  const services = [
    "Flight Booking",
    "Hotel Booking",
    "Corporate Travel",
    "Car Rental",
    "MICE Events",
    "Holiday Packages",
  ];

  return (
    <>
      <footer className="relative overflow-hidden bg-[#04111D] text-white">
        {/* BACKGROUND EFFECTS */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-400/10 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/10 blur-3xl rounded-full" />

        <div className="container mx-auto px-6 relative z-10">
          {/* TOP SECTION */}
          <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-12 py-20 border-b border-white/10">
            {/* BRAND */}
            <div>
              <img
                src={silksky_logo}
                alt="SilkSky Trips"
                className="w-44 object-contain"
              />

              <p className="mt-5 text-white/65 leading-relaxed text-sm max-w-sm font-['Poppins']">
                Delivering seamless corporate travel experiences with global
                support, premium services, and technology-driven travel
                management solutions.
              </p>

              {/* SOCIALS */}
              <div className="flex items-center gap-4 mt-8">
                {[
                  Facebook,
                  Instagram,
                  Linkedin,
                  Twitter,
                ].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center hover:bg-[#00CEA6] hover:border-[#00CEA6] transition-all duration-300 hover:-translate-y-1"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* QUICK LINKSs*/}
            <div>
              <h3 className="text-lg font-semibold tracking-wide mb-6 font-['Poppins']">
                Quick Links
              </h3>

              <ul className="space-y-4">
                {quickLinks.map((item, i) => (
                  <li key={i}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="group flex items-center gap-3 text-white/65 hover:text-[#00CEA6] transition-all duration-300 font-['Poppins']"
                    >
                      <ArrowUpRight
                        size={16}
                        className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                      />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* SERVICES */}
            <div>
              <h3 className="text-lg font-semibold tracking-wide mb-6 font-['Poppins']">
                Services
              </h3>

              <ul className="space-y-4">
                {services.map((item, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="group flex items-center gap-3 text-white/65 hover:text-[#00CEA6] transition-all duration-300 font-['Poppins']"
                    >
                      <ArrowUpRight
                        size={16}
                        className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                      />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
               {/* PARTNERS */}
<div>
  <h3 className="text-lg font-semibold tracking-wide mb-6 font-['Poppins']">
    Global Distribution Partners
  </h3>

  <div className="flex flex-wrap items-center gap-5">
    {partnerLogos.map((logo, i) => (
      <div
        key={i}
        className="h-12 px-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center hover:border-[#00CEA6]/40 hover:bg-white/10 transition-all duration-300 hover:scale-105"
      >
        <img
          src={logo.src}
          alt={logo.alt}
          className={`h-auto w-full ${logo.customWidth} object-contain brightness-0 invert opacity-75 hover:opacity-100 transition duration-300`}
        />
      </div>
    ))}
  </div>
</div>
     
          </div>

          {/* BOTTOM BAR */}
          <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/40 text-center md:text-left">
              © {new Date().getFullYear()} SilkSky Trips & Tours. All rights
              reserved.
            </p>

            <div className="flex items-center gap-6 text-sm text-white/40">
              <a
                href="#"
                className="hover:text-[#00CEA6] transition-all duration-300"
              >
                Privacy Policy
              </a>

              <a
                href="#"
                className="hover:text-[#00CEA6] transition-all duration-300"
              >
                Terms & Conditions
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* SCROLL TO TOP */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-50 group"
        aria-label="Scroll to top"
      >
        <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-[#0038A8] to-[#00B592] shadow-2xl hover:scale-110 transition-all duration-300">
          <span className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-20"></span>

          <ArrowUp
            size={24}
            className="text-white relative z-10 group-hover:-translate-y-1 transition-all duration-300"
          />
        </div>
      </button>
    </>
  );
};

export default Footer;