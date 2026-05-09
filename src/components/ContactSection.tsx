import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  const inputStyle =
    "w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-[#00C2CB] focus:ring-4 focus:ring-[#00C2CB]/10";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#f8fbff] py-20 md:py-28"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-400/10 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 blur-3xl rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[#00C2CB] uppercase tracking-[0.1em] text-xl font-semibold">
            Contact Us
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#061626] leading-tight">
            Send Us A
            <span className="text-[#0038A8]"> Message</span>
          </h2>

          <p className="mt-6 text-slate-600 text-lg leading-relaxed">
            Have questions about travel, bookings, visas, or corporate
            services? Our team is ready to assist you.
          </p>
        </div>

        {/* Contact Form */}
        <div className="mt-16 max-w-xl mx-auto">
          <div className="rounded-[2.5rem] bg-white border border-slate-100 shadow-2xl p-8 md:p-12">
            <form
              className="space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >
              {/* Name + Email */}
              <div className="grid sm:grid-cols-2 gap-5">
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

              {/* Subject */}
              <input
                type="text"
                placeholder="Subject"
                className={inputStyle}
              />

              {/* Message */}
              <textarea
                rows={6}
                placeholder="Your Message"
                className={`${inputStyle} resize-none`}
              />

              {/* Button */}
              <Button className="group w-full rounded-2xl bg-gradient-to-r from-[#0038A8] to-[#00C2CB] py-7 text-base font-semibold text-white shadow-lg hover:shadow-cyan-500/30 transition-all duration-300">
                <span>Send Message</span>

                <Send
                  size={18}
                  className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;