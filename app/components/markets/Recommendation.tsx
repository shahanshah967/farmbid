import {
    BrainCircuit,
    MapPin,
    Truck,
    IndianRupee,
    CheckCircle2,
    ArrowRight,
} from "lucide-react";

export default function Recommendation() {
    return (
        <section className="py-24 bg-gradient-to-br from-green-50 via-white to-green-100">

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <div className="text-center">

                    <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-green-700 font-medium">

                        <BrainCircuit size={18} />

                        Smart Recommendation

                    </span>

                    <h2 className="mt-6 text-5xl font-bold text-gray-900">
                        Find the Best Market,
                        <span className="text-green-700"> Not Just the Nearest</span>
                    </h2>

                    <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto leading-8">
                        FarmBid analyzes live mandi prices, transportation costs, and
                        market trends to recommend where you can maximize your earnings.
                    </p>

                </div>

                {/* Content */}

                <div className="grid lg:grid-cols-2 gap-12 mt-20">

                    {/* Left Card */}

                    <div className="bg-white rounded-3xl shadow-xl p-8">

                        <div className="flex items-center justify-between">

                            <h3 className="text-2xl font-bold">
                                AI Recommendation
                            </h3>

                            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                                96% Confidence
                            </span>

                        </div>

                        <div className="mt-8 space-y-6">

                            <div className="flex justify-between">

                                <span className="text-gray-500">
                                    Crop
                                </span>

                                <span className="font-semibold">
                                    Wheat
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span className="text-gray-500">
                                    Best Market
                                </span>

                                <span className="font-semibold text-green-700">
                                    Indore Mandi
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span className="text-gray-500">
                                    Selling Price
                                </span>

                                <span className="font-bold text-green-700">
                                    ₹2,850 / Quintal
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span className="text-gray-500">
                                    Distance
                                </span>

                                <span className="font-semibold">
                                    38 km
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span className="text-gray-500">
                                    Extra Profit
                                </span>

                                <span className="font-bold text-green-700">
                                    +₹1,250
                                </span>

                            </div>

                        </div>

                        <button className="mt-10 w-full rounded-xl bg-green-700 py-4 text-white font-semibold hover:bg-green-800 transition flex items-center justify-center gap-2">

                            View Recommendation

                            <ArrowRight size={18} />

                        </button>

                    </div>

                    {/* Right Side */}

                    <div className="space-y-6">

                        <div className="bg-white rounded-3xl shadow-lg p-6 flex gap-4">

                            <div className="h-14 w-14 rounded-2xl bg-green-100 flex items-center justify-center">

                                <IndianRupee className="text-green-700" />

                            </div>

                            <div>

                                <h3 className="font-bold text-xl">
                                    Higher Selling Price
                                </h3>

                                <p className="text-gray-600 mt-2">
                                    Compare prices across hundreds of mandis to identify
                                    the most profitable market.
                                </p>

                            </div>

                        </div>

                        <div className="bg-white rounded-3xl shadow-lg p-6 flex gap-4">

                            <div className="h-14 w-14 rounded-2xl bg-green-100 flex items-center justify-center">

                                <Truck className="text-green-700" />

                            </div>

                            <div>

                                <h3 className="font-bold text-xl">
                                    Transport Cost Analysis
                                </h3>

                                <p className="text-gray-600 mt-2">
                                    Recommendations consider transportation expenses,
                                    ensuring the highest net profit.
                                </p>

                            </div>

                        </div>

                        <div className="bg-white rounded-3xl shadow-lg p-6 flex gap-4">

                            <div className="h-14 w-14 rounded-2xl bg-green-100 flex items-center justify-center">

                                <MapPin className="text-green-700" />

                            </div>

                            <div>

                                <h3 className="font-bold text-xl">
                                    Verified Market Insights
                                </h3>

                                <p className="text-gray-600 mt-2">
                                    Receive recommendations based on trusted market data,
                                    demand trends, and buyer availability.
                                </p>

                            </div>

                        </div>

                        <div className="bg-green-700 rounded-3xl p-6 text-white flex items-center gap-4">

                            <CheckCircle2 size={42} />

                            <div>

                                <h3 className="font-bold text-xl">
                                    Smarter Decisions = Better Earnings
                                </h3>

                                <p className="text-green-100 mt-2">
                                    FarmBid helps farmers maximize profits with data-driven
                                    market recommendations.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}