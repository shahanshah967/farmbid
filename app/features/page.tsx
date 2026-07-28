import {
    TrendingUp,
    Calculator,
    MapPinned,
    Users,
    LineChart,
    ShieldCheck,
    Wallet,
    BarChart3,
} from "lucide-react";

const features = [
    {
        icon: TrendingUp,
        title: "Live Mandi Prices",
        desc: "Compare real-time crop prices from mandis across India and choose the best market."
    },
    {
        icon: MapPinned,
        title: "Best Market Recommendation",
        desc: "AI recommends the most profitable mandi based on price, demand and distance."
    },
    {
        icon: Calculator,
        title: "Profit Calculator",
        desc: "Calculate expected profit after transportation and other selling costs."
    },
    {
        icon: Users,
        title: "Verified Buyers & Auctions",
        desc: "Sell directly to verified buyers, FPOs, traders and food processing companies."
    },
    {
        icon: LineChart,
        title: "Price Trend Forecast",
        desc: "Predict future crop prices with AI-powered market insights and demand analysis."
    },
    {
        icon: BarChart3,
        title: "Sales & Profit Tracking",
        desc: "Monitor sales, profits and transaction history from a single dashboard."
    },
    {
        icon: ShieldCheck,
        title: "Secure & Transparent",
        desc: "Transparent pricing, verified buyers and secure digital payments."
    },
    {
        icon: Wallet,
        title: "Better Profit",
        desc: "Sell at the right place and right time to maximize your earnings."
    },
];

export default function Features() {
    return (
        <section className="bg-[#F8FCF8] py-24">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center">
                    <h2 className="text-5xl font-bold text-gray-900">
                        Powerful Features
                    </h2>

                    <p className="mt-4 text-gray-600 text-lg">
                        Everything you need to sell crops smarter and earn more.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition duration-300 hover:-translate-y-2"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center">
                                    <Icon size={32} className="text-green-700" />
                                </div>

                                <h3 className="mt-6 text-xl font-bold">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-gray-600 leading-7">
                                    {feature.desc}
                                </p>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
}