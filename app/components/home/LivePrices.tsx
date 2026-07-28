import {
    Search,
    TrendingUp,
    TrendingDown,
    MapPin,
} from "lucide-react";

const marketData = [
    {
        crop: "🌾 Wheat",
        market: "Indore Mandi",
        today: "₹2,850",
        yesterday: "₹2,760",
        change: "+₹90",
        status: "Sell Today",
        positive: true,
    },
    {
        crop: "🌽 Maize",
        market: "Nagpur Mandi",
        today: "₹2,120",
        yesterday: "₹2,180",
        change: "-₹60",
        status: "Wait 2 Days",
        positive: false,
    },
    {
        crop: "🧅 Onion",
        market: "Nashik Mandi",
        today: "₹1,940",
        yesterday: "₹1,820",
        change: "+₹120",
        status: "Sell Today",
        positive: true,
    },
    {
        crop: "🍅 Tomato",
        market: "Bengaluru Mandi",
        today: "₹1,360",
        yesterday: "₹1,420",
        change: "-₹60",
        status: "Hold",
        positive: false,
    },
    {
        crop: "🌾 Rice",
        market: "Hyderabad Mandi",
        today: "₹2,640",
        yesterday: "₹2,610",
        change: "+₹30",
        status: "Sell Today",
        positive: true,
    },
];

export default function LivePrices() {
    return (
        <section className="py-24 bg-gray-50">

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <div className="text-center">

                    <span className="text-green-700 font-semibold uppercase tracking-wide">
                        Live Mandi Prices
                    </span>

                    <h2 className="mt-3 text-5xl font-bold text-gray-900">
                        Compare Prices Across India
                    </h2>

                    <p className="mt-4 text-lg text-gray-600">
                        Get today's market prices and sell at the most profitable mandi.
                    </p>

                </div>

                {/* Search */}

                <div className="mt-12 max-w-xl mx-auto">

                    <div className="flex items-center bg-white rounded-2xl shadow-md px-5 py-4">

                        <Search className="text-gray-400" />

                        <input
                            type="text"
                            placeholder="Search crop or mandi..."
                            className="ml-4 w-full outline-none"
                        />

                    </div>

                </div>

                {/* Price Cards */}

                <div className="grid md:grid-cols-3 gap-6 mt-14">

                    <div className="bg-white rounded-3xl shadow-lg p-6">

                        <p className="text-gray-500">
                            Highest Price Today
                        </p>

                        <h3 className="text-4xl font-bold text-green-700 mt-3">
                            ₹2,850
                        </h3>

                        <p className="mt-2 text-gray-600">
                            Wheat • Indore
                        </p>

                    </div>

                    <div className="bg-white rounded-3xl shadow-lg p-6">

                        <p className="text-gray-500">
                            Markets Covered
                        </p>

                        <h3 className="text-4xl font-bold text-green-700 mt-3">
                            800+
                        </h3>

                        <p className="mt-2 text-gray-600">
                            Across India
                        </p>

                    </div>

                    <div className="bg-white rounded-3xl shadow-lg p-6">

                        <p className="text-gray-500">
                            AI Recommendation
                        </p>

                        <h3 className="text-3xl font-bold text-green-700 mt-3">
                            Sell Wheat
                        </h3>

                        <p className="mt-2 text-gray-600">
                            Today for maximum profit
                        </p>

                    </div>

                </div>

                {/* Table */}

                <div className="mt-16 overflow-x-auto bg-white rounded-3xl shadow-xl">

                    <table className="w-full">

                        <thead className="bg-green-700 text-white">

                            <tr>

                                <th className="text-left px-6 py-5">
                                    Crop
                                </th>

                                <th className="text-left px-6 py-5">
                                    Market
                                </th>

                                <th className="text-left px-6 py-5">
                                    Today
                                </th>

                                <th className="text-left px-6 py-5">
                                    Yesterday
                                </th>

                                <th className="text-left px-6 py-5">
                                    Change
                                </th>

                                <th className="text-left px-6 py-5">
                                    Recommendation
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {marketData.map((item, index) => (

                                <tr
                                    key={index}
                                    className="border-b hover:bg-green-50 transition"
                                >

                                    <td className="px-6 py-5 font-semibold">
                                        {item.crop}
                                    </td>

                                    <td className="px-6 py-5">

                                        <div className="flex items-center gap-2">

                                            <MapPin size={16} />

                                            {item.market}

                                        </div>

                                    </td>

                                    <td className="px-6 py-5 font-bold">
                                        {item.today}
                                    </td>

                                    <td className="px-6 py-5">
                                        {item.yesterday}
                                    </td>

                                    <td className="px-6 py-5">

                                        <div
                                            className={`flex items-center gap-2 ${item.positive
                                                    ? "text-green-700"
                                                    : "text-red-600"
                                                }`}
                                        >

                                            {item.positive ? (
                                                <TrendingUp size={18} />
                                            ) : (
                                                <TrendingDown size={18} />
                                            )}

                                            {item.change}

                                        </div>

                                    </td>

                                    <td className="px-6 py-5">

                                        <span
                                            className={`px-4 py-2 rounded-full text-sm font-semibold ${item.positive
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {item.status}
                                        </span>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </section>
    );
}