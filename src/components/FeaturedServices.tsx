import { Check, Users, Gift, Presentation, LayoutGrid, ShieldCheck, Globe, Zap } from "lucide-react";
import corporateImg from "@/assets/corporate-travel.jpg";

const ctmFeatures = [
  "Dedicated Travel Desk with 24/7 backup facility",
  "Senior Key Account Manager for personalized service",
  "MIS Tracking & real-time reporting for budget control",
  "Travel Policy formulation and implementation support",
  "Strict Service Level Agreements (SLA) for quality assurance",
  "Productive linked incentives and negotiated airfares",
  "Weekly industry updates and travel intelligence",
  "Emergency support and rapid response protocols"
];

const miceCards = [
  { icon: Users, title: "Meetings", desc: "Elite venue sourcing and professional coordination for boardroom success." },
  { icon: Gift, title: "Incentives", desc: "Curated reward programs and luxury incentive travel that inspires teams." },
  { icon: Presentation, title: "Conferences", desc: "Global logistics management for high-impact international summits." },
  { icon: LayoutGrid, title: "Exhibitions", desc: "Strategic booth planning and attendee management for global expos." },
];

const FeaturedServices = () => (
  <section id="featured" className="py-24 md:py-32 bg-white overflow-hidden">
    <div className="container mx-auto px-6">
      
      {/* 1. Corporate Travel Management - Side-by-Side Hero Layout */}
      <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
        
        {/* Image Column with Decorative Frame */}
        <div className="lg:w-1/2 relative">
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl z-10">
            <img
              src={corporateImg}
              alt="Corporate travel management"
              className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-105"
            />
          
          </div>
          {/* Background Navy Shape (Logo Color) */}
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#0f3d52]/5 rounded-full -z-10" />
        </div>

        {/* Content Column */}
        <div className="lg:w-1/2 space-y-8">
          <div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f3d52] leading-tight">
              Corporate Travel <br />
              <span className="text-slate-400 font-light italic">Refined for Business.</span>
            </h2>
          </div>

          <p className="text-slate-500 text-lg leading-relaxed">
            We architect end-to-end corporate ecosystems. From simple bookings to complex global strategies, our team ensures every journey is cost-effective, policy-compliant, and seamless.
          </p>

          <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
            {ctmFeatures.map((f, i) => (
              <div key={i} className="flex items-start gap-3 group">
                <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full border border-[#f39200] flex items-center justify-center group-hover:bg-[#f39200] transition-all">
                  <Check className="text-[#f39200] group-hover:text-white" size={12} />
                </div>
                <span className="text-sm text-[#0f3d52] font-medium leading-tight">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default FeaturedServices;