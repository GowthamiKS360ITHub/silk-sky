import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {

  const inputStyle = "w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all text-sm";

  return (
    <section id="contact" className="py-24 bg-white text-slate-900">
      <div className="container max-w-5xl mx-auto px-6">

      
        <div className="text-center mb-16">
          <h2 className="text-gold font-bold tracking-[0.2em] uppercase text-xl mb-3 font-sans">
            Contact
          </h2>
          <h3 className="text-3xl md:text-4xl font-semibold font-sans">
            Get in Touch with us
          </h3>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-6"></div>
        </div>

       
        <div className="grid md:grid-cols-2 gap-16 items-start">

          
          <div className="flex flex-col space-y-12">
            
 
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-slate-400  font-sans">
                Our Locations
              </h4>
              <div className="space-y-8">
          
                <div className="flex gap-4 items-start">
                  <div className="mt-1">
                    <MapPin className="text-gold" size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900  font-sans">Maputo, Mozambique</p>
                    <p className="text-slate-500 text-sm leading-relaxed  font-sans">
                      Av. Julius Nyerere, Polana
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="mt-1">
                    <MapPin className="text-gold" size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900  font-sans">India</p>
                    <p className="text-slate-500 text-sm leading-relaxed  font-sans">
                      Branch Office
                    </p>
                  </div>
                </div>
              </div>
            </div>

       
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-slate-400  font-sans">
                Contact Details
              </h4>
              <div className="space-y-4">
                <a 
                  href="tel:+258840000000" 
                  className="flex items-center gap-4 group transition-all"
                >
                  <Phone className="text-gold" size={20} />
                  <span className="text-slate-600 group-hover:text-gold font-medium  font-sans">
                    +258 84 000 0000
                  </span>
                </a>

                <a 
                  href="mailto:sales@solivare-travel.com" 
                  className="flex items-center gap-4 group transition-all"
                >
                  <Mail className="text-gold" size={20} />
                  <span className="text-slate-600 group-hover:text-gold font-medium  font-sans">
                  sales@solivare-travel.com
                  </span>
                </a>
              </div>
            </div>
          </div>

    
          <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-8 md:p-10  font-sans">
            <h3 className="text-xl font-semibold mb-6  font-sans">
              Send us a message
            </h3>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()} >
              <div className="grid sm:grid-cols-2 gap-4  font-sans">
                <input
                  type="text"
                  placeholder="Full Name"
                  className={inputStyle}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className={inputStyle}
                />
              </div>

              <input
                type="text"
                placeholder="Subject"
                className={inputStyle}
              />

              <textarea
                rows={4}
                placeholder="Your Message"
                className={`${inputStyle} resize-none`}
              />

              <Button className="w-full bg-gold hover:bg-gold/90 text-white py-6 rounded-lg font-semibold transition-all  font-sans">
                Send Message
              </Button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;