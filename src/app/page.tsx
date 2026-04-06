import HeroSection from "@/components/sections/HeroSection";
import ValuesSection from "@/components/sections/ValuesSection";
import BestSellers from "@/components/sections/BestSellers";
import ReviewsSection from "@/components/sections/ReviewsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ValuesSection />
      <BestSellers />
      <ReviewsSection />
    </>
  );
}
