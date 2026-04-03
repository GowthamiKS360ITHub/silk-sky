import { MapPin, Mail, Phone } from "lucide-react";
import solivareLogo from "@/assets/solivare-logo.jpeg"

const Footer = () => (
  <footer className="bg-primary py-16">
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
        </div>

        <div>
          <h4 className="text-primary-foreground font-semibold text-base uppercase tracking-wider mb-4 font-sans">Offices</h4>
          <div className="space-y-3">
            <div className="flex items-start gap-2 text-primary-foreground/60 text-base font-sans">
              <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
              <span>Av. Julius Nyerere, Maputo, Mozambique</span>
            </div>
            <div className="flex items-start gap-2 text-primary-foreground/60 text-base font-sans">
              <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
              <span> India</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-primary-foreground font-semibold text-base uppercase tracking-wider mb-4 font-sans">Contact</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-primary-foreground/60 text-base font-sans">
              <Mail size={14} className="text-gold flex-shrink-0" />
              <span>sales@solivare-travel.com</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/60 text-base font-sans">
              <Phone size={14} className="text-gold flex-shrink-0 text-base" />
              <span>+258 84 000 0000</span>
            </div>
            <p className="text-primary-foreground/50 text-base mt-3  font-sans">
              Mon–Sat: 08:00–18:00<br />After hours: 24/7 support
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-8 text-center">
        <p className="text-primary-foreground/40 text-base text-base">
          © 2026 Solivare Trips & Tours. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
