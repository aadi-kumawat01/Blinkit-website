import React from "react";
import RollingPaperCard from "./RollingPaperCard";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";


export default function RollingPaper() {
    const products = [
        {
            id: 1,
            title: "Valencia Navel Orange (Imported)",
            quantity: "350 g",
            price: "78",
            crossPrice: "100",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/593852e0-1dfb-44ab-9bca-47a7bb4bf0f0.png",
            offer: true,
            offerPresent: "22",
        },
        {
            id: 2,
            title: "Brown Coconut Chunks",
            quantity: "100 g",
            price: "51",
            crossPrice: "60",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/8a1bbe43-75d0-4311-a71b-3236e24726f8.png",
            offer: true,
            offerPresent: "15",
        },
        {
            id: 3,
            title: "Organically Grown Lemon",
            quantity: "220 g",
            price: "48",
            crossPrice: "59",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/2caf53dc-1175-4335-b282-bb109e6bee89.png",
            offer: true,
            offerPresent: "18",
        },
        {
            id: 4,
            title: "Epli Apple (Seb)Whole Farm Grocery Makhana",
            quantity: "100 g",
            price: "139",
            crossPrice: "180",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1772078357878-431.png",
            offer: true,
            offerPresent: "22",
        },
        {
            id: 5,
            title: "Banana",
            quantity: "3 pcs",
            price: "39",
            crossPrice: "50",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/b89fe4bd-2018-4502-a80e-d8dc274955b8.png",
            offer: true,
            offerPresent: "22",
        },
        {
            id: 6,
            title: "Kiran - Watermelon (Tarbuj)",
            quantity: "2.25 kg",
            price: "94",
            crossPrice: "114",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1777002425520-1111.png",
            offer: true,
            offerPresent: "17",
        },
        {
            id: 7,
            title: "Cherry Tomatoes",
            quantity: "200 g",
            price: "74",
            crossPrice: "88",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/d5673d4f-5d68-4129-9181-e96152253570.png",
            offer: true,
            offerPresent: "15",
        },
        {
            id: 8,
            title: "Organically Grown Raw Mango",
            quantity: "200 g",
            price: "35",
            crossPrice: "43",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/5d00e9fc-05ee-46b9-934e-163464559886.png",
            offer: true,
            offerPresent: "18",
        },
        {
            id: 8,
            title: "Washington Red Delicious Apple",
            quantity: "340 g",
            price: "155",
            crossPrice: "190",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/01a6c3e7-d7f3-45e0-a316-bd6858401678.png",
            offer: true,
            offerPresent: "18",
        },
    ];

    return (
        <section className="w-full bg-white py-6">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between">
                    <h1 className="text-2xl md:text-[26px] font-bold mb-4">
                        Your daily fresh needs
                    </h1>
                    <div className="text-[#0c831f] text-[20px] font-bold cursor-pointer">see all</div>
                </div>

                <Swiper
                    slidesPerView="auto"
                    spaceBetween={20}
                    grabCursor={true}
                    className="w-full"
                >
                    {products.map((item) => {
                        return (
                            <SwiperSlide key={item.id} className="w-56!">
                                <RollingPaperCard
                                    title={item.title}
                                    quantity={item.quantity}
                                    price={item.price}
                                    crossPrice={item.crossPrice}
                                    img={item.img}
                                    offer={item.offer}
                                    offerPresent={item.offerPresent}
                                />
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>
        </section>
    );
}