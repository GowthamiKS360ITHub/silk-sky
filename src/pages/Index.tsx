import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import FeaturedServices from "@/components/FeaturedServices";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/HowItWorks";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";

const Index = () => (
  <div className="min-h-screen">
    <Preloader />
    <Navbar />
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <FeaturedServices />
    <WhyChooseUs />
    <HowItWorks />
    <ContactSection />
    <Footer />
  </div>
);

export default Index;
