import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, useRef } from "react";

const slides = [
  {
    title: "Corporate Travel Solutions",
    desc: "Streamlined business travel management for modern enterprises.",
    more: "Manage flights, hotels, approvals, and employee travel experiences through a centralized platform with dedicated 24/7 travel support and real-time assistance worldwide.",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2000&auto=format&fit=crop",
  },
  {
    title: "Global Meetings & Events",
    desc: "Deliver impactful conferences, summits, and executive events.",
    more: "From venue sourcing to attendee coordination, we ensure seamless event execution backed by responsive 24/7 customer support for every stage of your journey.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop",
  },

  {
    title: "Premium Executive Mobility",
    desc: "Reliable international travel support for leadership teams.",
    more: "Enjoy personalized itineraries, airport assistance, luxury stays, and premium 24/7 concierge support designed for executives and global business delegations.",
    image:
      "https://images.pexels.com/photos/8112158/pexels-photo-8112158.jpeg?cs=srgb&dl=pexels-pavel-danilyuk-8112158.jpg&fm=jpg",
  },
];

const HeroSection = () => {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const timeoutRef = useRef<number | null>(null);

  const next = () => {
    setIndex((p) => {
      if (p === slides.length - 1) {
        setAnimate(false);

        if (timeoutRef.current) {
          window.clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = window.setTimeout(() => {
          setAnimate(true);
        }, 60);

        return 0;
      }

      return p + 1;
    });
  };

  const prev = () => {
    setIndex((p) => {
      if (p === 0) {
        setAnimate(false);

        if (timeoutRef.current) {
          window.clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = window.setTimeout(() => {
          setAnimate(true);
        }, 60);

        return slides.length - 2;
      }

      return p - 1;
    });
  };

  const intervalRef = useRef<number | null>(null);

  const startAutoSlide = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = window.setInterval(() => {
      next();
    }, 4000);
  };

  useEffect(() => {
    startAutoSlide();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  });

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden ">
      {/* SLIDER TRACK */}
      <div
        className={`flex w-full h-full ${
          animate ? "transition-transform duration-1000 ease-in-out" : ""
        }`}
        style={{
          transform: `translateX(-${index * 100}%)`,
        }}
      >
        {slides.map((slide, i) => (
          <div key={i} className="w-full h-full flex-shrink-0 relative">
            {/* IMAGE */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#020817]/60 via-[#020817]/60 to-transparent" />

            {/* CONTENT */}
            <div className="absolute inset-0 flex items-center justify-start">
              <div className="w-full max-w-2xl px-6 lg:px-16 text-white">
                <p className="inline-flex items-center px-3 py-1 rounded-full border border-[#00CEA6] bg-[#00CEA6]/5 backdrop-blur-sm text-sm md:text-base tracking-[0.20em] text-[#00CEA6] uppercase mb-5 font-['Poppins'] shadow-md">
                  SilkSky Business Tours
                </p>

                <h1 className="text-4xl md:text-4xl font-bold leading-tight font-['Poppins']">
                  {slide.title}
                </h1>

                <p className="mt-6 text-lg text-slate-300 leading-relaxed font-['Poppins']">
                  {slide.desc}
                </p>

                <p className="mt-4 text-sm md:text-base text-slate-300/90 leading-relaxed max-w-xl font-['Poppins']">
                  {slide.more.split("24/7").map((part, index, arr) => (
                    <span key={index}>
                      {part}
                      {index !== arr.length - 1 && (
                        <span className="text-[#00CEA6] font-semibold">
                          24/7
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* NAVIGATION */}
      <button
        onClick={prev}
        className="absolute left-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#00CEA6] transition-all duration-300"
      >
        <ChevronLeft size={22} />
      </button>

      <button
        onClick={next}
        className="absolute right-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#00B592] transition-all duration-300"
      >
        <ChevronRight size={22} />
      </button>

      {/* DOTS */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setIndex(i)}>
            <div
              className={`h-1.5 rounded-full transition-all duration-400 ${
                i === index ? "w-10 bg-[#00CEA6]" : "w-2 bg-white/20"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
