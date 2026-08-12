import Products from "@/components/Products";
import StoreInfo from "@/components/StoreInfo";

export const metadata = {
  title: "Products | Vishal Garments",
  description:
    "Browse our collection of premium men's clothing - shirts, jeans, t-shirts, shoes and more at Vishal Garments, Shikohabad.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-dark-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="container-page relative z-10">
          <p className="text-brand-400 font-semibold text-sm uppercase tracking-wider mb-2">
            Our Collection
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold">Products</h1>
          <p className="text-white/60 mt-3 max-w-xl">
            Explore our full range of quality men's fashion - from formal wear
            to casual essentials.
          </p>
        </div>
      </section>

      <Products showSectionTitle={false} />
      <StoreInfo />
    </>
  );
}