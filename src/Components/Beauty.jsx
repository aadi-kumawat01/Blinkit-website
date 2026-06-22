import React from "react";
import GroceryMenuCard from "./GroceryMenuCard";

export default function GroceryMenu() {
    const menuItems = [
        {
            id: 1,
            title: "Bath & Body",
            img: "https://cdn.grofers.com/app/images/collections/asset_Bath_&_Body_1697028879274",
        },
        {
            id: 2,
            title: "Hair",
            img: "https://cdn.grofers.com/app/images/collections/asset_Hair_1697025936187",
        },
        {
            id: 3,
            title: "Skin & Face",
            img: "https://cdn.grofers.com/app/images/collections/asset_Skin_&_face_(1)_1710665369044",
        },
        {
            id: 4,
            title: "Beauty & Cosmetics",
            img: "https://cdn.grofers.com/app/images/collections/asset_Beauty_&_Cosmetics_1714732446632",
        },
        {
            id: 5,
            title: "Feminine Hygiene",
            img: "https://cdn.grofers.com/app/images/collections/asset_Feminine_hygiene_1697028415717",
        },
        {
            id: 6,
            title: "Baby Care",
            img: "https://cdn.grofers.com/app/images/collections/asset_V7_312x360_1778246752991",
        },
        {
            id: 7,
            title: "Health & Pharma",
            img: "https://cdn.grofers.com/app/images/collections/asset_Health_&_pharma_1697028551531",
        },
        {
            id: 8,
            title: "Sexual Wellness",
            img: "https://cdn.grofers.com/app/images/collections/asset_Sexual_wellness_1697028588156",
        },
    ];

    return (
        <section className="w-full bg-white py-4">
            <div className="max-w-7xl mx-auto px-3">
                <h1 className="text-[22px] my-3 ps-1 font-bold">Beauty & Personal Care</h1>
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