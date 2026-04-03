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
            className="h-12 md:h-16 w-auto object-contain rounded-md"
          />
          <p className="text-primary-foreground/60 text-sm leading-relaxed">
            Your complete travel management partner, delivering exceptional service from Mozambique to the world.
          </p>
        </div>

        <div>
          <h4 className="text-primary-foreground font-semibold text-sm uppercase tracking-wider mb-4">Offices</h4>
          <div className="space-y-3">
            <div className="flex items-start gap-2 text-primary-foreground/60 text-sm">
              <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
              <span>Av. Julius Nyerere, Maputo, Mozambique</span>
            </div>
            <div className="flex items-start gap-2 text-primary-foreground/60 text-sm">
              <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
              <span> India</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-primary-foreground font-semibold text-sm uppercase tracking-wider mb-4">Contact</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-primary-foreground/60 text-sm">
              <Mail size={14} className="text-gold flex-shrink-0" />
              <span>sales@solivare-travel.com</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/60 text-sm">
              <Phone size={14} className="text-gold flex-shrink-0" />
              <span>+258 84 000 0000</span>
            </div>
            <p className="text-primary-foreground/50 text-xs mt-3">
              Mon–Sat: 08:00–18:00<br />After hours: 24/7 support
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-8 text-center">
        <p className="text-primary-foreground/40 text-sm">
          © 2026 Solivare Trips & Tours. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
