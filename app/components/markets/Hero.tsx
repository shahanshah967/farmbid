import { Search, TrendingUp, MapPin, ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-green-100 py-24">

            {/* Background Blur */}
            <div className="absolute -top-32 -left-32 h-72 w-72 rounded-full bg-green-200/30 blur-3xl"></div>
            <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-green-300/30 blur-3xl"></div>

            <div className="relative max-w-7xl mx-auto px-6">

                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <div>

                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-green-700 font-medium">
                            <TrendingUp size={18} />
                            Live Market Intelligence
                        </span>

                        <h1 className="mt-8 text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
                            Compare
                            <span className="text-green-700"> Mandi Prices </span>
                            Across India
                        </h1>

                        <p className="mt-6 text-lg leading-8 text-gray-600 max-w-xl">
                            Find today's crop prices, compare markets, and discover the
                            most profitable place to sell your harvest using real-time
                            market data.
                        </p>

                        {/* Search */}
                        <div className="mt-10 flex flex-col sm:flex-row gap-4">

                            <div className="flex items-center bg-white rounded-xl border border-gray-200 px-4 py-4 shadow-sm flex-1">

                                <Search className="text-gray-400 mr-3" size={20} />

                                <input
                                    type="text"
                                    placeholder="Search crop (e.g. Wheat)"
                                    className="w-full outline-none text-gray-700"
                                />

                            </div>

                            <button className="bg-green-700 hover:bg-green-800 transition text-white px-8 rounded-xl font-semibold flex items-center justify-center gap-2">

                                Search

                                <ArrowRight size={18} />

                            </button>

                        </div>

                        {/* Small Stats */}

                        <div className="grid grid-cols-3 gap-6 mt-12">

                            <div>

                                <h3 className="text-3xl font-bold text-green-700">
                                    800+
                                </h3>

                                <p className="text-gray-600 mt-2">
                                    Markets
                                </p>

                            </div>

                            <div>

                                <h3 className="text-3xl font-bold text-green-700">
                                    150+
                                </h3>

                                <p className="text-gray-600 mt-2">
                                    Crops
                                </p>

                            </div>

                            <div>

                                <h3 className="text-3xl font-bold text-green-700">
                                    Live
                                </h3>

                                <p className="text-gray-600 mt-2">
                                    Updates
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* Right Content */}

                    <div className="relative">

                        {/* Main Card */}

                        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

                            <div className="bg-green-700 p-6 text-white">

                                <h2 className="text-2xl font-bold">
                                    Today's Best Market
                                </h2>

                                <p className="text-green-100 mt-2">
                                    Recommended by FarmBid AI
                                </p>

                            </div>

                            <div className="p-8">

                                <div className="flex justify-between items-center border-b pb-5">

                                    <div>

                                        <p className="text-gray-500">
                                            Crop
                                        </p>

                                        <h3 className="text-2xl font-bold">
                                            Wheat
                                        </h3>

                                    </div>

                                    <h2 className="text-4xl font-bold text-green-700">
                                        ₹2,850
                                    </h2>

                                </div>

                                <div className="mt-6 space-y-4">

                                    <div className="flex items-center gap-3">

                                        <MapPin className="text-green-700" size={20} />

                                        <span>
                                            Indore Mandi, Madhya Pradesh
                                        </span>

                                    </div>

                                    <div className="flex items-center gap-3">

                                        <TrendingUp className="text-green-700" size={20} />

                                        <span>
                                            +₹250 higher than nearby markets
                                        </span>

                                    </div>

                                </div>

                                <button className="mt-8 w-full rounded-xl bg-green-700 py-4 text-white font-semibold hover:bg-green-800 transition">

                                    View All Market Prices

                                </button>

                            </div>

                        </div>

                        {/* Floating Card */}

                        {/* <div className="absolute -top-6 -left-8 rounded-2xl bg-white shadow-xl p-5">

                            <p className="text-gray-500 text-sm">
                                Highest Price
                            </p>

                            <h3 className="text-3xl font-bold text-green-700">
                                ₹2,850
                            </h3>

                        </div> */}

                        {/* Floating Card */}

                        {/* <div className="absolute -bottom-6 right-6 rounded-2xl bg-green-700 text-white shadow-xl p-5">

                            <p className="text-green-100 text-sm">
                                AI Confidence
                            </p>

                            <h3 className="text-3xl font-bold">
                                96%
                            </h3>

                        </div> */}

                    </div>

                </div>

            </div>

        </section>
    );
}