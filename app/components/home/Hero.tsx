import Image from "next/image";
import { MapPin, TrendingUp } from "lucide-react";

export default function Hero() {
    return (
        <section className="bg-gradient-to-b from-green-50 to-white">
            <div className="max-w-7xl mx-auto px-6 py-16">

                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <div>

                        <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
                            Sell Your Crops at
                            <br />
                            <span className="text-green-700">
                                the Best Price.
                            </span>
                            <br />
                            Every Time.
                        </h1>

                        <p className="mt-6 text-lg text-gray-600 leading-8">
                            Compare mandi prices, find verified buyers,
                            calculate profit and sell smarter with FarmBid.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-4 mt-8">

                            <button className="bg-green-700 text-white px-8 py-4 rounded-xl hover:bg-green-800 transition">
                                Get Started
                            </button>

                            <button className="border border-gray-300 px-8 py-4 rounded-xl hover:bg-gray-100 transition">
                                Check Live Prices
                            </button>

                        </div>

                        {/* Trusted */}
                        <div className="flex items-center gap-4 mt-8">

                            <div className="flex -space-x-3">

                                <img
                                    src="https://i.pravatar.cc/40?img=1"
                                    className="w-10 h-10 rounded-full border-2 border-white"
                                />

                                <img
                                    src="https://i.pravatar.cc/40?img=2"
                                    className="w-10 h-10 rounded-full border-2 border-white"
                                />

                                <img
                                    src="https://i.pravatar.cc/40?img=3"
                                    className="w-10 h-10 rounded-full border-2 border-white"
                                />

                            </div>

                            <p className="text-gray-600">
                                Trusted by
                                <span className="font-semibold text-green-700">
                                    {" "}50,000+ Farmers
                                </span>
                                {" "}across India
                            </p>

                        </div>

                    </div>

                    {/* Right Content */}
                    {/* Right Content */}
                    <div className="relative flex justify-center min-h-[650px]">

                        {/* Farmer Image */}

                        {/* <Image
                            src="/farmer.png"
                            alt="Farmer"
                            width={600}
                            height={650}
                            className="object-contain"
                            priority
                        /> */}

                        {/* Floating Market Card */}

                        <div className="absolute top-16 right-0 translate-x-10 lg:right-0 w-80 bg-white rounded-3xl shadow-2xl overflow-hidden z-20">

                            <div className="p-5">

                                <h3 className="font-bold text-lg">
                                    Today's Best Market
                                </h3>

                                <div className="mt-5">

                                    <p className="text-gray-500">
                                        Wheat (गेहूं)
                                    </p>

                                    <h2 className="text-4xl font-bold text-green-700 mt-2">
                                        ₹2,850
                                    </h2>

                                    <p className="text-gray-500">
                                        / Quintal
                                    </p>

                                </div>

                                <div className="mt-5 space-y-3">

                                    <div className="flex items-center gap-2">
                                        <MapPin size={18} />
                                        <span>Raigarh Mandi, MP</span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <TrendingUp size={18} />
                                        <span>Distance: 32 km</span>
                                    </div>

                                </div>

                            </div>

                            <div className="bg-green-700 text-white p-5">

                                <p className="text-sm">
                                    Expected Profit
                                </p>

                                <h2 className="text-3xl font-bold mt-1">
                                    ₹1,950
                                </h2>

                                <button className="w-full bg-white text-green-700 rounded-xl py-3 mt-4">
                                    View All Markets
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}