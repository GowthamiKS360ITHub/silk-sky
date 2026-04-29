import { MapPin, Mail, Phone } from "lucide-react";
import solivareLogo from "@/assets/solivare-logo.jpg"
import amadeus from "@/assets/amadeus.jpg";
import sabre from "@/assets/Sabre-featured.jpg";
import travelport from "@/assets/travelport.jpg";

const Footer = () => (

  <footer className="bg-[#0f3d52]/95 backdrop-blur-md border-b border-white/10 pt-10 pb-3">

    <div className="container">
      <div className="grid md:grid-cols-3 gap-10 mb-12">
        <div>
          <img
            src={solivareLogo}
            alt="Solivare Trips Logo"
            className="h-12 md:h-16 w-auto object-contain rounded-md mb-4 "
          />
          <p className="text-primary-foreground/60 text-base leading-relaxed font-sans">
            Your complete travel management partner, delivering exceptional service from Mozambique to the world.
          </p>
          <h4 className="text-primary-foreground font-semibold text-base  tracking-wider mb-4 font-sans mt-8">Global Distribution Partners</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4 mb-4">

            <div className="h-16 w-32 flex items-center justify-center bg-white rounded-md">
              <img
                src={amadeus}
                alt="Amadeus Logo"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="h-16 w-32 flex items-center justify-center bg-white rounded-md">
              <img
                src={travelport}
                alt="Travelport Logo"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="h-16 w-32 flex items-center justify-center bg-white rounded-md">
              <img
                src={sabre}
                alt="Sabre Logo"
                className="max-h-full max-w-full object-contain"
              />
            </div>

          </div>
        </div>

        <div>
          <h4 className="text-primary-foreground font-semibold text-base uppercase tracking-wider mb-4 font-sans">Office Locations</h4>
          <div className="space-y-3">

            <div className="flex items-start gap-2 mb-10 text-primary-foreground/60 text-base font-sans">
              <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
              <span>Mozambique : Av/Rua Ahemd Sekou Toure, Bairro Central, Nº 2671, Maputo, Mozambique</span>
            </div>

            <div className="flex items-start gap-2 text-primary-foreground/60 text-base font-sans">
              <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
              <span>India : SAVIRAM, 1ST CROSS, 228, 39th Main Rd, KAS Officers Colony, BTM Layout 2nd Stage, BTM Layout, Bengaluru, Karnataka 560068</span>
            </div>
          </div>

        </div>

        <div>
          <h4 className="text-primary-foreground font-semibold text-base uppercase tracking-wider mb-4 font-sans">Contact</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-primary-foreground/60 text-base font-sans">
              <Mail size={14} className="text-gold flex-shrink-0" />
              <span>sales.mpm@solivaretrips.com</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/60 text-base font-sans">
              <Phone size={14} className="text-gold flex-shrink-0 text-base" />
              <span>+258 87 784 7719</span>
            </div>
            <p className="text-primary-foreground/50 text-base mt-3  font-sans">
              Mon–Sat: 08:00–18:00<br />After hours: 24/7 support
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-3 text-center">
        <p className="text-primary-foreground/40 text-base text-base">
          © 2026 Solivare Trips & Tours. All rights reserved.
        </p>
      </div>

    </div>
  </footer>
);

export default Footer;
