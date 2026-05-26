import { CheckCircle2, ArrowRight } from "lucide-react";

const ctmFeatures = [
  "Dedicated Travel Desk with 24/7 backup facility",
  "Senior Key Account Manager for personalized service",
  "MIS Tracking & real-time reporting for budget control",
  "Travel Policy formulation and implementation support",
  "Strict Service Level Agreements (SLA)",
  "Negotiated airfares & cost optimization",
];

const FeaturedServices = () => {
  return (
    <section id="featured" className="bg-[#f8fbff] py-20 md:py-28">
      <div className="container mx-auto px-6">
        {/* TOP */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#00CEA6] bg-[#00CEA6]/10 backdrop-blur-sm text-sm md:text-base tracking-[0.20em] text-[#00CEA6] uppercase mb-5 font-['Poppins'] shadow-md">
            Corporate Travels
          </span>

          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#061626] leading-tight font-['Poppins']">
            Smart Travel Solutions
            <br />
            For Modern Businesses
          </h2>

          <p className="mt-5 text-slate-600 text-lg leading-relaxed font-['Poppins']">
            Efficient corporate travel management with personalized support,
            cost savings, and seamless travel experiences.
          </p>
        </div>

        {/* MAIN CARD */}
        <div className="mt-14 rounded-[2.5rem] overflow-hidden bg-white shadow-2xl border border-slate-100">
          <div className="grid lg:grid-cols-2">
            {/* LEFT CONTENT */}
            <div className="p-8 md:p-14 flex flex-col justify-center">
              <div className="grid sm:grid-cols-2 gap-5">
                {ctmFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="
                      flex
                      items-start
                      gap-3
                      rounded-2xl
                      bg-[#f8fbff]
                      p-5
                      border
                      border-slate-100
                      hover:shadow-md
                      transition-all
                      duration-300
                    "
                  >
                    <CheckCircle2
                      size={20}
                      className="text-[#00B592] mt-1 flex-shrink-0"
                    />

                    <p className="text-slate-700 text-sm leading-relaxed font-['Poppins']">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative ">
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1600&auto=format&fit=crop"
                alt="Corporate Travel"
                className="w-full h-[350px] lg:h-full object-cover"
              />

              {/* Overlay Card */}
              <div
                className="
                  absolute
                  bottom-6
                  left-6
                  right-6
                  rounded-3xl
                  bg-white/90
                  backdrop-blur-xl
                  p-6
                  shadow-xl
                "
              >
                <h3 className="text-2xl font-bold text-[#061626] font-['Poppins']">
                  Corporate Travel Excellence
                </h3>

                <p className="mt-3 text-slate-600 leading-relaxed font-['Poppins']">
                  Reliable travel management solutions designed for businesses
                  of every size.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;
