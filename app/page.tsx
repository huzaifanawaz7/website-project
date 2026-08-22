import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Categories from "@/components/Categories";
import FeaturedItems from "@/components/FeaturedItems";
import WhyUs from "@/components/WhyUs";
import IntroSection from "@/components/IntroSection";
import Reviews from "@/components/Reviews";
import LocationSection from "@/components/LocationSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <Categories />
      <FeaturedItems />
      <WhyUs />
      <IntroSection />
      <Reviews />
      <LocationSection />
    </>
  );
}
