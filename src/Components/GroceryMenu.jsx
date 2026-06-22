import React from "react";
import GroceryMenuCard from "./GroceryMenuCard";

export default function GroceryMenu() {
    const menuItems = [
        {
            id: 1,
            title: "Vegetables & Fruits",
            img: "https://cdn.grofers.com/app/images/collections/asset_V7_312x360_1776063046796",
        },
        {
            id: 2,
            title: "Atta, Rice & Dal",
            img: "https://cdn.grofers.com/app/images/collections/asset_atta,_rice_&_dal_1697023078302",
        },
        {
            id: 3,
            title: "Oil, Ghee & Masala",
            img: "https://cdn.grofers.com/app/images/collections/asset_Oil,_ghee_&_masala_1697023177309",
        },
        {
            id: 4,
            title: "Dairy, Bread & Eggs",
            img: "https://cdn.grofers.com/app/images/collections/asset_Dairy,_bread_&_eggs_1697439479199",
        },
        {
            id: 5,
            title: "Bakery & Biscuits",
            img: "https://cdn.grofers.com/app/images/collections/asset_Biscuits_&_bakery_1697023878012",
        },
        {
            id: 6,
            title: "Dry Fruits & Cereals",
            img: "https://cdn.grofers.com/app/images/collections/asset_Dry_Fruits_&_Cereals_(1)_1727547591238",
        },
        {
            id: 7,
            title: "Chicken, Meat & Fish",
            img: "https://cdn.grofers.com/app/images/collections/asset_chicken,_meat_&_fish_1697025365538",
        },
        {
            id: 8,
            title: "Kitchenware & Appliances",
            img: "https://cdn.grofers.com/app/images/collections/asset_Kitchen_Utensils_&_1697802997422",
        },
    ];

    return (
        <section className="w-full bg-white py-4">
            <div className="max-w-7xl mx-auto px-3">
                <h1 className="text-[22px] my-3 ps-1 font-bold">Grocery & Kitchen</h1>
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