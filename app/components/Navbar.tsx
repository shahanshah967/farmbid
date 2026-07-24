export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                <div>
                    <h1 className="text-2xl font-bold text-green-700">
                        FarmBid
                    </h1>
                    <p className="text-xs text-gray-500">
                        Sell Smart. Earn More.
                    </p>
                </div>

                <div className="hidden md:flex gap-8">
                    <a href="#">Home</a>
                    <a href="#">Markets</a>
                    <a href="#">Features</a>
                    <a href="#">About</a>
                </div>

                <button className="bg-green-700 text-white px-5 py-2 rounded-xl hover:bg-green-800 transition">
                    Get Started
                </button>

            </div>
        </nav>
    );
}