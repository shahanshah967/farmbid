import Image from "next/image";
import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaLinkedinIn,
} from "react-icons/fa";

import { Send } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#083B20] text-white">

            <div className="max-w-7xl mx-auto px-6 py-12">

                <div className="grid grid-cols-1 md:grid-cols-6 gap-10">

                    {/* Logo */}
                    <div className="md:col-span-2">

                        <Image
                            src="/logo.png"
                            alt="FarmBid"
                            width={180}
                            height={60}
                            className="mb-4"
                        />

                        <p className="text-gray-300 text-sm leading-7">
                            India's most intelligent crop selling platform.
                            Helping farmers get the best price, every time.
                        </p>

                        <div className="flex gap-4 mt-6">

                            <a
                                href="#"
                                className="bg-green-700 p-2 rounded-full hover:bg-green-600 transition"
                            >
                                <FaFacebookF size={18} />
                            </a>

                            <a
                                href="#"
                                className="bg-green-700 p-2 rounded-full hover:bg-green-600 transition"
                            >
                                <FaInstagram size={18} />
                            </a>

                            <a
                                href="#"
                                className="bg-green-700 p-2 rounded-full hover:bg-green-600 transition"
                            >
                                <FaYoutube size={18} />
                            </a>

                            <a
                                href="#"
                                className="bg-green-700 p-2 rounded-full hover:bg-green-600 transition"
                            >
                                <FaLinkedinIn size={18} />
                            </a>

                        </div>

                    </div>

                    {/* Platform */}

                    <div>

                        <h3 className="font-semibold text-lg mb-4">
                            Platform
                        </h3>

                        <ul className="space-y-3 text-gray-300 text-sm">

                            <li><a href="#">How It Works</a></li>

                            <li><a href="#">Markets</a></li>

                            <li><a href="#">Prices</a></li>

                            <li><a href="#">Profit Calculator</a></li>

                            <li><a href="#">Auctions</a></li>

                        </ul>

                    </div>

                    {/* Company */}

                    <div>

                        <h3 className="font-semibold text-lg mb-4">
                            Company
                        </h3>

                        <ul className="space-y-3 text-gray-300 text-sm">

                            <li>About Us</li>

                            <li>Careers</li>

                            <li>Blog</li>

                            <li>Newsroom</li>

                            <li>Contact Us</li>

                        </ul>

                    </div>

                    {/* Support */}

                    <div>

                        <h3 className="font-semibold text-lg mb-4">
                            Support
                        </h3>

                        <ul className="space-y-3 text-gray-300 text-sm">

                            <li>Help Center</li>

                            <li>FAQs</li>

                            <li>Terms & Conditions</li>

                            <li>Privacy Policy</li>

                        </ul>

                    </div>

                    {/* Newsletter */}

                    <div>

                        <h3 className="font-semibold text-lg mb-4">
                            Newsletter
                        </h3>

                        <p className="text-sm text-gray-300 mb-4">
                            Stay updated with market trends and tips.
                        </p>

                        <div className="flex">

                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-2 rounded-l-lg text-black outline-none"
                            />

                            <button className="bg-green-600 px-4 rounded-r-lg hover:bg-green-500">

                                <Send size={18} />

                            </button>

                        </div>

                        <div className="mt-8">

                            <h3 className="font-semibold mb-4">
                                Download Our App
                            </h3>

                            <div className="flex gap-3">

                                <Image
                                    src="/google-play.png"
                                    alt="Google Play"
                                    width={130}
                                    height={40}
                                    priority
                                />

                                {/* <Image
                                    src="/app-store.png"
                                    alt="App Store"
                                    width={130}
                                    height={15}
                                    priority
                                /> */}

                            </div>

                        </div>

                    </div>

                </div>

                {/* Bottom */}

                <div className="border-t border-green-900 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">

                    <p>
                        © 2026 FarmBid Technologies Pvt. Ltd. All Rights Reserved.
                    </p>

                    <p>
                        Made with ❤️ for Farmers
                    </p>

                </div>

            </div>

        </footer>
    );
}