import {
    TrendingUp,
    Wheat,
    Calculator,
    Users,
    Clock3,
} from "lucide-react";

const features = [
    {
        icon: TrendingUp,
        title: "Live Mandi Prices",
        description: "Real-time crop prices across India.",
    },
    {
        icon: Wheat,
        title: "Best Market Recommendation",
        description: "AI suggests the most profitable markets.",
    },
    {
        icon: Calculator,
        title: "Profit Calculator",
        description: "Know your profit after transport & selling costs.",
    },
    {
        icon: Users,
        title: "Nearby Buyers & Auctions",
        description: "Connect with verified buyers directly.",
    },
    {
        icon: Clock3,
        title: "Save Time & Money",
        description: "Reduce travel and maximize earnings.",
    },
];

export default function FeatureCards() {
    return (
        <section className="bg-white -mt-8 relative z-20">

            <div className="max-w-7xl mx-auto px-6">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">

                    {features.map((feature, index) => {

                        const Icon = feature.icon;

                        return (
                            <div
                                key={index}
                                className="
                  bg-white
                  rounded-3xl
                  p-6
                  shadow-md
                  hover:shadow-2xl
                  hover:-translate-y-2
                  transition-all
                  duration-300
                  border
                  border-gray-100
                "
                            >

                                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">

                                    <Icon
                                        size={30}
                                        className="text-green-700"
                                    />

                                </div>

                                <h3 className="mt-5 font-bold text-lg text-gray-900 leading-6">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-gray-600 text-sm leading-6">
                                    {feature.description}
                                </p>

                            </div>
                        );

                    })}

                </div>

            </div>

        </section>
    );
}