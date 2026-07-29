import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

                {/* Logo */}
                <Link href="/" className="flex items-center">
                    <Image
                        src="/logo.png"
                        alt="FarmBid Logo"
                        width={400}
                        height={130}
                        priority
                        className="w-auto h-14"
                    />
                </Link>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-8 text-[16px] font-medium text-gray-700">

                    <Link
                        href="/"
                        className="hover:text-green-700 transition-colors duration-300"
                    >
                        Home
                    </Link>

                    <Link
                        href="/markets"
                        className="hover:text-green-700 transition-colors duration-300"
                    >
                        Markets
                    </Link>

                    <Link
                        href="/features"
                        className="hover:text-green-700 transition-colors duration-300"
                    >
                        Features
                    </Link>

                    <Link
                        href="/about"
                        className="hover:text-green-700 transition-colors duration-300"
                    >
                        About
                    </Link>

                </div>

                {/* CTA Button */}
                <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-2.5 rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:scale-105">
                    Get Started
                </button>

            </div>
        </nav>
    );
}