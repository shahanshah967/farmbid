import Image from "next/image";
import {
    CheckCircle2,
    TrendingUp,
    ShieldCheck,
    Wallet,
} from "lucide-react";

const benefits = [
    "Compare mandi prices instantly",
    "Verified buyers across India",
    "AI-powered market recommendations",
    "Transparent & secure payments",
    "Reduce transportation costs",
    "Sell directly without middlemen",
];

export default function WhyFarmBid() {
    return (
        <section className="py-24 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                <div className="grid lg:grid-cols-2 gap-14 items-center">

                    {/* Left Side */}

                    <div>

                        <span className="text-green-700 font-semibold uppercase tracking-wide">
                            Why Choose FarmBid?
                        </span>

                        <h2 className="mt-4 text-5xl font-bold text-gray-900 leading-tight">
                            Empowering Farmers with
                            <span className="text-green-700"> Smart Selling.</span>
                        </h2>

                        <p className="mt-6 text-lg text-gray-600 leading-8">
                            FarmBid helps farmers compare mandi prices, connect with verified
                            buyers, calculate profits, and sell crops at the best possible
                            price with complete transparency.
                        </p>

                        {/* Benefits */}

                        <div className="mt-10 grid sm:grid-cols-2 gap-5">

                            {benefits.map((item, index) => (

                                <div
                                    key={index}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle2
                                        className="text-green-600 mt-1"
                                        size={22}
                                    />

                                    <span className="text-gray-700">
                                        {item}
                                    </span>

                                </div>

                            ))}

                        </div>

                        {/* CTA */}

                        <button className="mt-10 bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-xl transition font-medium">
                            Join FarmBid Today
                        </button>

                    </div>

                    {/* Right Side */}

                    <div className="relative">

                        <div className="bg-gradient-to-br from-green-700 to-green-600 rounded-3xl p-8 text-white shadow-2xl">

                            {/* Farmer */}

                            <div className="flex justify-center">

                                <Image
                                    src="/farmer.png"
                                    alt="Farmer"
                                    width={260}
                                    height={260}
                                    className="rounded-2xl"
                                />

                            </div>

                            {/* Income Card */}

                            <div className="bg-white text-gray-900 rounded-2xl p-5 mt-8">

                                <div className="flex justify-between items-center">

                                    <div>

                                        <p className="text-gray-500 text-sm">
                                            Average Income Increase
                                        </p>

                                        <h3 className="text-3xl font-bold mt-2">
                                            +25%
                                        </h3>

                                    </div>

                                    <TrendingUp
                                        size={42}
                                        className="text-green-700"
                                    />

                                </div>

                            </div>

                            {/* Stats */}

                            <div className="grid grid-cols-2 gap-4 mt-6">

                                <div className="bg-green-800 rounded-2xl p-5">

                                    <Wallet size={30} />

                                    <h3 className="text-2xl font-bold mt-4">
                                        ₹500Cr+
                                    </h3>

                                    <p className="text-green-100 text-sm">
                                        Trade Value
                                    </p>

                                </div>

                                <div className="bg-green-800 rounded-2xl p-5">

                                    <ShieldCheck size={30} />

                                    <h3 className="text-2xl font-bold mt-4">
                                        100%
                                    </h3>

                                    <p className="text-green-100 text-sm">
                                        Verified Buyers
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}