import Hero from "./components/home/Hero";
import FeatureCards from "./components/home/FeatureCards";
import HowItWorks from "./components/home/HowItWorks";
import WhyFarmBid from "./components/home/WhyFarmBid";
import LivePrices from "./components/home/LivePrices";
import Stats from "./components/home/Stats";
import CTA from "./components/home/CTA";

export default function Home() {
  return (
    <main className="bg-[#FAFBF8]">

      {/* Hero Section */}
      <Hero />

      {/* Feature Cards */}
      <FeatureCards />

      {/* How It Works */}
      <HowItWorks />

      {/* Why FarmBid */}
      <WhyFarmBid />

      {/* Live Market Prices */}
      <LivePrices />

      {/* Statistics */}
      <Stats />

      {/* Call To Action */}
      <CTA />

    </main>
  );
}