import React from "react";
import RollingPaperCard from "./RollingPaperCard";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";


export default function RollingPaper() {
    const products = [
        {
            id: 1,
            title: "Too Yumm Smoking Hot Bhoot Potato Chips - Spicy Chilli",
            quantity: "79 g",
            price: "44",
            crossPrice: "55",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1778238133959-40.jpg",
            offer: true,
            offerPresent: "20",
        },
        {
            id: 2,
            title: "RiteBite Max Protein Cheese & Jalapeno 10 g Protein Multigrain Chips",
            quantity: "64 g",
            price: "45",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/f577e5c6-5da5-48c5-8f8f-e4e437698842.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 3,
            title: "RiteBite Max Protein Peri Peri 10 g Protein Multigrain Chips",
            quantity: "64 g",
            price: "45",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1776687553173-28.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 4,
            title: "RiteBite Max Protein Cream & Onion 10 g Protein Multigrain Chips",
            quantity: "60 g",
            price: "45",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/73e07a6c-2ad2-46b6-9125-6e7319854e28.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 5,
            title: "RiteBite Max Protein Desi Masala 10 g Protein Multigrain Chips",
            quantity: "60 g",
            price: "45",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/40f26c50-b9a6-471f-8e01-23c128fe2ec0.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 6,
            title: "RiteBite Max Protein Chinese Manchurian 10 g Protein Multigrain Chips",
            quantity: "60 g",
            price: "45",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/e33553ad-5e70-4016-ae6f-6751aa6ee329.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 7,
            title: "RiteBite Max Protein Spanish Tomato 10 g Protein Multigrain Chips",
            quantity: "60 g",
            price: "45",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/f4aa2a54-5053-41e3-899c-162a1ed897b1.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 8,
            title: "4700BC Himalayan Salt Pretzels",
            quantity: "50 g",
            price: "45",
            crossPrice: "60",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/61b788a2301d4a499969f4773b23d6cf.jpeg",
            offer: true,
            offerPresent: "25",
        },
        {
            id: 9,
            title: "4700BC Cheese & Jalapeno Nachos",
            quantity: "60 g",
            price: "47",
            crossPrice: "60",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1773034390367-81.jpg",
            offer: true,
            offerPresent: "21",
        },
        {
            id: 10,
            title: "Crax Fryumms Classic Salted Puffs - Ready to Eat",
            quantity: "65 g",
            price: "32",
            crossPrice: "60",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1769762440999-60.jpg",
            offer: true,
            offerPresent: "46",
        },
        {
            id: 11,
            title: "Too Yumm Smoking Hot Bhoot Karare Snack - Spicy Chilli",
            quantity: "71.5 g",
            price: "20",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1778238133959-75.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 12,
            title: "Too Yumm Bhoot Wafer Potato Chips - Spicy Jholokia Chilli",
            quantity: "79 g",
            price: "49",
            crossPrice: "55",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1778066859904-152.jpg",
            offer: true,
            offerPresent: "10",
        },
        {
            id: 13,
            title: "Too Yumm Spicy Chilli Wafers Potato Chips (No Palm Oil)",
            quantity: "79 g",
            price: "44",
            crossPrice: "49",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1777963876863-365.jpg",
            offer: true,
            offerPresent: "10",
        },
        {
            id: 14,
            title: "Too Yumm Kashmiri Chilli Potato Chips",
            quantity: "79 g",
            price: "44",
            crossPrice: "49",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1778066859904-62.jpg",
            offer: true,
            offerPresent: "10",
        },
        {
            id: 15,
            title: "Too Yumm Indian Masala Potato Chips",
            quantity: "79 g",
            price: "41",
            crossPrice: "45",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/518b4389-6b97-4d4b-b8e3-2b406079fefb.jpg",
            offer: true,
            offerPresent: "8",
        },
        {
            id: 16,
            title: "Too Yumm Spicy Korean Banana Chips (No Palm Oil)",
            quantity: "75 g",
            price: "54",
            crossPrice: "70",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1777963876863-505.jpg",
            offer: true,
            offerPresent: "22",
        },
        {
            id: 17,
            title: "Lay's Sizzling Hot Potato Chips",
            quantity: "52.9 g",
            price: "20",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1776928455745-34.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 18,
            title: "Bingo Hot & Spicy Korean Style Potato Chips",
            quantity: "87.5 g",
            price: "33",
            crossPrice: "50",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1777353225068-233.jpg",
            offer: true,
            offerPresent: "34",
        },
    ];

    return (
        <section className="w-full bg-white py-6">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between">
                    <h1 className="text-2xl md:text-[26px] font-bold mb-4">
                        Snack it away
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