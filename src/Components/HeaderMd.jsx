import React from "react";
import { IoMdArrowDropdown, IoIosSearch } from "react-icons/io";
import { HiOutlineUserCircle } from "react-icons/hi2";

export default function HeaderMd() {
    return (
        <header className="w-full bg-white border-b border-gray-100 px-4 py-3 lg:hidden">
            <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                    <h1 className="font-bold text-[15px] sm:text-[16px] md:text-[18px]">
                        Delivery in 8 minutes
                    </h1>

                    <p className="flex items-center text-[11px] sm:text-[12px] md:text-[14px] text-gray-700">
                        <span className="truncate max-w-65 sm:max-w-112.5 md:max-w-162.5">
                            52, Vidhyadhar Nagar, Sector 10, Malviya Nagar, Jaipur, Rajasthan
                            302017, India
                        </span>

                        <IoMdArrowDropdown className="ml-1 text-2xl shrink-0" />
                    </p>
                </div>

                <button className="shrink-0">
                    <HiOutlineUserCircle className="text-4xl text-gray-800" />
                </button>
            </div>

            {/* Search Box */}
            <div className="mt-4 border border-gray-200 bg-gray-100 rounded-xl flex items-center w-full">
                <IoIosSearch className="text-2xl ml-3 text-gray-600 shrink-0" />

                <input
                    type="text"
                    placeholder='Search "items"'
                    className="px-3 h-12 w-full bg-transparent outline-none border-none focus:outline-none focus:ring-0 text-[14px] md:text-[16px]"
                />
            </div>
        </header>
    );
}