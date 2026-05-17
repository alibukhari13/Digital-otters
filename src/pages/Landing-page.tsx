
import Assessment from "@/sections/Home/Assessment";
import CallToAction from "@/sections/Home/CallToAction";
import PricingPlans from "@/sections/Home/PricingPlans";
import ExploreResources from "@/sections/Home/ExploreResources";
import FAQ from "@/sections/Home/FAQ";
import Hero from "@/sections/Home/Hero";
import GlobalPartners from "@/sections/Home/Global-Partners";
import PremiumSolutions from "@/sections/Home/Premium-Solutions";
import Reviews from "@/sections/Home/Reviews";
import BookDemo from "@/sections/Home/BookDemo";
import Bilingual from "@/sections/Home/Bilingual";

export default function Home() {
  return (
    <>
      <Hero />
      <PremiumSolutions />
      <GlobalPartners />
            <BookDemo/>
<Bilingual/>
<Assessment/>
      <Reviews/>
      <PricingPlans/>
      <ExploreResources/>
      <FAQ/>
      <CallToAction/>
    </>
  );
}