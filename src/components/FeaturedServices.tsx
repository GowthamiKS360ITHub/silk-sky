import { CheckCircle2 } from "lucide-react";

const ctmFeatures = [
  "Dedicated Travel Desk with 24/7 backup facility",
  "Senior Key Account Manager for personalized service",
  "MIS Tracking & real-time reporting for budget control",
  "Travel Policy formulation and implementation support",
  "Strict Service Level Agreements (SLA)",
  "Negotiated airfares & cost optimization",
  "Weekly industry updates",
  "Emergency support & rapid response",
];

const FeaturedServices = () => {
  return (
    <section
      id="featured"
      className="bg-[#f7fafc] py-20 md:py-28 overflow-hidden"
    >
      <div className="container mx-auto px-6">
        {/* Main Wrapper */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* LEFT SIDE */}
          <div>
            {/* Label */}
            <span className="text-[#00C2CB] uppercase tracking-[0.1em] text-xl font-semibold">
              Corporate Travel
            </span>

            {/* Heading */}
            <h2 className="mt-5 text-4xl md:text-5xl font-bold leading-tight text-[#061626]">
              Business Travel
              <br />
              Made Effortless
            </h2>

            {/* Description */}
            <p className="mt-6 text-slate-600 text-lg leading-relaxed max-w-xl">
              We deliver seamless corporate travel management with smart
              planning, personalized support, and cost-efficient solutions for
              modern businesses.
            </p>

            {/* Features */}
            <div className="mt-10 space-y-4">
              {ctmFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 rounded-2xl bg-white px-5 py-4 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300"
                >
                  {/* Icon */}
                  <div className="flex-shrink-0 mt-0.5">
                    <CheckCircle2
                      size={22}
                      className="text-[#00C2CB]"
                    />
                  </div>

                  {/* Text */}
                  <p className="text-slate-700 leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="relative">
            {/* Main Image */}
            <div className="overflow-hidden rounded-[2.5rem] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1600&auto=format&fit=crop"
                alt="Business Travel"
                className="w-full h-[320px] sm:h-[600px] object-cover"
              />
            </div>



            {/* Decorative Shape */}
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-[#00C2CB]/10 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;