import React from "react";
import RollingPaperCard from "./RollingPaperCard";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";


export default function RollingPaper() {
    const products = [
        {
            id: 1,
            title: "Brown Rolling Paper 64 sheets + 64 tips & Crushing Tray",
            quantity: "64 pcs",
            price: "199",
            crossPrice: "200",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/f604b569-a4d0-4425-bbfa-6701da676158.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 2,
            title: "Slim & Long Smoking Filter with Holdie & Rolling Paper",
            quantity: "100 pcs",
            price: "149",
            crossPrice: "199",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/rc-upload-1779852872385-207.jpg",
            offer: true,
            offerPresent: "25",
        },
        {
            id: 3,
            title: "Cigarette Smoking Filter - Nicofree",
            quantity: "21 pcs",
            price: "239",
            crossPrice: "240",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/855f60fc-b533-4ea4-93ef-e25c65631f76.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 4,
            title: "Pre-Rolled Rolling Paper (Brown) with Crushing Tray",
            quantity: "20 pcs",
            price: "199",
            crossPrice: "200",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/25cf9c8e-dd48-4c82-8847-e9eb1924fea1.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 5,
            title: "Pre Rolled Cones Rolling Paper (White) with Crushing Tray",
            quantity: "20 pcs",
            price: "199",
            crossPrice: "200",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/91a770b7-7a09-4970-8a8c-ff32b75fa3e1.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 6,
            title: "Rolling Paper Booklet & Filter (33 Sheets - TRP Essentials)",
            quantity: "33 sheets",
            price: "99",
            crossPrice: "120",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/ed14d8ac-f2e0-4147-97c4-19c55a50c15b.jpg",
            offer: true,
            offerPresent: "17",
        },
        {
            id: 7,
            title: "Rolling Paper with Crusher",
            quantity: "33 pcs",
            price: "177",
            crossPrice: "250",
            img: "https://cdn.grofers.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85%2Cmetadata%3Dnone%2Cw%3D480%2Ch%3D480/da/cms-assets/cms/product/fdfba1cf-2734-485d-835a-5a21d19bcaed.jpg",
            offer: true,
            offerPresent: "29",
        },
    ];

    return (
        <section className="w-full bg-white py-6">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between">
                    <h1 className="text-2xl md:text-[26px] font-bold mb-4">
                        Rolling paper & tobacco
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