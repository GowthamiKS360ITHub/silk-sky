import { Send, ListChecks, ThumbsUp, Plane } from "lucide-react";

const steps = [
  {
    icon: Send,
    step: "01",
    title: "Submit Request",
    desc: "Share your travel requirements",
    img: "https://images.unsplash.com/photo-1521791136064-7986c2920216",
  },
  {
    icon: ListChecks,
    step: "02",
    title: "Get Best Options",
    desc: "We curate the best options",
    img: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df",
  },
  {
    icon: ThumbsUp,
    step: "03",
    title: "Approve & Book",
    desc: "Choose and confirm",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  },
  {
    icon: Plane,
    step: "04",
    title: "Travel with Support",
    desc: "Enjoy 24/7 support",
    img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd",
  },
];

const HowItWorks = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-6">


      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-[#f39200] uppercase text-xl font-semibold tracking-wider mb-2">
          Process
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-[#0f3d52] font-sans">
          How It Works
        </h2>
        <p className="text-slate-500 mt-3 font-sans">
          A seamless journey from request to travel
        </p>
      </div>


      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">

        {steps.map((s) => (
          <div
            key={s.step}
            className="relative h-80 rounded-2xl overflow-hidden group font-sans"
          >
            <img
              src={s.img}
              alt={s.title}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500 font-sans"
            />

 
            <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-6 font-sans">

          
              <span className="text-white/60 text-sm mb-1  text-xl">
                Step {s.step}
              </span>

             
              <h3 className="text-white text-lg font-semibold font-sans">
                {s.title}
              </h3>

              <p className="text-white/80 text-sm">
                {s.desc}
              </p>

            </div>
          </div>
        ))}

      </div>

    </div>
  </section>
);

export default HowItWorks;