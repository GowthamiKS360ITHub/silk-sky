import {
  Globe2,
  Plane,
  Compass,
  Sparkles,
} from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#061626]"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#00C2CB25,transparent_35%),radial-gradient(circle_at_bottom_right,#0038A840,transparent_40%),linear-gradient(to_bottom_right,#061626,#0B2447,#0038A8)]" />

        {/* Glow Effects */}
        <div className="absolute top-[-120px] right-[-100px] h-[250px] md:h-[400px] w-[250px] md:w-[400px] rounded-full bg-cyan-400/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-[-120px] left-[-100px] h-[220px] md:h-[350px] w-[220px] md:w-[350px] rounded-full bg-blue-500/20 blur-3xl animate-pulse" />

        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Floating Element */}
      <div className="absolute bottom-24 right-6 md:right-[15%] animate-pulse z-10">
        <div className="bg-white/10 backdrop-blur-lg border border-white/10 p-3 md:p-4 rounded-2xl shadow-2xl">
          <Compass className="text-[#00C2CB]" size={24} />  
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-5 md:px-6 relative z-20 flex items-center min-h-screen pt-24 md:pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
          
          {/* Left Content */}
          <div className="text-center lg:text-left">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 backdrop-blur-xl px-4 py-2 md:px-5 md:py-3 rounded-full text-white/90 text-xs md:text-sm tracking-wide shadow-xl mb-6 md:mb-8">
              <Sparkles size={14} className="text-[#00C2CB]" />
              Premium Travel Experiences Worldwide
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight md:leading-[1.05] text-white">
              Discover
              <br />
              <span className="text-[#00C2CB]">Luxury Travel</span>
              <br />
              Without Limits
            </h1>

            {/* Description */}
            <p className="mt-6 md:mt-8 text-base md:text-lg lg:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Corporate travel, visas, luxury stays, transportation, and MICE
              events — designed with precision for modern global travelers.
            </p>

            {/* Locations */}
            <div className="mt-10 md:mt-16 flex items-center justify-center lg:justify-start gap-2 text-white/60 text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.15em] md:tracking-[0.3em] flex-wrap">
              <Globe2 size={16} className="text-[#00C2CB]" />
              <span>
                India
                <span className="mx-2 md:mx-3">•</span>
                Mozambique
                <span className="mx-2 md:mx-3">•</span>
                Worldwide
              </span>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative flex justify-center items-center mt-10 lg:mt-0">
            <div className="relative h-[280px] w-[280px] sm:h-[350px] sm:w-[350px] md:h-[450px] md:w-[450px] lg:h-[500px] lg:w-[500px]">
              
              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400/20 to-blue-500/20 blur-3xl animate-pulse" />

              {/* Main Glass Circle */}
              <div className="absolute inset-0 rounded-full border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl" />

              {/* Rings */}
              <div className="absolute inset-6 md:inset-10 rounded-full border border-white/10" />
              <div className="absolute inset-12 md:inset-20 rounded-full border border-white/10" />

              {/* Center Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 md:px-10">
                
                <div className="bg-gradient-to-br from-[#00C2CB] to-[#0038A8] p-4 md:p-6 rounded-3xl shadow-2xl">
                  <Plane size={36} className="text-white md:w-[50px] md:h-[50px]" />
                </div>

                <h3 className="mt-5 md:mt-8 text-2xl md:text-3xl font-bold text-white">
                  Silksky Trips
                </h3>

                <p className="mt-3 md:mt-4 text-sm md:text-base text-white/60 leading-relaxed">
                  Elevating travel experiences through innovation, comfort, and
                  global expertise.
                </p>
              </div>

              {/* Floating Stats */}
              <div className="absolute top-4 md:top-10 right-0 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 md:px-6 md:py-4 shadow-2xl">
                <p className="text-lg md:text-2xl font-bold text-white">50+</p>
                <p className="text-white/60 text-xs md:text-sm">
                  Destinations
                </p>
              </div>

              <div className="absolute bottom-4 md:bottom-10 left-0 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 md:px-6 md:py-4 shadow-2xl">
                <p className="text-lg md:text-2xl font-bold text-white">24/7</p>
                <p className="text-white/60 text-xs md:text-sm">
                  Travel Support
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;