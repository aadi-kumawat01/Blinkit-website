import React from "react";
import GroceryMenuCard from "./GroceryMenuCard";

export default function GroceryMenu() {
    const menuItems = [
        {
            id: 1,
            title: "Home & Lifestyle",
            img: "https://cdn.grofers.com/app/images/collections/asset_312x360_(2)_1752670450422",
        },
        {
            id: 2,
            title: "Cleaners & Repellents",
            img: "https://cdn.grofers.com/app/images/collections/asset_Cleaning_&_repellants-3_1711101791295",
        },
        {
            id: 3,
            title: "Electronics",
            img: "https://cdn.grofers.com/app/images/collections/asset_Electronics_1697028762316",
        },
        {
            id: 4,
            title: "Stationery & Games",
            img: "https://cdn.grofers.com/app/images/collections/asset_Stationery_&_Games_1698999971211",
        },
    ];

    return (
        <section className="w-full bg-white py-4">
            <div className="max-w-7xl mx-auto px-3">
                <h1 className="text-[22px] my-3 ps-1 font-bold">Household Essentials</h1>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-3 gap-y-3">
                    {menuItems.map((item) => {
                        return (
                            <GroceryMenuCard
                                key={item.id}
                                title={item.title}
                                img={item.img}
                            />
                        );
                    })}
                </div>
            </div>
        </section>
    );
}