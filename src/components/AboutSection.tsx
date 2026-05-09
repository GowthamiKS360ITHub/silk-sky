import { Eye, Award, Monitor } from "lucide-react";

const cards = [
  {
    icon: Eye,
    title: "Vision",
    desc: "To be a global leader in travel services, delivering exceptional value and seamless experiences worldwide.",
  },
  {
    icon: Award,
    title: "Expertise",
    desc: "20+ multilingual professionals providing a comprehensive one-stop-shop approach to all your travel needs.",
  },
  {
    icon: Monitor,
    title: "Technology",
    desc: "Powered by Amadeus & Travelport systems for real-time booking, efficiency, and competitive pricing.",
  },
];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="bg-[#f8fbff] py-24"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <div>
            {/* Label */}
            <span className="text-[#00C2CB] font-semibold uppercase tracking-[0.1em] text-xl ">
              About Us
            </span>

            {/* Heading */}
            <h2 className="mt-5 text-4xl md:text-5xl font-bold leading-tight text-[#061626]">
              Leading Travel
              <br />
              Management From
              <br />
              <span className="text-[#0038A8]">
                Maputo To The World
              </span>
            </h2>

            {/* Description */}
            <p className="mt-8 text-lg leading-relaxed text-slate-600 max-w-xl">
              Silksky Trips is a leading travel management agency based in
              Maputo, Mozambique with global reach, dedicated to simplifying
              every aspect of your travel experience.
            </p>

            {/* Minimal Line */}
            <div className="mt-10 h-[2px] w-24 bg-gradient-to-r from-[#0038A8] to-[#00C2CB]" />
          </div>

          {/* Right Side Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-xl">
              <img
                src="https://www.shutterstock.com/image-photo/global-business-team-600w-220558933.jpg"
                alt="Travel"
                className="w-full h-[500px] object-cover"
              />
            </div>
        
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-[#00C2CB]/10 flex items-center justify-center">
                <card.icon
                  size={26}
                  className="text-[#00C2CB]"
                />
              </div>

              {/* Title */}
              <h3 className="mt-6 text-2xl font-semibold text-[#061626]">
                {card.title}
              </h3>

              {/* Description */}
              <p className="mt-4 leading-relaxed text-slate-600">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;