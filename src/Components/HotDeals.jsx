import React from "react";
import RollingPaperCard from "./RollingPaperCard";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";


export default function RollingPaper() {
    const products = [
        {
            id: 1,
            title: "Whole Farm Grocery Sugar (Packet)",
            quantity: "1 kg",
            price: "54",
            crossPrice: "75",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/cf6ec834-9b41-4022-9f56-434154bb97f2.png",
            offer: true,
            offerPresent: "28",
        },
        {
            id: 2,
            title: "Whole Farm Grocery Cashew (200 g)",
            quantity: "200 g",
            price: "221",
            crossPrice: "299",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/7fa9edba-b515-477b-870f-a59d36950455.png",
            offer: true,
            offerPresent: "26",
        },
        {
            id: 3,
            title: "Aashirvaad Iodized Natural Salt 1 kg",
            quantity: "1 kg",
            price: "22",
            crossPrice: "30",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/1ee62772-19e6-40bd-907f-1906e2efede5.png",
            offer: true,
            offerPresent: "17",
        },
        {
            id: 4,
            title: "Whole Farm Grocery Makhana",
            quantity: "100 g",
            price: "144",
            crossPrice: "210",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/19217ea1-db1d-48a3-bb0d-733615c083d2.png",
            offer: true,
            offerPresent: "31",
        },
        {
            id: 5,
            title: "Whole Farm Grocery Raisins",
            quantity: "200 g",
            price: "114",
            crossPrice: "200",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/4c4ef68b-dc7f-4684-8f05-fd30870606ed.png",
            offer: true,
            offerPresent: "43",
        },
        {
            id: 6,
            title: "Catch Coriander Powder/Dhania",
            quantity: "200 g",
            price: "61",
            crossPrice: "86",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1771991783673-981.png",
            offer: true,
            offerPresent: "29",
        },
        {
            id: 7,
            title: "Whole Farm Premium Ajwain Seeds",
            quantity: "100 g",
            price: "41",
            crossPrice: "90",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/b92e5d6e-1c10-4a3a-a671-3acd5bd0d337.png",
            offer: true,
            offerPresent: "54",
        },
        {
            id: 8,
            title: "Nature Good White Eggs",
            quantity: "6 pec",
            price: "58",
            crossPrice: "90",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/d769413d-8708-46b7-a203-41b1290558e6.png",
            offer: true,
            offerPresent: "35",
        },
        {
            id: 8,
            title: "Sunfeast Bourbon Dark Fantasy Biscuit",
            quantity: "108 g",
            price: "15",
            crossPrice: "30",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/8c219664-ee30-4c75-ad3c-5e638eec1f28.png",
            offer: true,
            offerPresent: "50",
        },
    ];

    return (
        <section className="w-full bg-white py-6">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between">
                    <h1 className="text-2xl md:text-[26px] font-bold mb-4">
                        Hot deals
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