import Image from "next/image";
import HeroSection from "./components/HeroSection";
import CategoryShowcase from "./components/CategoryShowcase";
import FeaturedProducts from "./components/FeaturedProducts";
import SeasonalSale from "./components/SeasonalSale";
import homeData from "./data/home.json";
import TestimonialsSection from "./components/TestimonialsSection";
import NewsletterSignup from "./components/NewsletterSignup";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategoryShowcase data={homeData.categoryShowcase}/>
      <FeaturedProducts data={homeData.featuredProducts}/>
      <FeaturedProducts data={homeData.seasonalSale}/>
      <TestimonialsSection />
      <NewsletterSignup />
    </>
  );
}
