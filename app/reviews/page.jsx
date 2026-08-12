import Reviews from "@/components/Reviews";
import StoreInfo from "@/components/StoreInfo";

export const metadata = {
  title: "Reviews | Vishal Garments",
  description:
    "Read customer reviews and ratings for Vishal Garments, the trusted men's clothing store in Shikohabad.",
};

export default function ReviewsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-dark-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="container-page relative z-10">
          <p className="text-brand-400 font-semibold text-sm uppercase tracking-wider mb-2">
            Testimonials
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold">Customer Reviews</h1>
          <p className="text-white/60 mt-3 max-w-xl">
            See what our customers say about their experience shopping with us.
          </p>
        </div>
      </section>

      <Reviews showSectionTitle={false} />
      <StoreInfo />
    </>
  );
}