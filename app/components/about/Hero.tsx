import Image from "next/image";
import {
    ArrowRight,
    Leaf,
    Users,
    TrendingUp,
    MapPinned,
} from "lucide-react";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-green-100">

            {/* Background Decoration */}

            <div className="absolute -top-40 -left-40 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-20"></div>

            <div className="absolute -bottom-52 -right-40 w-[450px] h-[450px] bg-green-300 rounded-full blur-3xl opacity-20"></div>

            <div className="max-w-7xl mx-auto px-6 py-24">

                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* LEFT */}

                    <div>

                        {/* Badge */}

                        <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-5 py-2 rounded-full font-medium">

                            <Leaf size={18} />

                            About FarmBid

                        </div>

                        {/* Heading */}

                        <h1 className="mt-8 text-5xl lg:text-7xl font-extrabold leading-tight text-gray-900">

                            Empowering
                            <span className="text-green-700">
                                {" "}India's Farmers
                            </span>

                            <br />

                            Through Technology

                        </h1>

                        {/* Description */}

                        <p className="mt-8 text-lg text-gray-600 leading-9 max-w-2xl">

                            FarmBid is transforming agricultural marketing by helping
                            farmers compare mandi prices, discover verified buyers,
                            estimate profits, and make smarter selling decisions through
                            real-time market intelligence.

                        </p>

                        {/* Buttons */}

                        <div className="flex flex-wrap gap-5 mt-10">

                            <button className="bg-green-700 hover:bg-green-800 transition text-white px-8 py-4 rounded-xl flex items-center gap-2">

                                Explore Platform

                                <ArrowRight size={20} />

                            </button>

                            <button className="border border-gray-300 px-8 py-4 rounded-xl hover:bg-gray-100 transition">

                                Contact Us

                            </button>

                        </div>

                        {/* Stats */}

                        <div className="grid grid-cols-3 gap-8 mt-14">

                            <div>

                                <h2 className="text-4xl font-bold text-green-700">

                                    50K+

                                </h2>

                                <p className="text-gray-600 mt-2">

                                    Farmers

                                </p>

                            </div>

                            <div>

                                <h2 className="text-4xl font-bold text-green-700">

                                    800+

                                </h2>

                                <p className="text-gray-600 mt-2">

                                    Markets

                                </p>

                            </div>

                            <div>

                                <h2 className="text-4xl font-bold text-green-700">

                                    ₹500Cr+

                                </h2>

                                <p className="text-gray-600 mt-2">

                                    Trade Value

                                </p>

                            </div>

                        </div>

                    </div>

                    {/* RIGHT */}

                    <div className="relative flex justify-center">

                        {/* Farmer */}
{/* 
                        <Image
                            src="/farmer.png"
                            alt="Farmer"
                            width={550}
                            height={550}
                            priority
                            className="relative z-10"
                        /> */}

                        {/* Card 1 */}

                        {/* <div className="absolute top-8 left-0 bg-white rounded-3xl shadow-2xl p-6 w-64">

                            <div className="flex items-center gap-3">

                                <TrendingUp className="text-green-700" />

                                <div>

                                    <p className="text-gray-500 text-sm">

                                        Average Profit

                                    </p>

                                    <h3 className="text-2xl font-bold">

                                        +25%

                                    </h3>

                                </div>

                            </div>

                        </div> */}

                        {/* Card 2 */}

                        {/* <div className="absolute bottom-8 right-0 bg-white rounded-3xl shadow-2xl p-6 w-64">

                            <div className="flex items-center gap-3">

                                <MapPinned className="text-green-700" />

                                <div>

                                    <p className="text-gray-500 text-sm">

                                        Connected Markets

                                    </p>

                                    <h3 className="text-2xl font-bold">

                                        800+

                                    </h3>

                                </div>

                            </div>

                        </div> */}

                        {/* Card 3 */}

                        {/* <div className="absolute top-1/2 -left-8 bg-green-700 text-white rounded-3xl shadow-2xl p-6">

                            <Users size={34} />

                            <h3 className="text-3xl font-bold mt-3">

                                50K+

                            </h3>

                            <p className="text-green-100">

                                Happy Farmers

                            </p>

                        </div> */}

                    </div>

                </div>

            </div>

        </section>
    );
}