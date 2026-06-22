import React from "react";

export default function GroceryCard({ title, img }) {
    return (
        <div className="cursor-pointer text-center group">
            <div className="w-full h-28 sm:h-32 bg-[#e9f6f6] rounded-xl flex items-center justify-center overflow-hidden">
                <img
                    src={img}
                    alt={title}
                    className="w-28 h-24 sm:w-32 sm:h-28 object-contain transition duration-200 group-hover:scale-105"
                />
            </div>

            <h3 className="mt-2 text-[16px] sm:text-[18px] font-bold text-[#2b2b2b] leading-5">
                {title}
            </h3>
        </div>
    );
}