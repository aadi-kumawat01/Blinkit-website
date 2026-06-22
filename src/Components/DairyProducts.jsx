import React from "react";
import RollingPaperCard from "./RollingPaperCard";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";


export default function RollingPaper() {
    const products = [
        {
            id: 1,
            title: "FruBon Blueberry Flavoured Greek Yogurt",
            quantity: "85 g",
            price: "54",
            crossPrice: "60",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/eb9a0b20-f0ba-469f-9be3-0b0a73499ef3.jpg",
            offer: true,
            offerPresent: "10",
        },
        {
            id: 2,
            title: "Saras Gold Full Cream Milk",
            quantity: "500 ml",
            price: "35",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/e66e3c1e-c4fb-4ef9-acc8-b5e2401e977a.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 3,
            title: "Epigamia Blueberry Flavoured Yogurt",
            quantity: "85 g",
            price: "60",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/22f86649-aecd-4320-924d-b607fa74d411.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 4,
            title: "Amul Gold Full Cream Milk",
            quantity: "500 ml",
            price: "36",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/6742679a-3efe-4368-845c-eec1222cc618.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 5,
            title: "Amul Taaza Toned Milk",
            quantity: "500 ml",
            price: "30",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/52173fba-2d70-40f9-adae-eb4e22696b4f.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 6,
            title: "Amul Cow Milk",
            quantity: "500 ml",
            price: "31",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1770981407245-4.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 7,
            title: "Mother Dairy Full Cream Milk",
            quantity: "500 ml",
            price: "36",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/2b4c0fa0-ed6b-4dd9-af1a-a81fa6df8bb1.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 8,
            title: "Country Delight Cow Milk",
            quantity: "450 ml",
            price: "46",
            crossPrice: "48",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/b91b3590-34ae-4f9b-a53a-6951452fb937.jpg",
            offer: true,
            offerPresent: "4",
        },
        {
            id: 9,
            title: "Harvest Gold White Bread",
            quantity: "350 g",
            price: "33",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/72778694-98ad-4921-990b-499604bd369f.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 10,
            title: "Amul Masti Pouch Curd",
            quantity: "390 g",
            price: "35",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/2107cdc3-8d54-41fb-a7ee-89d8573b9f06.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 11,
            title: "Amul Salted Butter",
            quantity: "100 g",
            price: "63",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1781155438653-138.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 12,
            title: "Mother Dairy Paneer",
            quantity: "200 g",
            price: "95",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/rc-upload-1774944833006-466.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 13,
            title: "Mother Dairy Probiotic Tadka Salted Buttermilk",
            quantity: "270 ml",
            price: "10",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/eca5d609-9622-4537-9f44-c857abd0b748.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 14,
            title: "Amul Sweet Lassi Tetra Pack",
            quantity: "250 ml",
            price: "25",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/e6262fea-ae40-4734-a5bc-9207babf2130.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 15,
            title: "Yakult Probiotic Drink",
            quantity: "5 x 65 ml",
            price: "90",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/57862459-07c7-4639-a94a-d913da5b00c7.jpg",
            offer: false,
            offerPresent: "",
        },
        {
            id: 16,
            title: "Milky Mist Blueberry Flavoured Yogurt",
            quantity: "100 g",
            price: "31",
            crossPrice: "40",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/4d2805e7-11a0-4602-bba5-add70ab7dc82.jpg",
            offer: true,
            offerPresent: "22",
        },
        {
            id: 17,
            title: "Epigamia Natural Greek Yogurt",
            quantity: "85 g",
            price: "60",
            crossPrice: "",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/a8ed7830-baa1-4376-857c-733e07e73e54.jpg",
            offer: false,
            offerPresent: "",
        },
    ];


    return (
        <section className="w-full bg-white py-6">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between">
                    <h1 className="text-2xl md:text-[26px] font-bold mb-4">
                        Dairy products for you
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