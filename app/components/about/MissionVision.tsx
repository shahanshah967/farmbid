import { Target, Eye, ArrowRight } from "lucide-react";

export default function MissionVision() {
    return (
        <section className="py-24 bg-[#F8FCF7]">

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <div className="text-center max-w-3xl mx-auto">

                    <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
                        Mission & Vision
                    </span>

                    <h2 className="mt-6 text-5xl font-bold text-gray-900">
                        Building the Future of
                        <span className="text-green-700"> Agricultural Commerce</span>
                    </h2>

                    <p className="mt-6 text-lg text-gray-600 leading-8">
                        We believe technology can bridge the information gap between
                        farmers and markets, enabling fair pricing, transparency,
                        and better opportunities for everyone in the agricultural
                        ecosystem.
                    </p>

                </div>

                {/* Cards */}

                <div className="grid lg:grid-cols-2 gap-10 mt-20">

                    {/* Mission Card */}

                    <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl border border-gray-100 p-10 hover:-translate-y-2 transition duration-300">

                        <div className="absolute top-0 left-0 h-2 w-full bg-green-600"></div>

                        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">

                            <Target
                                size={40}
                                className="text-green-700"
                            />

                        </div>

                        <h3 className="mt-8 text-3xl font-bold text-gray-900">

                            Our Mission

                        </h3>

                        <p className="mt-6 text-gray-600 leading-8 text-lg">

                            To empower farmers with accurate market intelligence,
                            AI-driven recommendations, verified buyers, and digital
                            tools that help maximize profits while reducing dependency
                            on middlemen.

                        </p>

                        <div className="mt-8 space-y-4">

                            <div className="flex items-center gap-3">

                                <ArrowRight className="text-green-600" />

                                <span>Real-time mandi prices</span>

                            </div>

                            <div className="flex items-center gap-3">

                                <ArrowRight className="text-green-600" />

                                <span>Profit estimation before selling</span>

                            </div>

                            <div className="flex items-center gap-3">

                                <ArrowRight className="text-green-600" />

                                <span>Transparent agricultural marketplace</span>

                            </div>

                        </div>

                    </div>

                    {/* Vision Card */}

                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-700 to-green-600 text-white shadow-xl p-10 hover:-translate-y-2 transition duration-300">

                        <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">

                            <Eye
                                size={40}
                                className="text-white"
                            />

                        </div>

                        <h3 className="mt-8 text-3xl font-bold">

                            Our Vision

                        </h3>

                        <p className="mt-6 leading-8 text-lg text-green-100">

                            To become India's most trusted AgriTech platform where every
                            farmer can make informed selling decisions, access fair
                            markets, and improve their livelihood through technology
                            and transparency.

                        </p>

                        <div className="mt-8 grid grid-cols-2 gap-4">

                            <div className="bg-white/10 rounded-2xl p-5">

                                <h4 className="text-3xl font-bold">

                                    2030

                                </h4>

                                <p className="mt-2 text-green-100">

                                    National Vision

                                </p>

                            </div>

                            <div className="bg-white/10 rounded-2xl p-5">

                                <h4 className="text-3xl font-bold">

                                    1M+

                                </h4>

                                <p className="mt-2 text-green-100">

                                    Farmers Impacted

                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Bottom Quote */}

                <div className="mt-20 bg-white rounded-3xl shadow-lg border border-gray-100 p-10 text-center">

                    <h3 className="text-3xl font-bold text-gray-900 leading-relaxed">

                        "We don't just build technology for agriculture.
                        <br />
                        We build technology that helps farmers make
                        <span className="text-green-700"> better decisions, earn better profits, and build a stronger future.</span>"

                    </h3>

                </div>

            </div>

        </section>
    );
}