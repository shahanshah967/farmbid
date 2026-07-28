import {
    TrendingUp,
    Calculator,
    MapPinned,
    Users,
    ShieldCheck,
    BarChart3,
} from "lucide-react";

const services = [
    {
        icon: TrendingUp,
        title: "Live Mandi Prices",
        description:
            "Access real-time crop prices from multiple mandis across India to identify the best selling opportunities.",
    },
    {
        icon: MapPinned,
        title: "Best Market Recommendation",
        description:
            "Our intelligent recommendation system helps farmers choose the most profitable market based on price, distance, and demand.",
    },
    {
        icon: Calculator,
        title: "Profit Calculator",
        description:
            "Estimate your expected profit after transportation, labour, and other selling expenses before leaving your farm.",
    },
    {
        icon: Users,
        title: "Verified Buyers",
        description:
            "Connect directly with trusted buyers, traders, FPOs, and agricultural businesses without unnecessary intermediaries.",
    },
    {
        icon: BarChart3,
        title: "Market Analytics",
        description:
            "Analyze historical price trends, seasonal demand, and market insights to make informed selling decisions.",
    },
    {
        icon: ShieldCheck,
        title: "Secure Transactions",
        description:
            "Experience transparent, reliable, and secure agricultural trading with verified participants.",
    },
];

export default function WhatWeOffer() {
    return (
        <section className="py-24 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <div className="text-center max-w-3xl mx-auto">

                    <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full font-medium">
                        What We Offer
                    </span>

                    <h2 className="mt-6 text-5xl font-bold text-gray-900">
                        Everything Farmers Need
                        <span className="text-green-700"> in One Platform</span>
                    </h2>

                    <p className="mt-6 text-lg text-gray-600 leading-8">
                        FarmBid combines market intelligence, smart recommendations,
                        and digital tools to help farmers make confident,
                        profitable selling decisions.
                    </p>

                </div>

                {/* Cards */}

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

                    {services.map((service, index) => {

                        const Icon = service.icon;

                        return (

                            <div
                                key={index}
                                className="
                  group
                  bg-white
                  border
                  border-gray-100
                  rounded-3xl
                  p-8
                  shadow-lg
                  hover:shadow-2xl
                  hover:-translate-y-3
                  transition-all
                  duration-300
                "
                            >

                                {/* Icon */}

                                <div className="
                  w-20
                  h-20
                  rounded-2xl
                  bg-green-100
                  flex
                  items-center
                  justify-center
                  group-hover:bg-green-700
                  transition
                ">

                                    <Icon
                                        size={38}
                                        className="text-green-700 group-hover:text-white transition"
                                    />

                                </div>

                                {/* Title */}

                                <h3 className="mt-8 text-2xl font-bold text-gray-900">

                                    {service.title}

                                </h3>

                                {/* Description */}

                                <p className="mt-5 text-gray-600 leading-8">

                                    {service.description}

                                </p>

                            </div>

                        );

                    })}

                </div>

                {/* Bottom CTA */}

                <div className="mt-20 rounded-3xl bg-gradient-to-r from-green-700 to-green-600 p-10 text-center text-white">

                    <h3 className="text-4xl font-bold">
                        Smarter Decisions. Better Prices. Greater Profits.
                    </h3>

                    <p className="mt-5 text-lg text-green-100 max-w-3xl mx-auto leading-8">
                        FarmBid brings together technology, transparency, and trusted
                        agricultural markets to help every farmer maximize the value
                        of every harvest.
                    </p>

                    <button className="mt-8 bg-white text-green-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition">
                        Explore the Platform
                    </button>

                </div>

            </div>

        </section>
    );
}