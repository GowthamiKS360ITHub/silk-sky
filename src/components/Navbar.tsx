import { useState, useEffect } from "react";
import { Menu, X, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import silksky from "@/assets/silksky_logo (3).png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Change background opacity on scroll
      setScrolled(window.scrollY > 50);

      // Active section detection
      const sections = navLinks.map((link) => link.href.replace("#", ""));
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white backdrop-blur-lg shadow-md py-0"
          : "bg-transparent py-0 text-white"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between h-16 md:h-20">
        <a href="#home" className="flex items-center gap-2 group">
          <img
            src={silksky}
            alt="Silksky Trips Logo"
            className="h-10 md:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const sectionId = link.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${
                  isActive
                    ? scrolled
                      ? "bg-[#00B592]/10 text-[#0038A8]"
                      : "bg-white/10 text-white"
                    : scrolled
                      ? "text-slate-600 hover:text-[#00B592]"
                      : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}

          <div className="ml-4">
            <a href="#contact">
              <Button className="bg-gradient-to-r from-[#0038A8] to-[#00B592] hover:shadow-lg hover:shadow-cyan-500/30 text-white rounded-full px-8 py-6 transition-all duration-300 transform hover:-translate-y-1">
                Book Your Trip
              </Button>
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`lg:hidden p-2 rounded-lg ${scrolled ? "text-[#0038A8]" : "text-[#0038A8]"}`}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 ease-in-out ${
          open
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-10 pointer-events-none"
        }`}
      >
        <div className="flex flex-col p-6 gap-4 border-t border-slate-100">
          {navLinks.map((link) => {
            const sectionId = link.href.replace("#", "");
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-lg font-bold p-3 rounded-xl transition-colors ${
                  isActive
                    ? "bg-[#00B592] text-white"
                    : "text-slate-600 active:bg-slate-50"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
