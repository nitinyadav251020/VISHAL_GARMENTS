import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Products from "@/components/Products";
import WhyChooseUs from "@/components/WhyChooseUs";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import PopularTimes from "@/components/PopularTimes";
import StoreInfo from "@/components/StoreInfo";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <Products limit={8} />
      <WhyChooseUs />
      <Reviews limit={6} />
      <Gallery />
      <PopularTimes />
      <StoreInfo />
    </>
  );
}