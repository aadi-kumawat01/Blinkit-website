import React from "react";

export default function ItemsMenuCard({ img }) {
    return (
        <div className="flex flex-col items-center text-center cursor-pointer">
            <img
                src={img}
                className="w-17.5 sm:w-21.25 md:w-23.75 lg:w-26.25 h-auto object-contain"
            />
        </div>
    );
}