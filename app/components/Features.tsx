import {
    TrendingUp,
    Calculator,
    MapPinned,
    Users,
} from "lucide-react";

const features = [
    {
        icon: TrendingUp,
        title: "Live Mandi Prices",
        desc: "Compare prices across India."
    },
    {
        icon: Calculator,
        title: "Profit Calculator",
        desc: "Estimate your profit instantly."
    },
    {
        icon: MapPinned,
        title: "Nearby Markets",
        desc: "Find the best market nearby."
    },
    {
        icon: Users,
        title: "Verified Buyers",
        desc: "Sell directly without middlemen."
    }
];

export default function Features() {
    return (
        <section className="bg-gray-50 py-24">

            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-4xl font-bold text-center">
                    Why FarmBid?
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

                    {features.map((item) => {

                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="bg-white rounded-3xl p-8 shadow hover:shadow-xl transition"
                            >

                                <Icon
                                    size={40}
                                    className="text-green-700"
                                />

                                <h3 className="text-xl font-semibold mt-6">
                                    {item.title}
                                </h3>

                                <p className="text-gray-600 mt-3">
                                    {item.desc}
                                </p>

                            </div>
                        );

                    })}

                </div>

            </div>

        </section>
    );
}