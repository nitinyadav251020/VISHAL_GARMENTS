import Contact from "@/components/Contact";
import StoreInfo from "@/components/StoreInfo";

export const metadata = {
  title: "Contact | Vishal Garments",
  description:
    "Get in touch with Vishal Garments in Shikohabad. Call us, visit our store, or send us a message.",
};

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-dark-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="container-page relative z-10">
          <p className="text-brand-400 font-semibold text-sm uppercase tracking-wider mb-2">
            Get in Touch
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold">Contact Us</h1>
          <p className="text-white/60 mt-3 max-w-xl">
            We're here to help. Reach out for inquiries, orders, or directions.
          </p>
        </div>
      </section>

      <Contact />
      <StoreInfo />
    </>
  );
}