import React from "react";

const cleaningCategories = [
    {
        id: 1,
        title: "Surface Cleaners",
        img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/layout-engine/2024-07/1718624426915-Surface-Cleaners-Fresheners.png",
    },
    {
        id: 2,
        title: "Cleaning Tools",
        img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/layout-engine/2024-07/1718624437262-Cleaning-Tools-Accessories.png",
    },
    {
        id: 3,
        title: "Trash Disposal",
        img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/layout-engine/2024-07/1718624445022-Trash-Disposal.png",
    },
    {
        id: 4,
        title: "Cleaning Gadgets",
        img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/layout-engine/2024-07/1718624452674-Smart-Cleaning-Gadgets.png",
    },
];

export default function CleanHomeSection() {
    return (
        <section className="w-full bg-[#dff4ff] overflow-hidden">
            <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=1800/layout-engine/2024-07/1718624389849-Household-cleaning-essentials-KVI-slice-top.png" alt="" />


            <div className="grid grid-cols-4 gap-3.5 px-0 pb-1">
                {cleaningCategories.map((item) => (
                    <div key={item.id} className="text-center overflow-hidden">
                        <div className=" object-contain rounded-[14px] flex  overflow-hidden">
                            <img
                                src={item.img}
                                alt={item.title}
                                className=" object-contain"
                            />
                        </div>

                        <h3 className="mt-2 text-[15px] leading-none font-bold text-[#222]">
                            {item.title}
                        </h3>
                    </div>
                ))}
            </div>
        </section>
    );
}