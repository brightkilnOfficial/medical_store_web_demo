import { HeroSection } from "@/components/home/hero-section";
import { TrustSection } from "@/components/home/trust-section";
import { CategorySection } from "@/components/home/category-section";
import { FeaturedMedicinesSection } from "@/components/home/featured-medicines-section";
import { HowToOrderSection } from "@/components/home/how-to-order-section";
import { PharmacyServicesSection } from "@/components/home/pharmacy-services-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <CategorySection />
      <FeaturedMedicinesSection />
      <HowToOrderSection />
      <PharmacyServicesSection />
    </>
  );
}
