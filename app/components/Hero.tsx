import Image from "next/image";

export default function Hero() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">

            <div>

                <h1 className="text-6xl font-bold leading-tight">
                    Sell Your Crops at the
                    <span className="text-green-700"> Best Price.</span>
                </h1>

                <p className="mt-8 text-lg text-gray-600">
                    Compare mandi prices, connect with verified buyers,
                    calculate profit and earn more with FarmBid.
                </p>

                <div className="mt-10 flex gap-4">

                    <button className="bg-green-700 text-white px-8 py-4 rounded-xl">
                        Get Started
                    </button>

                    <button className="border px-8 py-4 rounded-xl">
                        Live Prices
                    </button>

                </div>

                <div className="mt-12 flex gap-10">

                    <div>
                        <h2 className="text-3xl font-bold text-green-700">
                            50K+
                        </h2>
                        <p>Farmers</p>
                    </div>

                    <div>
                        <h2 className="text-3xl font-bold text-green-700">
                            800+
                        </h2>
                        <p>Mandis</p>
                    </div>

                    <div>
                        <h2 className="text-3xl font-bold text-green-700">
                            ₹500Cr+
                        </h2>
                        <p>Trade</p>
                    </div>

                </div>

            </div>

            <div>

                <Image
                    src="/farmer.png"
                    alt="Farmer"
                    width={600}
                    height={600}
                    className="rounded-3xl shadow-xl"
                />

            </div>

        </section>
    );
}