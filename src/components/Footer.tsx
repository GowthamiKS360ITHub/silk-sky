import { MapPin, Mail, Phone } from "lucide-react";
import amadues from "@/assets/amadeus.jpg";
import solivare_logo from "@/assets/solivare-logo.jpg";
import travelport from "@/assets/travelport.jpg";
import sabre from "@/assets/Sabre-featured.jpg";



// Using placeholder logos since physical assets are not present

const Footer = () => (
  <footer className="bg-[#0f3d52]/95 backdrop-blur-md border-b border-white/10 pt-10 pb-3 text-white">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-3 gap-10 mb-12">
        {/* Logo and Global Distribution Partners */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <img
            src={solivare_logo}
            alt="Solivare Trips Logo"
            className="h-12 md:h-16 w-auto object-contain rounded-md mb-4"
          />
          <p className="text-white/60 text-base leading-relaxed font-sans max-w-sm">
            Your complete travel management partner, delivering exceptional service from Mozambique to the world.
          </p>
          <h4 className="text-white font-semibold text-base tracking-wider mb-4 font-sans mt-8 uppercase">Global Distribution Partners</h4>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2 mb-4">
            <div className="h-16 w-32 flex items-center justify-center bg-white rounded-md p-2">
              <img
                src={amadues}
                alt="Amadeus Logo"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="h-16 w-32 flex items-center justify-center bg-white rounded-md p-2">
              <img
                src={travelport}
                alt="Travelport Logo"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="h-16 w-32 flex items-center justify-center bg-white rounded-md p-2">
              <img
                src={sabre}
                alt="Sabre Logo"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>
        </div>

        
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h4 className="text-white font-semibold text-base uppercase tracking-wider mb-4 font-sans border-b border-white/10 pb-2 w-full md:w-auto">Office Locations</h4>
          <div className="space-y-6">
            <div className="flex flex-col items-center md:items-start gap-2 text-white/60 text-base font-sans">
              <div className="flex items-center gap-2 text-orange-400">
                <MapPin size={16} />
                <span className="font-medium text-white/80">Mozambique</span>
              </div>
              <span className="text-sm">Av/Rua Ahemd Sekou Toure, Bairro Central, Nº 2671, Maputo, Mozambique</span>
            </div>

            <div className="flex flex-col items-center md:items-start gap-2 text-white/60 text-base font-sans">
              <div className="flex items-center gap-2 text-orange-400">
                <MapPin size={16} />
                <span className="font-medium text-white/80">India</span>
              </div>
              <span className="text-sm px-4 md:px-0">SAVIRAM, 1ST CROSS, 228, 39th Main Rd, KAS Officers Colony, BTM Layout 2nd Stage, Bengaluru, Karnataka 560068</span>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h4 className="text-white font-semibold text-base uppercase tracking-wider mb-4 font-sans border-b border-white/10 pb-2 w-full md:w-auto">Contact Us</h4>
          <div className="space-y-4">
            <div className="flex flex-col items-center md:items-start gap-2 text-white/60 text-base font-sans">
              <div className="flex items-center gap-2 text-orange-400">
                <Mail size={16} />
                <span className="font-medium text-white/80">Email</span>
              </div>
              <span className="text-sm">Operations@solivaretrips.com</span>
            </div>
            
            <div className="flex flex-col items-center md:items-start gap-2 text-white/60 text-base font-sans">
              <div className="flex items-center gap-2 text-orange-400">
                <Phone size={16} />
                <span className="font-medium text-white/80">Phone</span>
              </div>
              <span className="text-sm">+258 87 784 7719</span>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 w-full">
              <p className="text-white/50 text-sm font-sans">
                <span className="block font-medium text-white/70">Operation Hours:</span>
                Mon–Sat: 08:00–18:00
              </p>
              <p className="text-orange-400 text-sm font-sans mt-1">
                After hours: 24/7 support
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-6 text-center">
        <p className="text-white/40 text-sm">
          © {new Date().getFullYear()} Solivare Trips & Tours. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
