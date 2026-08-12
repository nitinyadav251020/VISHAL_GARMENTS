import { Shirt, Star, MapPin, Phone, Clock, Truck, Car, Store } from "lucide-react";
import storeData from "@/data/store.json";
import WhyChooseUs from "@/components/WhyChooseUs";
import Gallery from "@/components/Gallery";
import StoreInfo from "@/components/StoreInfo";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "About Us | Vishal Garments",
  description:
    "Learn about Vishal Garments - your trusted men's clothing store in Shikohabad, Uttar Pradesh.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-dark-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="container-page relative z-10">
          <p className="text-brand-400 font-semibold text-sm uppercase tracking-wider mb-2">
            Our Story
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold">About Vishal Garments</h1>
          <p className="text-white/60 mt-3 max-w-xl">
            Serving Shikohabad with quality men's fashion at honest prices.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="relative">
                <div
                  className="rounded-2xl h-96 sm:h-[480px] bg-cover bg-center shadow-card"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop')",
                  }}
                />
                <div className="absolute -bottom-6 -right-6 bg-brand-500 text-white rounded-2xl p-6 shadow-gold hidden sm:block">
                  <div className="text-4xl font-extrabold">4.8</div>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-white text-white" />
                    ))}
                  </div>
                  <p className="text-sm mt-1">{storeData.totalReviews} Reviews</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div>
                <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">
                  Who We Are
                </p>
                <h2 className="section-title mb-6">
                  Your Trusted Men's Fashion Destination
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    <strong className="text-dark-900">Vishal Garments</strong>{" "}
                    ({storeData.hindiName}) is a premier men's clothing store
                    located in the heart of Shikohabad, Uttar Pradesh. We've
                    been serving the community with quality fashion that
                    combines style, comfort, and affordability.
                  </p>
                  <p>
                    Our store offers a wide range of products including formal
                    and casual shirts, jeans, t-shirts, ethnic wear, shoes,
                    jackets, and sportswear. Every item is carefully selected to
                    ensure the highest quality standards.
                  </p>
                  <p>
                    We believe that everyone deserves to look their best without
                    breaking the bank. That's why we offer competitive prices
                    without compromising on quality. Our friendly staff is
                    always ready to help you find the perfect outfit.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="p-4 rounded-xl bg-gray-50">
                    <div className="text-3xl font-extrabold text-brand-600">100%</div>
                    <p className="text-sm text-gray-500 mt-1">Quality Products</p>
                  </div>
                  <div className="p-4 rounded-xl bg-gray-50">
                    <div className="text-3xl font-extrabold text-brand-600">4.8★</div>
                    <p className="text-sm text-gray-500 mt-1">Customer Rating</p>
                  </div>
                  <div className="p-4 rounded-xl bg-gray-50">
                    <div className="text-3xl font-extrabold text-brand-600">9AM-9PM</div>
                    <p className="text-sm text-gray-500 mt-1">Open Daily</p>
                  </div>
                  <div className="p-4 rounded-xl bg-gray-50">
                    <div className="text-3xl font-extrabold text-brand-600">3</div>
                    <p className="text-sm text-gray-500 mt-1">Services Offered</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <Gallery />
      <StoreInfo />
    </>
  );
}