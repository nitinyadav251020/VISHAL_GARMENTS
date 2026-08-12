import { BadgeCheck, Tag, Truck, Car } from "lucide-react";
import storeData from "@/data/store.json";
import ScrollReveal from "./ScrollReveal";

const iconMap = {
  "badge-check": BadgeCheck,
  tag: Tag,
  truck: Truck,
  car: Car,
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-dark-900 text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl" />

      <div className="container-page relative z-10">
        <ScrollReveal className="text-center mb-12">
          <p className="text-brand-400 font-semibold text-sm uppercase tracking-wider mb-2">
            Why Choose Us
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Why Choose Vishal Garments?
          </h2>
          <p className="text-white/60 mt-3 text-base sm:text-lg">
            Your trusted men's fashion destination in Shikohabad
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {storeData.whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.icon] || BadgeCheck;
            return (
              <ScrollReveal key={item.title} delay={index * 80}>
                <div className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brand-500/50 transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center mb-4 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-semibold text-white text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}