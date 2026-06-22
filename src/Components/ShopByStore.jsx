import React from "react";
import ShopStoreCard from "./ShopStoreCard";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function ShopByStore() {
    const stores = [
        {
            id: 1,
            title: "Pet Store",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2024-05/pet-store-new-icon-1.png",
        },
        {
            id: 2,
            title: "Kids Store",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2023-07/kid-store_0.png",
        },
        {
            id: 3,
            title: "Pharma Store",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2024-06/Pharma-Store_store-icon-1.png",
        },
        {
            id: 4,
            title: "Sports Store",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/layout-engine/2024-05/Sports-Store-1.png",
        },
        {
            id: 5,
            title: "Party Store",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/layout-engine/2024-08/Party-Store-v15.png",
        },
        {
            id: 6,
            title: "Print Store",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/layout-engine/2023-07/print-store_new_0.png",
        },
        {
            id: 7,
            title: "Beauty Store",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/layout-engine/2023-07/beauty-store.png",
        },
        {
            id: 8,
            title: "Local Store",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/layout-engine/2023-07/jaipur-Entry-point_0.jpg",
        },
        {
            id: 9,
            title: "Stationery Store",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/layout-engine/2023-07/electrics-store.png",
        },
        {
            id: 9,
            title: "Stationery Store",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2023-07/stationery-store.png",
        },

    ];

    return (
        <section className="w-full bg-white py-5">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-[22px] font-bold text-[#2b2b2b] mb-8">
                    Shop by store
                </h2>


                <Swiper
                    slidesPerView="auto"
                    spaceBetween={20}
                    grabCursor={true}
                    className="w-full"
                >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {stores.map((item) => {
                            return (
                                <SwiperSlide key={item.id} className="w-56!">
                                    <ShopStoreCard
                                        key={item.id}
                                        title={item.title}
                                        img={item.img}
                                        bg={item.bg}
                                    />
                                </SwiperSlide>
                            );
                        })}
                    </div>
                </Swiper>
            </div>

        </section >
    );
}