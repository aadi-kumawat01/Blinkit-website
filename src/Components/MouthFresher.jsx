import React from "react";
import RollingPaperCard from "./RollingPaperCard";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";


export default function RollingPaper() {
    const products = [
        {
            id: 1,
            title: "Surili Calcutta Meetha Paan Mouth Freshener with Rose Mukhvas",
            quantity: "200 g",
            price: "234",
            crossPrice: "360",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/923e0a06-11d3-44f1-b8e7-508a92eb5f2b.jpg",
            offer: true,
            offerPresent: "35",
        },
        {
            id: 2,
            title: "Mr. Merchant Paan Mouth Freshener Shots",
            quantity: "250 g",
            price: "269",
            crossPrice: "280",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/babd7ec1-5507-46ce-9527-5bacc93986f6.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 3,
            title: "Surili Tiny Miny Mint Saunf Mouth Freshener",
            quantity: "300 g",
            price: "216",
            crossPrice: "360",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/550d44a3-aef2-4452-b948-59c936d4277b.jpg",
            offer: true,
            offerPresent: "40",
        },
        {
            id: 4,
            title: "SURILI Imli Ladoo Churan Mukhvas Candy",
            quantity: "250 g",
            price: "207",
            crossPrice: "270",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/678b3691-ded1-4ac1-b103-371d2ad63c74.jpg",
            offer: true,
            offerPresent: "23",
        },
        {
            id: 5,
            title: "Mr. Merchant Banarasi Paan Mouth Freshener",
            quantity: "300 g",
            price: "265",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/57e071da-1501-4e6d-aaa7-7890ddf2c86c.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 6,
            title: "Surili Mukhvas Elaichi Saunf Mouth Freshener",
            quantity: "180 g",
            price: "207",
            crossPrice: "250",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/a5d7195a-79eb-472d-9339-d80f9c764005.jpg",
            offer: true,
            offerPresent: "17",
        },
        {
            id: 7,
            title: "Tummy Pops Saunf Mouth Freshener",
            quantity: "320 g",
            price: "299",
            crossPrice: "699",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/c5540bc4-9a5c-4c8e-85c2-e4a1c4c60358.jpg",
            offer: true,
            offerPresent: "57",
        },
    ];

    return (
        <section className="w-full bg-white py-6">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between">
                    <h1 className="text-2xl md:text-[26px] font-bold mb-4">
                        Mouth fresheners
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