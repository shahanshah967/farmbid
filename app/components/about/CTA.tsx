import Image from "next/image";
import { ArrowRight, CheckCircle2, TrendingUp, Users } from "lucide-react";

export default function CTA() {
    return (
        <section className="relative overflow-hidden py-24 bg-gradient-to-br from-green-700 via-green-600 to-emerald-700">

            {/* Background Decorations */}
            <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-white/10 blur-3xl"></div>
            <div className="absolute -bottom-40 -right-40 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl"></div>

            <div className="relative max-w-7xl mx-auto px-6">

                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* LEFT */}

                    <div>

                        <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-white font-medium">
                            Join the FarmBid Movement
                        </span>

                        <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-white leading-tight">
                            Together We Can Build
                            <br />
                            A Smarter Future
                            <br />
                            For Every Farmer
                        </h2>

                        <p className="mt-8 text-lg text-green-100 leading-8 max-w-xl">
                            Whether you're a farmer looking for better prices, a buyer
                            searching for quality produce, or an organization supporting
                            agriculture, FarmBid is built for you.
                        </p>

                        {/* Benefits */}

                        <div className="mt-10 space-y-4">

                            <div className="flex items-center gap-3 text-white">
                                <CheckCircle2 />
                                <span>Compare live mandi prices instantly</span>
                            </div>

                            <div className="flex items-center gap-3 text-white">
                                <CheckCircle2 />
                                <span>Find verified buyers with confidence</span>
                            </div>

                            <div className="flex items-center gap-3 text-white">
                                <CheckCircle2 />
                                <span>Maximize profits with smart recommendations</span>
                            </div>

                        </div>

                        {/* Buttons */}

                        <div className="mt-10 flex flex-wrap gap-4">

                            <button className="bg-white text-green-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition flex items-center gap-2">

                                Get Started

                                <ArrowRight size={20} />

                            </button>

                            <button className="border border-white/30 text-white px-8 py-4 rounded-xl hover:bg-white/10 transition">

                                Contact Us

                            </button>

                        </div>

                        {/* Trust Stats */}

                        <div className="grid grid-cols-3 gap-8 mt-14">

                            <div>

                                <h3 className="text-4xl font-bold text-white">

                                    50K+

                                </h3>

                                <p className="text-green-100 mt-2">

                                    Farmers

                                </p>

                            </div>

                            <div>

                                <h3 className="text-4xl font-bold text-white">

                                    800+

                                </h3>

                                <p className="text-green-100 mt-2">

                                    Mandis

                                </p>

                            </div>

                            <div>

                                <h3 className="text-4xl font-bold text-white">

                                    ₹500Cr+

                                </h3>

                                <p className="text-green-100 mt-2">

                                    Trade Value

                                </p>

                            </div>

                        </div>

                    </div>

                    {/* RIGHT */}

                    <div className="relative flex justify-center">

                        {/* <Image
                            src="/farmer.png"
                            alt="Farmer"
                            width={520}
                            height={520}
                            className="relative z-10"
                        /> */}

                        {/* Card */}

                        {/* <div className="absolute top-10 left-0 bg-white rounded-3xl shadow-2xl p-6">

                            <div className="flex items-center gap-4">

                                <TrendingUp
                                    className="text-green-700"
                                    size={34}
                                />

                                <div>

                                    <p className="text-gray-500 text-sm">

                                        Extra Profit

                                    </p>

                                    <h3 className="text-3xl font-bold text-green-700">

                                        +25%

                                    </h3>

                                </div>

                            </div>

                        </div> */}

                        {/* Card */}

                        {/* <div className="absolute bottom-6 right-0 bg-white rounded-3xl shadow-2xl p-6">

                            <div className="flex items-center gap-4">

                                <Users
                                    className="text-green-700"
                                    size={34}
                                />

                                <div>

                                    <p className="text-gray-500 text-sm">

                                        Community

                                    </p>

                                    <h3 className="text-3xl font-bold text-green-700">

                                        50K+

                                    </h3>

                                </div>

                            </div>

                        </div> */}

                    </div>

                </div>

            </div>

        </section>
    );
}