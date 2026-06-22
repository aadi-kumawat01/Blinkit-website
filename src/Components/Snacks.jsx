import React from "react";
import GroceryMenuCard from "./GroceryMenuCard";

export default function GroceryMenu() {
    const menuItems = [
        {
            id: 1,
            title: "Chips & Namkeen",
            img: "https://cdn.grofers.com/app/images/collections/asset_Chips_&_namkeen_1697025537433",
        },
        {
            id: 2,
            title: "Sweets & Chocolates",
            img: "https://cdn.grofers.com/app/images/collections/asset_Sweets_&_chocolates_1697025717829",
        },
        {
            id: 3,
            title: "Drinks & Juices",
            img: "https://cdn.grofers.com/app/images/collections/asset_V7_312x360_(2)_1774455548692",
        },
        {
            id: 4,
            title: "Tea, Coffee & Milk Drinks",
            img: "https://cdn.grofers.com/app/images/collections/asset_L0_v1_0_1746557294148",
        },
        {
            id: 5,
            title: "Instant Food",
            img: "https://cdn.grofers.com/app/images/collections/asset_Instant_Food_(2)_1766127254031",
        },
        {
            id: 6,
            title: "Sauces & Spreads",
            img: "https://cdn.grofers.com/app/images/collections/asset_sauces_&_spreads_1697025783179",
        },
        {
            id: 7,
            title: "Paan Corner",
            img: "https://cdn.grofers.com/app/images/collections/asset_312x360_(1)_1750440200815",
        },
        {
            id: 8,
            title: "Ice Creams & More",
            img: "https://cdn.grofers.com/app/images/collections/asset_V7_312x360_(1)_1763118369111",
        },
    ];

    return (
        <section className="w-full bg-white py-4">
            <div className="max-w-7xl mx-auto px-3">
                <h1 className="text-[22px] my-3 ps-1 font-bold">Snacks & Drinks</h1>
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