import { Check } from "lucide-react";
import corporateImg from "@/assets/corporate-travel.jpg";

const ctmFeatures = [
  "Dedicated Travel Desk with 24/7 backup facility",
  "Senior Key Account Manager for personalized service",
  "MIS Tracking & real-time reporting for budget control",
  "Travel Policy formulation and implementation support",
  "Strict Service Level Agreements (SLA)",
  "Negotiated airfares & cost optimization",
  "Weekly industry updates",
  "Emergency support & rapid response"
];

const FeaturedServices = () => (
  <section id="featured" className="py-24 md:py-28 bg-white">
    <div className="container mx-auto px-6">

      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* IMAGE */}
        <div className="rounded-2xl overflow-hidden">
          <img
            src={corporateImg}
            alt="Corporate travel"
            className="w-full h-[420px] object-cover"
          />
        </div>

        {/* CONTENT */}
        <div className="space-y-6">

          <p className="text-[#f39200] text-xl font-semibold uppercase tracking-wide">
            Corporate Travel
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[#0f3d52] leading-snug">
            Travel Management Built for Business
          </h2>

          <p className="text-slate-500 text-base leading-relaxed">
            We provide end-to-end corporate travel solutions with a focus on
            efficiency, cost control, and seamless execution for organizations.
          </p>

          {/* FEATURES */}
          <div className="grid sm:grid-cols-2 gap-4 pt-4">
            {ctmFeatures.map((f, i) => (
              <div key={i} className="flex items-start gap-3">
                <Check className="text-[#f39200] mt-1" size={16} />
                <span className="text-sm text-slate-700 leading-tight">
                  {f}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  </section>
);

export default FeaturedServices;