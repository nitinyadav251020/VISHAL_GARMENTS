import Link from "next/link";
import { Shirt, Scissors, Footprints, User, Activity, Watch, ArrowRight } from "lucide-react";
import categoriesData from "@/data/categories.json";
import ScrollReveal from "./ScrollReveal";

const iconMap = {
  shirt: Shirt,
  scissors: Scissors,
  footprints: Footprints,
  user: User,
  activity: Activity,
  watch: Watch,
};

export default function Categories() {
  return (
    <section className="py-20 bg-white">
      <div className="container-page">
        <ScrollReveal className="text-center mb-12">
          <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">
            Collections
          </p>
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">
            Explore our wide range of men's fashion categories
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {categoriesData.map((category, index) => {
            const Icon = iconMap[category.icon] || Shirt;
            return (
              <ScrollReveal
                key={category.id}
                delay={index * 50}
                className="group"
              >
                <Link
                  href={`/products?category=${encodeURIComponent(category.name)}`}
                  className="card card-hover overflow-hidden block"
                >
                  <div className="relative h-40 sm:h-48 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                      style={{ backgroundImage: `url('${category.image}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                      <div>
                        <h3 className="text-white font-bold text-base sm:text-lg">
                          {category.name}
                        </h3>
                        <p className="text-white/70 text-xs mt-0.5">
                          {category.count} items
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white group-hover:bg-brand-500 transition-colors">
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}