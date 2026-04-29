import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {

  const inputStyle = "w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold/20 focus:border-gold transition-all text-sm";

  return (
    <section id="contact" className="py-24 bg-white text-slate-900">
      <div className="container max-w-5xl mx-auto px-6">


        <div className="text-center mb-16">
          <h2 className="text-[#f39200] uppercase text-xl font-sans font-semibold tracking-wider mb-2 ">
            Contact
          </h2>
          <h3 className="text-3xl md:text-4xl font-semibold font-sans">
            Get in Touch with us
          </h3>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-6"></div>
        </div>



        <div className="flex justify-center">
          <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-8 md:p-10 font-sans text-center w-full max-w-xl bg-blue-50">
            <h3 className="text-xl font-semibold mb-6 font-sans">
              Send us a message
            </h3>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4 font-sans">
                <input type="text" placeholder="Full Name" className={inputStyle} />
                <input type="email" placeholder="Email Address" className={inputStyle} />
              </div>

              <input type="text" placeholder="Subject" className={inputStyle} />

              <textarea
                rows={4}
                placeholder="Your Message"
                className={`${inputStyle} resize-none`}
              />

              <Button className="w-full bg-gold hover:bg-gold/90 text-white py-6 rounded-lg font-semibold transition-all font-sans">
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