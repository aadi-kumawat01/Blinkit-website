import React from "react";

export default function RollingPaperCard({ title, quantity, price, crossPrice, img, offer, offerPresent,}) {
    return (
        <div className="relative w-56 h-90 shrink-0 cursor-pointer rounded-xl border border-gray-200 bg-white p-4 shadow-sm flex flex-col overflow-hidden">

            {offer && (
                <div className="absolute top-0 left-4 w-9 h-10 bg-[#3f7ee8] text-white text-[11px] font-extrabold text-center leading-3 pt-1.5 [clip-path:polygon(0_0,100%_0,100%_85%,85%_100%,70%_85%,55%_100%,40%_85%,25%_100%,10%_85%,0_100%)] z-10">
                    {offerPresent}% <br />
                    OFF
                </div>
            )}

            <div className="h-40 flex items-center justify-center mb-2">
                <img
                    src={img}
                    alt={title}
                    className="w-36 h-36 object-contain"
                />
            </div>

            <div className="w-fit bg-[#f4f6f8] text-black text-[11px]  px-2 py-1 rounded mb-2">
                ⏱ 8 MINS
            </div>

            <h3 className="text-base  text-black leading-5 min-h-10 mb-3 line-clamp-2">
                {title}
            </h3>

            <p className="text-sm text-gray-500 mb-4">
                {quantity}
            </p>

            <div className=" flex items-end justify-between">
                <div className="flex flex-col leading-tight">
                    <span className="text-sm font-bold text-black">
                        ₹{price}
                    </span>

                    {offer && crossPrice && (
                        <span className="text-sm text-gray-400 line-through">
                            ₹{crossPrice}
                        </span>
                    )}
                </div>

                <button className="w-20 h-10 rounded-md border border-[#1f8b24] bg-[#f7fff7] text-[#168116] text-base font-extrabold cursor-pointer hover:bg-[#168116] hover:text-white transition">
                    ADD
                </button>
            </div>
        </div>
    );
}