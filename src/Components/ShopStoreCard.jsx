import React from "react";

export default function ShopStoreCard({ title, img, }) {
    return (
        <div className="cursor-pointer group text-center">
            <div
                className={`h-22.5 sm:h-25  flex items-center rounded-2xl justify-center overflow-hidden`}
            >
                <img
                    src={img}
                    alt={title}
                    className=" w-auto  transition duration-200 rounded-2xl group-hover:scale-110"
                />
            </div>

            <h3 className="mt-3 text-[17px] sm:text-[18px] font-bold text-[#2b2b2b] leading-5">
                {title}
            </h3>
        </div>
    );
}