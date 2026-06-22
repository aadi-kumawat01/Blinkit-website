import React from "react";
import RollingPaperCard from "./RollingPaperCard";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";


export default function RollingPaper() {
    const products = [
        {
            id: 1,
            title: "Supply6 Salts Lime Electrolyte Mix",
            quantity: "18 sachets",
            price: "479",
            crossPrice: "535",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/945a0670-3d41-4681-b57a-c9e4794ca1ce.jpg",
            offer: true,
            offerPresent: "10",
        },
        {
            id: 2,
            title: "Supply6 Salts Electrolyte Mix (Lime & Blue Raspberry)",
            quantity: "18 pcs",
            price: "479",
            crossPrice: "535",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/6ca62865-e00c-4829-9124-3c70f7b36718.jpg",
            offer: true,
            offerPresent: "10",
        },
        {
            id: 3,
            title: "Bombucha Hibiscus Lime Kombucha",
            quantity: "300 ml",
            price: "149",
            crossPrice: "180",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/rc-upload-1775620165859-36.jpg",
            offer: true,
            offerPresent: "17",
        },
        {
            id: 4,
            title: "Bombucha Blueberry Lavender Kombucha",
            quantity: "300 ml",
            price: "149",
            crossPrice: "180",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/2280c23e-120d-49b6-9d4e-a5ff23c26077.png",
            offer: true,
            offerPresent: "17",
        },
        {
            id: 5,
            title: "Krishna's Herbal & Ayurveda She Care Herbal Juice",
            quantity: "1000 ml",
            price: "543",
            crossPrice: "580",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/rc-upload-1775620165859-26.jpg",
            offer: true,
            offerPresent: "6",
        },
        {
            id: 6,
            title: "Bombucha Original Kombucha",
            quantity: "300 ml",
            price: "149",
            crossPrice: "180",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/rc-upload-1775620165859-34.jpg",
            offer: true,
            offerPresent: "17",
        },
        {
            id: 7,
            title: "Guppy Moms Gluten Free Protein Powder",
            quantity: "200 g",
            price: "349",
            crossPrice: "460",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/rc-upload-1775620165859-28.jpg",
            offer: true,
            offerPresent: "24",
        },
    ];

    return (
        <section className="w-full bg-white py-6">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between">
                    <h1 className="text-2xl md:text-[26px] font-bold mb-4">
                        Cold Drinks & Juices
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