import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import solivareLogo from "@/assets/solivare-logo.jpg";


const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];


const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => link.href.replace('#', ''));
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (

    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f3d52]/95 backdrop-blur-md border-b border-white/10">
      <div className="container flex items-center justify-between h-20 md:h-24">
        <a href="#home" className="flex items-center">
          <img
            src={solivareLogo}
            alt="Solivare Trips Logo"
            className="h-12 md:h-16 w-auto object-contain rounded-md"
          />
        </a>


        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold tracking-wide uppercase transition-all duration-300
                  ${isActive
                    ? "text-[#f39200] border-b-2 border-[#f39200]"
                    : "text-white/80 hover:text-[#f39200]"
                  }`}
              >
                {link.label}
              </a>
            );
          })}
          <a href="#contact">
            <Button className="bg-[#f39200] hover:bg-[#d88200] text-white rounded-full px-6">
              Book Now
            </Button>
          </a>
        </div>


        <button className="lg:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>


      {open && (
        <div className="lg:hidden bg-[#0f3d52] border-t border-white/10 pb-8">
          <div className="container flex flex-col gap-4 pt-6">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold tracking-wide uppercase transition-all duration-300
                  ${isActive
                      ? "text-[#f39200] border-b-1 border-[#f39200]"
                      : "text-white/80 hover:text-[#f39200]"
                    }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;