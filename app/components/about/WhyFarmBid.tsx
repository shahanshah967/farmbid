import Image from "next/image";
import {
    CheckCircle2,
    ArrowRight,
    TrendingUp,
    Users,
    MapPinned,
    ShieldCheck,
} from "lucide-react";

const advantages = [
    "Real-time mandi prices from multiple markets",
    "AI-powered best market recommendations",
    "Profit estimation before transportation",
    "Direct access to verified buyers",
    "Transparent and secure marketplace",
    "Simple experience designed for every farmer",
];

export default function WhyFarmBid() {
    return (
        <section className="py-24 bg-[#F8FCF7]">

            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <div className="text-center">

                    <span className="inline-block px-4 py-2 bg-green-100 rounded-full text-green-700 font-medium">
                        Why FarmBid?
                    </span>

                    <h2 className="mt-6 text-5xl font-bold text-gray-900">

                        More Than A Marketplace

                        <span className="text-green-700">
                            {" "}A Smart Farming Partner
                        </span>

                    </h2>

                    <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto leading-8">

                        FarmBid doesn't just help farmers sell crops.
                        We empower them to make better selling decisions,
                        increase profitability, and reduce uncertainty
                        through technology.

                    </p>

                </div>

                {/* Main Section */}

                <div className="grid lg:grid-cols-2 gap-16 mt-20 items-center">

                    {/* LEFT */}

                    <div className="relative">

                        {/* <Image
                            src="/farmer.png"
                            alt="Farmer"
                            width={520}
                            height={520}
                            className="mx-auto"
                        /> */}

                        {/* Floating Card */}

                        {/* <div className="absolute top-6 left-0 bg-white rounded-3xl shadow-xl p-6">

                            <div className="flex items-center gap-3">

                                <TrendingUp
                                    className="text-green-700"
                                    size={32}
                                />

                                <div>

                                    <h3 className="text-3xl font-bold text-green-700">

                                        +25%

                                    </h3>

                                    <p className="text-gray-600">

                                        Higher Average Profit

                                    </p>

                                </div>

                            </div>

                        </div> */}

                        {/* Floating Card */}

                        {/* <div className="absolute bottom-8 right-0 bg-white rounded-3xl shadow-xl p-6">

                            <div className="flex items-center gap-3">

                                <Users
                                    className="text-green-700"
                                    size={32}
                                />

                                <div>

                                    <h3 className="text-3xl font-bold text-green-700">

                                        50K+

                                    </h3>

                                    <p className="text-gray-600">

                                        Farmers Connected

                                    </p>

                                </div>

                            </div>

                        </div> */}

                    </div>

                    {/* RIGHT */}

                    <div>

                        <h3 className="text-4xl font-bold text-gray-900">

                            Why Farmers Choose FarmBid

                        </h3>

                        <p className="mt-6 text-lg text-gray-600 leading-8">

                            We combine real-time agricultural market data,
                            intelligent recommendations, and verified trading
                            opportunities into one simple platform.

                        </p>

                        {/* Benefits */}

                        <div className="mt-10 space-y-5">

                            {advantages.map((item, index) => (

                                <div
                                    key={index}
                                    className="flex items-start gap-4"
                                >

                                    <CheckCircle2
                                        className="text-green-700 mt-1"
                                        size={24}
                                    />

                                    <p className="text-lg text-gray-700">

                                        {item}

                                    </p>

                                </div>

                            ))}

                        </div>

                        {/* Statistics */}

                        <div className="grid grid-cols-2 gap-6 mt-12">

                            <div className="bg-white rounded-2xl shadow-md p-6">

                                <MapPinned
                                    className="text-green-700"
                                    size={36}
                                />

                                <h3 className="text-3xl font-bold mt-4">

                                    800+

                                </h3>

                                <p className="text-gray-600 mt-2">

                                    Connected Mandis

                                </p>

                            </div>

                            <div className="bg-white rounded-2xl shadow-md p-6">

                                <ShieldCheck
                                    className="text-green-700"
                                    size={36}
                                />

                                <h3 className="text-3xl font-bold mt-4">

                                    100%

                                </h3>

                                <p className="text-gray-600 mt-2">

                                    Verified Buyers

                                </p>

                            </div>

                        </div>

                        {/* Button */}

                        <button className="mt-12 bg-green-700 hover:bg-green-800 transition text-white px-8 py-4 rounded-xl flex items-center gap-2">

                            Join FarmBid Today

                            <ArrowRight size={20} />

                        </button>

                    </div>

                </div>

            </div>

        </section>
    );
}