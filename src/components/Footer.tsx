import {
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import amadues from "@/assets/amadeus.jpg";
import silksky_logo from "@/assets/silksky_logo.jpeg";
import travelport from "@/assets/travelport.jpg";
import sabre from "@/assets/Sabre-featured.jpg";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#061626] text-white pt-20 pb-8 mt-0">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-cyan-400/10 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/10 blur-3xl rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        {/* TOP */}
        <div className="grid lg:grid-cols-[1.3fr_1fr_1fr] gap-14 pb-14 border-b border-white/10">
          {/* BRAND */}
          <div>
            <img
              src={silksky_logo}
              alt="Silksky Trips"
              className="h-16 w-auto object-contain rounded-xl bg-white p-2"
            />

            <p className="mt-6 text-white/65 leading-relaxed max-w-md">
              Your complete travel management partner delivering
              seamless journeys, corporate travel solutions,
              visa assistance, and global travel experiences.
            </p>

            {/* Partners */}
            <div className="mt-10">
              <h4 className="text-sm uppercase tracking-[0.25em] text-[#00C2CB] font-semibold mb-5">
                Global Distribution Partners
              </h4>

              <div className="flex flex-wrap gap-4">
                {[amadues, travelport, sabre].map((logo, i) => (
                  <div
                    key={i}
                    className="h-16 w-32 rounded-2xl bg-white p-3 flex items-center justify-center shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <img
                      src={logo}
                      alt="Partner Logo"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* OFFICES */}
          <div>
            <h3 className="text-2xl font-semibold mb-8">
              Offices
            </h3>

            <div className="space-y-8">
              {/* Mozambique */}
              <div className="flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00C2CB]/10">
                  <MapPin
                    size={22}
                    className="text-[#00C2CB]"
                  />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">
                    Mozambique
                  </h4>

                  <p className="mt-2 text-sm text-white/60 leading-relaxed">
                    Av/Rua Ahemd Sekou Toure, Bairro Central,
                    Nº 2671, Maputo, Mozambique
                  </p>
                </div>
              </div>

              {/* India */}
              <div className="flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00C2CB]/10">
                  <MapPin
                    size={22}
                    className="text-[#00C2CB]"
                  />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">
                    India
                  </h4>

                  <p className="mt-2 text-sm text-white/60 leading-relaxed">
                    SAVIRAM, 1ST CROSS, 228, 39th Main Rd,
                    KAS Officers Colony, BTM Layout 2nd Stage,
                    Bengaluru, Karnataka 560068
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-2xl font-semibold mb-8">
              Contact
            </h3>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00C2CB]/10">
                  <Mail
                    size={22}
                    className="text-[#00C2CB]"
                  />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">
                    Email
                  </h4>

                  <p className="mt-2 text-sm text-white/60">
                    info@silksky.com
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00C2CB]/10">
                  <Phone
                    size={22}
                    className="text-[#00C2CB]"
                  />
                </div>

                <div>
                  <h4 className="font-semibold text-lg">
                    Phone
                  </h4>

                  <p className="mt-2 text-sm text-white/60">
                    +258 87 784 7719
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 mt-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">
                      Operation Hours
                    </p>

                    <p className="text-sm text-white/60 mt-1">
                      Mon – Sat : 08:00 – 18:00
                    </p>
                  </div>

                
                </div>

                <div className="mt-4 h-[1px] bg-white/10" />

                <p className="text-[#00C2CB] text-sm mt-4">
                  24/7 Emergency Support Available
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40 text-center md:text-left">
            © {new Date().getFullYear()} Silksky Trips & Tours.
            All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-white/40">
            <a
              href="#"
              className="hover:text-[#00C2CB] transition"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="hover:text-[#00C2CB] transition"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;