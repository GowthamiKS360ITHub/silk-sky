import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => (
  <section id="contact" className="py-20 md:py-28 bg-secondary">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">Contact</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Get in Touch</h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Info */}
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
              <MapPin className="text-gold" size={18} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Maputo Office</h4>
              <p className="text-muted-foreground text-sm">Av. Julius Nyerere, Maputo, Mozambique</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
              <MapPin className="text-gold" size={18} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">India Branch</h4>
              <p className="text-muted-foreground text-sm">Mumbai, India</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
              <Phone className="text-gold" size={18} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">24/7 Support</h4>
              <p className="text-muted-foreground text-sm">+258 84 000 0000</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
              <Mail className="text-gold" size={18} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Email</h4>
              <p className="text-muted-foreground text-sm">sales@solivare-travel.com</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
              <Clock className="text-gold" size={18} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Working Hours</h4>
              <p className="text-muted-foreground text-sm">Mon–Sat: 08:00–18:00 | After hours: 24/7 support</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
          <h3 className="text-xl font-display font-semibold text-foreground mb-6">Send us a message</h3>
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-gold/40"
            />
            <textarea
              rows={4}
              placeholder="Your Message"
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 resize-none"
            />
            <Button className="w-full bg-gold text-accent-foreground hover:bg-gold-dark font-semibold py-3">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
