import Image from "next/image";
import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaLinkedinIn,
} from "react-icons/fa";

import {
    MapPin,
    Phone,
    Mail,
    Globe,
} from "lucide-react";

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
                            Helping farmers get the best price through live
                            bidding, transparent pricing, and verified retailers.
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

                            <li><a href="#">Live Prices</a></li>

                            <li><a href="#">Profit Calculator</a></li>

                            <li><a href="#">Live Auctions</a></li>

                        </ul>

                    </div>

                    {/* Company */}

                    <div>

                        <h3 className="font-semibold text-lg mb-4">
                            Company
                        </h3>

                        <ul className="space-y-3 text-gray-300 text-sm">

                            <li><a href="#">About Us</a></li>

                            <li><a href="#">Features</a></li>

                            <li><a href="#">Careers</a></li>

                            <li><a href="#">Blog</a></li>

                            <li><a href="#">Contact Us</a></li>

                        </ul>

                    </div>

                    {/* Support */}

                    <div>

                        <h3 className="font-semibold text-lg mb-4">
                            Support
                        </h3>

                        <ul className="space-y-3 text-gray-300 text-sm">

                            <li><a href="#">Help Center</a></li>

                            <li><a href="#">FAQs</a></li>

                            <li><a href="#">Privacy Policy</a></li>

                            <li><a href="#">Terms & Conditions</a></li>

                        </ul>

                    </div>

                    {/* Contact */}

                    {/* Contact & App */}

                    <div>

                        <h3 className="font-semibold text-lg mb-5">
                            Contact Us
                        </h3>

                        <div className="space-y-4 text-sm text-gray-300">

                            <div className="flex items-start gap-3">

                                <MapPin
                                    size={18}
                                    className="text-green-400 mt-1 shrink-0"
                                />

                                <div>

                                    <p className="font-semibold text-white">
                                        FarmBid Technologies Pvt. Ltd.
                                    </p>

                                    <p className="leading-6">
                                        #12, Green Fields,
                                        <br />
                                        Agro Innovation Park,
                                        <br />
                                        Hyderabad, Telangana – 500081,
                                        India
                                    </p>

                                </div>

                            </div>

                            <div className="flex items-center gap-3">

                                <Phone
                                    size={18}
                                    className="text-green-400"
                                />

                                <a
                                    href="tel:+919876543210"
                                    className="hover:text-white"
                                >
                                    +91 98765 43210
                                </a>

                            </div>

                            <div className="flex items-center gap-3">

                                <Mail
                                    size={18}
                                    className="text-green-400"
                                />

                                <a
                                    href="mailto:contact@farmbid.com"
                                    className="hover:text-white"
                                >
                                    contact@farmbid.com
                                </a>

                            </div>

                            <div className="flex items-center gap-3">

                                <Mail
                                    size={18}
                                    className="text-green-400"
                                />

                                <a
                                    href="mailto:support@farmbid.com"
                                    className="hover:text-white"
                                >
                                    support@farmbid.com
                                </a>

                            </div>

                            <div className="flex items-center gap-3">

                                <Globe
                                    size={18}
                                    className="text-green-400"
                                />

                                <a
                                    href="https://www.farmbid.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-white"
                                >
                                    www.farmbid.com
                                </a>

                            </div>

                        </div>

                        {/* Download App */}

                        <div className="mt-8">

                            <h3 className="font-semibold mb-4">
                                Download Our App
                            </h3>

                            <div className="flex flex-col gap-3">

                                <Image
                                    src="/google-play.png"
                                    alt="Google Play"
                                    width={150}
                                    height={45}
                                    priority
                                />

                                {/*
            <Image
                src="/app-store.png"
                alt="App Store"
                width={150}
                height={45}
                priority
            />
            */}

                            </div>

                        </div>

                    </div>

                </div>

                {/* Bottom */}

                <div className="border-t border-green-900 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">

                    <p>
                        © 2026 FarmBid Technologies Pvt. Ltd. All Rights Reserved.
                    </p>

                    <p className="mt-4 md:mt-0">
                        🌾 Empowering Farmers Through Smart Technology
                    </p>

                </div>

            </div>

        </footer>
    );
}