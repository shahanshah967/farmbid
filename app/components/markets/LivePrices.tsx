import {
    TrendingUp,
    TrendingDown,
    MapPin,
    ArrowRight,
} from "lucide-react";

const marketData = [
    {
        crop: "🌾 Wheat",
        market: "Indore Mandi",
        state: "Madhya Pradesh",
        price: "₹2,850",
        trend: "up",
    },
    {
        crop: "🌽 Maize",
        market: "Warangal",
        state: "Telangana",
        price: "₹2,180",
        trend: "down",
    },
    {
        crop: "🍅 Tomato",
        market: "Kolar",
        state: "Karnataka",
        price: "₹1,920",
        trend: "up",
    },
    {
        crop: "🧅 Onion",
        market: "Nashik",
        state: "Maharashtra",
        price: "₹2,430",
        trend: "up",
    },
];

export default function LivePrices() {
    return (
        <section className="py-24 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <div className="text-center">

                    <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
                        Live Market Prices
                    </span>

                    <h2 className="mt-6 text-5xl font-bold text-gray-900">
                        Today's Mandi Prices
                    </h2>

                    <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
                        Compare crop prices from different mandis and discover
                        the best selling opportunities before you travel.
                    </p>

                </div>

                {/* Summary Cards */}

                <div className="grid md:grid-cols-3 gap-6 mt-16">

                    <div className="bg-green-50 rounded-3xl p-8 shadow-sm">

                        <h3 className="text-gray-600">
                            Highest Price Today
                        </h3>

                        <h2 className="text-4xl font-bold text-green-700 mt-3">
                            ₹2,850
                        </h2>

                        <p className="mt-2 text-gray-600">
                            Wheat • Indore Mandi
                        </p>

                    </div>

                    <div className="bg-white border rounded-3xl p-8 shadow-sm">

                        <h3 className="text-gray-600">
                            Markets Covered
                        </h3>

                        <h2 className="text-4xl font-bold mt-3">
                            800+
                        </h2>

                        <p className="mt-2 text-gray-600">
                            Across India
                        </p>

                    </div>

                    <div className="bg-white border rounded-3xl p-8 shadow-sm">

                        <h3 className="text-gray-600">
                            AI Recommendation
                        </h3>

                        <h2 className="text-4xl font-bold text-green-700 mt-3">
                            Sell Today
                        </h2>

                        <p className="mt-2 text-gray-600">
                            High market demand
                        </p>

                    </div>

                </div>

                {/* Price Table */}

                <div className="mt-16 overflow-hidden rounded-3xl border border-gray-200 shadow-lg">

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead className="bg-green-700 text-white">

                                <tr>

                                    <th className="px-6 py-4 text-left">Crop</th>

                                    <th className="px-6 py-4 text-left">Market</th>

                                    <th className="px-6 py-4 text-left">State</th>

                                    <th className="px-6 py-4 text-left">Price</th>

                                    <th className="px-6 py-4 text-left">Trend</th>

                                    <th className="px-6 py-4 text-left">Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {marketData.map((item, index) => (

                                    <tr
                                        key={index}
                                        className="border-b hover:bg-green-50 transition"
                                    >

                                        <td className="px-6 py-5 font-medium">
                                            {item.crop}
                                        </td>

                                        <td className="px-6 py-5">
                                            {item.market}
                                        </td>

                                        <td className="px-6 py-5">
                                            {item.state}
                                        </td>

                                        <td className="px-6 py-5 font-bold text-green-700">
                                            {item.price}
                                        </td>

                                        <td className="px-6 py-5">

                                            {item.trend === "up" ? (
                                                <TrendingUp className="text-green-600" />
                                            ) : (
                                                <TrendingDown className="text-red-500" />
                                            )}

                                        </td>

                                        <td className="px-6 py-5">

                                            <button className="flex items-center gap-2 text-green-700 font-semibold hover:text-green-800">

                                                View

                                                <ArrowRight size={18} />

                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </section>
    );
}