import React from "react";
import {
    FaFacebookF, FaInstagram, FaLinkedinIn, FaApple, FaGooglePlay,
} from "react-icons/fa";
import { FaXTwitter, FaThreads } from "react-icons/fa6";

export default function Footer() {
    return (
        <footer className="w-full bg-white pt-12 pb-6">
            <div className="max-w-7xl mx-auto px-4">

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 [&_li]:text-gray-500 [&_li]:text-[15px] [&_li]:cursor-pointer [&_li]:transition-all [&_li]:duration-200 [&_li:hover]:text-[#0c831f] [&_li:hover]:translate-x-1">
                    <div>
                        <h2 className="text-xl font-bold text-black mb-6">
                            Useful Links
                        </h2>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                            <ul className="space-y-4">
                                <li>Blog</li>
                                <li>Privacy</li>
                                <li>Terms</li>
                                <li>FAQs</li>
                                <li>Security</li>
                                <li>Contact</li>
                            </ul>

                            <ul className="space-y-4">
                                <li>Partner</li>
                                <li>Franchise</li>
                                <li>Seller</li>
                                <li>Warehouse</li>
                                <li>Deliver</li>
                                <li>Resources</li>
                            </ul>

                            <ul className="space-y-4">
                                <li>Recipes</li>
                                <li>Bistro</li>
                                <li>District</li>
                                <li>Blinkit Ambulance</li>
                            </ul>
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center gap-5 mb-6">
                            <h2 className="text-xl font-bold text-black">Categories</h2>

                            <button className="text-[#0c831f] text-[16px] font-medium cursor-pointer hover:underline">
                                see all
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                            <ul className="space-y-4">
                                <li>Bath & Body</li>
                                <li>Beauty & Cosmetics</li>
                                <li>Health & Pharma</li>
                                <li>Atta, Rice & Dal</li>
                                <li>Bakery & Biscuits</li>
                                <li>Kitchenware & Appliances</li>
                                <li>Drinks & Juices</li>
                                <li>Sauces & Spreads</li>
                                <li>Home & Lifestyle</li>
                                <li>Stationery & Games</li>
                                <li>Rakhi Gifts</li>
                            </ul>

                            <ul className="space-y-4">
                                <li>Hair</li>
                                <li>Feminine Hygiene</li>
                                <li>Sexual Wellness</li>
                                <li>Oil, Ghee & Masala</li>
                                <li>Dry Fruits & Cereals</li>
                                <li>Chips & Namkeen</li>
                                <li>Tea, Coffee & Milk Drinks</li>
                                <li>Paan Corner</li>
                                <li>Cleaners & Repellents</li>
                                <li>Print Store</li>
                            </ul>

                            <ul className="space-y-4">
                                <li>Skin & Face</li>
                                <li>Baby Care</li>
                                <li>Vegetables & Fruits</li>
                                <li>Dairy, Bread & Eggs</li>
                                <li>Chicken, Meat & Fish</li>
                                <li>Sweets & Chocolates</li>
                                <li>Instant Food</li>
                                <li>Ice Creams & More</li>
                                <li>Electronics</li>
                                <li>E-Gift Cards</li>
                            </ul>
                        </div>
                    </div>
                </div>


                <div className="mt-14 bg-gray-50 px-5 py-5 flex flex-col lg:flex-row items-center justify-between gap-6">
                    <p className="text-gray-500 text-sm text-center lg:text-left">
                        © Blink Commerce Private Limited, 2016-2026
                    </p>


                    <div className="flex flex-col sm:flex-row items-center gap-4 [&_button]:bg-[#111827] [&_button]:text-white [&_button]:px-3 [&_button]:py-2 [&_button]:rounded-md [&_button]:flex [&_button]:items-center [&_button]:gap-2 [&_button]:cursor-pointer [&_button]:transition [&_button]:duration-200 [&_button:hover]:scale-105">
                        <p className="text-gray-600 font-bold">Download App</p>

                        <button>
                            <FaApple className="text-xl" />
                            <div className="leading-none text-left">
                                <p className="text-[9px]">Download on the</p>
                                <p className="text-sm font-bold">App Store</p>
                            </div>
                        </button>

                        <button>
                            <FaGooglePlay className="text-lg text-green-400" />
                            <div className="leading-none text-left">
                                <p className="text-[9px]">GET IT ON</p>
                                <p className="text-sm font-bold">Google Play</p>
                            </div>
                        </button>
                    </div>


                    <div className="flex items-center gap-4 [&_button]:w-11 [&_button]:h-11 [&_button]:rounded-full [&_button]:bg-black [&_button]:text-white [&_button]:flex [&_button]:items-center [&_button]:justify-center [&_button]:text-xl [&_button]:cursor-pointer [&_button]:transition [&_button]:duration-200 [&_button:hover]:bg-[#0c831f] [&_button:hover]:scale-110">
                        <button>
                            <FaFacebookF />
                        </button>

                        <button>
                            <FaXTwitter />
                        </button>

                        <button>
                            <FaInstagram />
                        </button>

                        <button>
                            <FaLinkedinIn />
                        </button>

                        <button>
                            <FaThreads />
                        </button>
                    </div>
                </div>

                <p className="mt-6 text-gray-500 text-[14px] leading-6">
                    “Blinkit” is owned & managed by “Blink Commerce Private Limited” and is
                    not related, linked or interconnected in whatsoever manner or nature,
                    to “GROFFR.COM” which is a real estate services business operated by
                    “Redstone Consultancy Services Private Limited”.
                </p>
            </div>
        </footer>
    );
}