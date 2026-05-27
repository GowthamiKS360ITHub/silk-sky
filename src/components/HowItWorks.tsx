import { Send, ListChecks, ThumbsUp, Plane } from "lucide-react";
import emirates_logo from "@/assets/emirates-logo.png";
import qantas_logo from "@/assets/qantas-logo.png";
import singapore_airlines_logo from "@/assets/singapore-airlines-logo.png";
import turkish_airlines_logo from "@/assets/turkish-airlines-logo.png";
import air_inida_logo from "@/assets/air-india-logo.webp";
import ana_logo from "@/assets/ana-logo.png";
import cathay_pacific_logo from "@/assets/cathay-pacific-logo.png";
import indigo_logo from "@/assets/indigo_logo.png";
import airfrance_logo from "@/assets/airfrance-logo.png";
import air_arabia_logo from "@/assets/air_arabia_logo.png";
import qatar from "@/assets/qatar.png"
import korean from "@/assets/korean.png"
import japan_airlines from "@/assets/japan_airlines.png"
import hainan from "@/assets/hainan.png"
import swiss from "@/assets/swiss.png"
import eva from "@/assets/eva_airlines.png"
import british_airways from "@/assets/british_airways.png"
import lufthansa from "@/assets/lufthansa_airways.png"
import starlux from "@/assets/starlux_airways.png"
import saudia from "@/assets/saudia_airlines.png"
const steps = [
  {
    icon: Send,
    step: "01",
    title: "Submit Request",
    desc: "Share your travel requirements with our team and let us understand your journey.",
    img: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1600&auto=format&fit=crop",
  },
  {
    icon: ListChecks,
    step: "02",
    title: "Get Best Options",
    desc: "Receive carefully curated travel plans, pricing, and personalized recommendations.",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
  },
  {
    icon: ThumbsUp,
    step: "03",
    title: "Approve & Book",
    desc: "Choose your preferred option and we handle all bookings seamlessly.",
    img: "https://images.unsplash.com/photo-1529074963764-98f45c47344b?q=80&w=1600&auto=format&fit=crop",
  },
  {
    icon: Plane,
    step: "04",
    title: "Travel with Support",
    desc: "Enjoy your journey with dedicated 24/7 assistance wherever you travel.",
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1600&auto=format&fit=crop",
  },
];
const airlines = [
  { logo: emirates_logo, className: "w-[100px]" },
  { logo: qantas_logo, className: "w-[130px]" },
  { logo: singapore_airlines_logo, className: "w-[150px]" },
  { logo: turkish_airlines_logo, className: "w-[120px]" },
  { logo: air_inida_logo, className: "w-[200px]" },
  { logo: ana_logo, className: "w-[110px]" },
  { logo: indigo_logo, className: "w-[120px]" },
  { logo: cathay_pacific_logo, className: "w-[120px]" },
  { logo: airfrance_logo, className: "w-[150px] " },
  { logo: air_arabia_logo, className: "w-[100px]" },
  { logo: qatar, className: "w-[130px]" },
 { logo: korean, className: "w-[140px]" },
{ logo: japan_airlines, className: "w-[100px]" },
{ logo: hainan, className: "w-[140px]" },
{ logo: swiss, className: "w-[130px]" },
{ logo: eva, className: "w-[150px]" },
{ logo: british_airways, className: "w-[150px]" },
{ logo: lufthansa, className: "w-[140px]" },
{ logo: starlux, className: "w-[140px]" },
{ logo: saudia, className: "w-[130px]" },
];

const HowItWorks = () => {
  return (
    <section className="bg-white py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#00CEA6] bg-[#00CEA6]/10 backdrop-blur-sm text-sm md:text-base tracking-[0.20em] text-[#00CEA6] uppercase mb-5 font-['Poppins'] shadow-md">
            How It Works
          </span>

          <h2 className="mt-4 text-4xl md:text-4xl font-bold text-[#061626] leading-tight font-['Poppins']">
            Your Journey
            <span className="text-[#00B592]"> In Four Simple Steps</span>
          </h2>

          <p className="mt-5 text-slate-600 text-lg leading-relaxed font-['Poppins']">
            From planning to takeoff, we make every step smooth, simple, and
            stress-free.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.step}
              className="group relative overflow-hidden rounded-[2rem] bg-[#f8fbff] border border-slate-100 hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={step.img}
                  alt={step.title}
                  className="w-full h-[260px] object-cover group-hover:scale-110 transition duration-700"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                {/* Step Number */}
                <div className="absolute top-5 left-5 w-14 h-14 rounded-2xl bg-white/95 backdrop-blur-xl flex items-center justify-center shadow-lg">
                  <span className="text-[#00B592] font-bold text-lg">
                    {step.step}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00B592]/10 group-hover:bg-[#0038A8] transition-all duration-300">
                  <step.icon
                    size={26}
                    className="text-[#00B592] group-hover:text-white"
                  />
                </div>

                {/* Title */}
                <h3 className="mt-6 text-2xl font-semibold text-[#061626] font-['Poppins']">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-slate-600 leading-relaxed font-['Poppins']">
                  {step.desc}
                </p>

                {/* Bottom Line */}
                <div className="mt-8 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#0038A8] to-[#00B592] transition-all duration-300 group-hover:w-28" />
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Airline Logos Scroll */}
      <div className="mt-5">
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-scroll gap-10">
            {[...airlines, ...airlines].map((logo, index) => (
              <div className="mt-24">
                <div className="relative overflow-hidden">
                  <div className="flex w-max animate-scroll gap-10">
                    {[...airlines, ...airlines].map((item, index) => (
                      <div
                        key={index}
                        className="
            flex-shrink-0
            w-[220px]
            h-[100px]
            flex items-center justify-center
          "
                      >
                        <img
                          src={item.logo}
                          alt="airline"
                          className={`${item.className} h-auto object-contain`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
  @keyframes scroll {
    0% {
      transform: translateX(0);
    }

    100% {
      transform: translateX(-50%);
    }
  }

  .animate-scroll {
    animation: scroll 1300s linear infinite;
  }
`}</style>
    </section>
  );
};

export default HowItWorks;
