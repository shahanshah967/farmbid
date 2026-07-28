import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-24 bg-[#FAFBF8]">

            <div className="max-w-7xl mx-auto px-6">

                <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-green-700 via-green-600 to-emerald-600">

                    {/* Decorative Circles */}

                    <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/10 rounded-full"></div>
                    <div className="absolute -bottom-32 -right-20 w-96 h-96 bg-white/10 rounded-full"></div>

                    <div className="relative grid lg:grid-cols-2 gap-12 items-center p-10 lg:p-16">

                        {/* Left Side */}

                        <div className="text-white">

                            <span className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-medium">
                                🚜 Join India's Smart Farming Network
                            </span>

                            <h2 className="mt-6 text-4xl lg:text-6xl font-bold leading-tight">
                                Ready to Earn
                                <br />
                                More From Every Harvest?
                            </h2>

                            <p className="mt-6 text-lg text-green-100 leading-8 max-w-xl">
                                Compare mandi prices, discover verified buyers,
                                calculate your profit, and sell your crops with confidence.
                                FarmBid helps you maximize every harvest.
                            </p>

                            {/* Benefits */}

                            <div className="grid sm:grid-cols-2 gap-4 mt-8">

                                <div className="flex items-center gap-3">
                                    <CheckCircle2 />
                                    <span>Live Mandi Prices</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <CheckCircle2 />
                                    <span>Verified Buyers</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <CheckCircle2 />
                                    <span>Profit Calculator</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <CheckCircle2 />
                                    <span>Secure Payments</span>
                                </div>

                            </div>

                            {/* Buttons */}

                            <div className="flex flex-wrap gap-5 mt-10">

                                <button className="bg-white text-green-700 px-8 py-4 rounded-xl font-semibold flex items-center gap-2 hover:bg-gray-100 transition">

                                    Get Started

                                    <ArrowRight size={20} />

                                </button>

                                <button className="border border-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-green-700 transition">

                                    Contact Us

                                </button>

                            </div>

                        </div>

                        {/* Right Side */}

                        <div className="relative flex justify-center">

                            {/* <Image
                                src="/farmer.png"
                                alt="Farmer"
                                width={420}
                                height={420}
                                className="relative z-10"
                            /> */}

                            {/* Floating Card 1 */}

                            {/* <div className="absolute top-10 left-0 bg-white rounded-2xl shadow-xl p-5">

                                <p className="text-gray-500 text-sm">
                                    Extra Profit
                                </p>

                                <h3 className="text-3xl font-bold text-green-700 mt-2">
                                    ₹18,450
                                </h3>

                            </div> */}

                            {/* Floating Card 2 */}

                            {/* <div className="absolute bottom-10 right-0 bg-white rounded-2xl shadow-xl p-5">

                                <p className="text-gray-500 text-sm">
                                    Farmers Joined
                                </p>

                                <h3 className="text-3xl font-bold text-green-700 mt-2">
                                    50K+
                                </h3>

                            </div> */}

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}