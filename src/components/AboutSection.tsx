import { Eye, Award, Monitor } from "lucide-react";

const cards = [
  {
    icon: Eye,
    title: "Our Vision",
    desc: "To redefine corporate and leisure travel through innovation, reliability, and world-class customer experiences.",
  },
  {
    icon: Award,
    title: "Professional Expertise",
    desc: "A dedicated multilingual team delivering personalized travel solutions with efficiency, precision, and global support.",
  },
  {
    icon: Monitor,
    title: "Smart Technology",
    desc: "Integrated with leading global distribution systems for seamless bookings, faster operations, and competitive travel solutions.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="bg-[#f8fbff] py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <div>
            {/* Label */}

            <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#00CEA6] bg-[#00CEA6]/10 backdrop-blur-sm text-sm md:text-base tracking-[0.20em] text-[#00CEA6] uppercase mb-5 font-['Poppins'] shadow-md">
              About Us
            </span>

            {/* Heading */}
            <h2 className="mt-3 text-4xl md:text-4xl font-bold leading-tight text-[#061626] font-['Montserrat',_sans-serif]">
              Elevating Global <br /> Travel Experiences <br /> For Modern
              Businesses
            </h2>

            {/* Description */}
            <p className="mt-5 text-lg leading-relaxed text-slate-600 max-w-xl font-family-['Inter',sans-serif]">
              Silksky Travels And Tours is a trusted travel management company
              delivering customized corporate and leisure travel solutions with
              a strong focus on service excellence, operational efficiency, and
              seamless global mobility.
            </p>

            {/* Minimal Line */}
            <div className="mt-10 h-[2px] w-24 bg-gradient-to-r from-[#0038A8] to-[#00B592]" />
          </div>

          {/* Right Side Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-xl">
              <img src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2000&auto=format&fit=crop" />
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-24 grid md:grid-cols-3 gap-8 font-['Poppins']">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-[#00B592]/10 flex items-center justify-center">
                <card.icon size={26} className="text-[#00B592]" />
              </div>

              {/* Title */}
              <h3
                className="mt-6 text-2xl font-bold text-[#061626] tracking-tight"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                {card.title}
              </h3>

              {/* Description */}
              <p className="mt-4 leading-relaxed text-slate-600">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
