import { useEffect, useState } from "react";
import logoGif from "@/assets/logo-transparent.gif";

const Preloader = () => {
  const [loading, setLoading] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Minimum time to show loader is 5.2 seconds to allow the full animation loop to play
    const minimumTime = 5200;
    const startTime = Date.now();

    const handleLoad = () => {
      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, minimumTime - elapsedTime);

      setTimeout(() => {
        setIsExiting(true);
        // Match the transition duration (700ms) to unmount component
        setTimeout(() => {
          setLoading(false);
        }, 700);
      }, remainingTime);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      // Fallback timeout in case load event takes too long
      const fallback = setTimeout(handleLoad, 7000);
      return () => {
        window.removeEventListener("load", handleLoad);
        clearTimeout(fallback);
      };
    }
  }, []);

  if (!loading) return null;

  return (
    <>
      <style>{`
        @keyframes custom-progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-custom-progress {
          animation: custom-progress 5.0s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }
      `}</style>
      
      <div
        className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#00113c] transition-all duration-700 ease-in-out ${
          isExiting ? "opacity-0 pointer-events-none scale-105" : "opacity-100"
        }`}
      >
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none" />

        {/* Logo Container */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative w-80 h-80 flex items-center justify-center">
            {/* The transparent GIF logo */}
            <img
              src={logoGif}
              alt="SilkSky Trips Logo"
              className="w-72 h-72 object-contain drop-shadow-[0_0_20px_rgba(0,181,146,0.25)]"
            />
          </div>

          {/* Minimalist Progress Loader */}
          <div className="w-72 h-[3px] bg-white/10 rounded-full overflow-hidden mt-4 relative">
            <div className="h-full bg-gradient-to-r from-[#0038A8] via-[#00CEA6] to-[#00B592] rounded-full animate-custom-progress" />
          </div>

          {/* Loading Subtitle */}
          <p className="mt-5 text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase font-['Poppins'] animate-pulse">
            Designing Your Journey
          </p>
        </div>
      </div>
    </>
  );
};

export default Preloader;
