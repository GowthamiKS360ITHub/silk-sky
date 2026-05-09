import {
  Send,
  ListChecks,
  ThumbsUp,
  Plane,
} from "lucide-react";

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

const HowItWorks = () => {
  return (
    <section className="bg-white py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[#00C2CB] uppercase tracking-[0.1em] text-xl font-semibold">
            How It Works
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#061626] leading-tight">
            Your Journey
            <span className="text-[#0038A8]"> In Four Simple Steps</span>
          </h2>

          <p className="mt-6 text-slate-600 text-lg leading-relaxed">
            From planning to takeoff, we make every step smooth, simple,
            and stress-free.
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
                  <span className="text-[#0038A8] font-bold text-lg">
                    {step.step}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00C2CB]/10 group-hover:bg-[#0038A8] transition-all duration-300">
                  <step.icon
                    size={26}
                    className="text-[#00C2CB] group-hover:text-white"
                  />
                </div>

                {/* Title */}
                <h3 className="mt-6 text-2xl font-semibold text-[#061626]">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-slate-600 leading-relaxed">
                  {step.desc}
                </p>

                {/* Bottom Line */}
                <div className="mt-8 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#0038A8] to-[#00C2CB] transition-all duration-300 group-hover:w-28" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;