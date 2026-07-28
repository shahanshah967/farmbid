import Hero from "../components/about/Hero";
import Story from "../components/about/Story";
import MissionVision from "../components/about/MissionVision";
import WhatWeOffer from "../components/about/WhatWeOffer";
import WhyFarmBid from "../components/about/WhyFarmBid";
import Values from "../components/about/Values";
import CTA from "../components/about/CTA";

export default function AboutPage() {
    return (
        <main className="bg-[#FAFBF8]">

            {/* Hero */}
            <Hero />

            {/* Our Story */}
            <Story />

            {/* Mission & Vision */}
            <MissionVision />

            {/* What We Offer */}
            <WhatWeOffer />

            {/* Why FarmBid */}
            <WhyFarmBid />

            {/* Values */}
            <Values />

            {/* CTA */}
            <CTA />

        </main>
    );
}
