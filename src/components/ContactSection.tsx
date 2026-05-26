import { Send, Mail, Phone, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";

const ContactSection = () => {
  const inputStyle =
    "w-full border-b border-slate-300 bg-transparent px-1 py-4 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-[#00B592] placeholder:text-slate-400";

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 md:py-28 bg-[#f4f9fc]"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1800&auto=format&fit=crop"
          alt="Travel"
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#00CEA6] bg-[#00CEA6]/10 backdrop-blur-sm text-sm md:text-base tracking-[0.20em] text-[#00CEA6] uppercase mb-5 font-['Poppins'] shadow-md">
            Contact Us
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#061626] leading-tight font-['Poppins']">
            Let’s Start Your
            <span className="text-[#00B592]"> Next Journey</span>
          </h2>

          <p className="mt-6 text-slate-600 text-lg leading-relaxed font-['Poppins']">
            Reach out to our travel experts for bookings, corporate travel, visa
            support, and customized packages.
          </p>
        </div>

        {/* Main Layout */}
        <div className="mt-16 grid lg:grid-cols-2 rounded-[2.5rem] overflow-hidden shadow-2xl bg-white">
          {/* LEFT SIDE */}
          <div className="relative bg-[#061626] p-10 md:p-14 text-white overflow-hidden">
            {/* Glow */}
            <div className="absolute top-0 right-0 w-60 h-60 bg-cyan-400/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold leading-tight font-['Poppins']">
                Get In Touch
              </h3>

              <p className="mt-5 text-white/70 leading-relaxed font-['Poppins']">
                Our team is available to help you plan seamless travel
                experiences anywhere in the world.
              </p>

              {/* Contact Info */}
              <div className="mt-12 space-y-8">
                {/* Email */}
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                    <Mail size={24} className="text-[#00B592]" />
                  </div>

                  <div>
                    <p className="font-semibold text-lg font-['Poppins']">
                      Email Address
                    </p>

                    <p className="text-white/60 mt-1 font-['Poppins']">
                      info@silkskytravels.com
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                    <Phone size={24} className="text-[#00B592]" />
                  </div>

                  <div>
                    <p className="font-semibold text-lg font-['Poppins']">
                      Phone Number
                    </p>

                    <p className="text-white/60 mt-1 font-['Poppins']">
                      +91 98765 43210
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                    <MapPin size={24} className="text-[#00B592]" />
                  </div>

                  <div>
                    <p className="font-semibold text-lg font-['Poppins']">
                      Office Address
                    </p>

                    <p className="text-white/60 mt-1 font-['Poppins']">
                      Bangalore, Karnataka, India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="p-10 md:p-14">
            <h3 className="text-3xl font-bold text-[#061626] font-['Poppins']">
              Send Message
            </h3>

            <p className="mt-3 text-slate-500 font-['Poppins']">
              Fill out the form below and our team will contact you shortly.
            </p>

            <form
              className="mt-10 space-y-7"
              onSubmit={(e) => e.preventDefault()}
            >
              {/* Name */}
              <input
                type="text"
                placeholder="Your Name"
                className={inputStyle}
              />

              {/* Email */}
              <input
                type="email"
                placeholder="Email Address"
                className={inputStyle}
              />

              {/* Subject */}
              <input type="text" placeholder="Subject" className={inputStyle} />

              {/* Message */}
              <textarea
                rows={5}
                placeholder="Your Message"
                className={`${inputStyle} resize-none`}
              />

              {/* Button */}
              <Button
                className="
                  group
                  mt-4
                  rounded-2xl
                  bg-gradient-to-r
                  from-[#0038A8]
                  to-[#00B592]
                  px-8
                  py-6
                  text-white
                  text-base
                  font-semibold
                  shadow-lg
                  hover:scale-[1.02]
                  transition-all
                  duration-300
                "
              >
                Send Message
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
