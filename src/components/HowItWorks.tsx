import { Send, ListChecks, ThumbsUp, Plane } from "lucide-react";

const steps = [
  { icon: Send, step: "01", title: "Submit Request", desc: "Share your travel requirements" },
  { icon: ListChecks, step: "02", title: "Get Best Options", desc: "We curate the best options" },
  { icon: ThumbsUp, step: "03", title: "Approve & Book", desc: "Choose and confirm" },
  { icon: Plane, step: "04", title: "Travel with Support", desc: "Enjoy 24/7 support" },
];

const HowItWorks = () => (
  <section className="py-20">
    <div className="container mx-auto px-4">

      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-[#f39200] uppercase text-sm font-semibold tracking-wider mb-2">
          Process
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          How It Works
        </h2>
        <p className="text-gray-600 mt-3">
          Simple steps to complete your journey
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {steps.map((s) => (
          <div
            key={s.step}
            className="relative bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >

           
            <div className="absolute top-4 right-5 text-5xl font-bold text-gray-100">
              {s.step}
            </div>

      
            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-[#f39200]/10 mb-4">
              <s.icon className="text-[#f39200]" size={22} />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {s.title}
            </h3>

            
            <p className="text-gray-600 text-base">
              {s.desc}
            </p>

          </div>
        ))}

      </div>

    </div>
  </section>
);

export default HowItWorks;