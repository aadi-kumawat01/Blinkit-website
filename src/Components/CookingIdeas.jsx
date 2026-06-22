import React from "react";
import ShopStoreCard from "./ShopStoreCard";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function ShopByStore() {
    const stores = [
        {
            id: 1,
            title: "Kadhi",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/assets/search/usecase/kadhi_01.png",
        },
        {
            id: 2,
            title: "Ghee Paratha",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/assets/search/usecase/ghee_paratha_01.png",
        },
        {
            id: 3,
            title: "Chole Kulche",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/assets/search/usecase/chole_kulche_01.png",
        },
        {
            id: 4,
            title: "Chicken Handi",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/assets/search/usecase/chicken_handi_01.png",
        },
        {
            id: 5,
            title: "Allo gobi",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/assets/search/usecase/aloo_gobi_01.png",
        },
        {
            id: 6,
            title: "Stuffed bhindi",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/assets/search/usecase/stuffed_bhindi_01.png",
        },
        {
            id: 7,
            title: "Paneer butter masala",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/assets/search/usecase/paneer_butter_masala_01.png",
        },
        {
            id: 8,
            title: "Mutton korma",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/assets/search/usecase/mutton_korma_01.png",
        },
        {
            id: 9,
            title: "Paneer makhani",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/assets/search/usecase/paneer_makhani_01.png",
        },
        {
            id: 10,
            title: "Mango Pickle(Aam Ka Achaar)",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/assets/search/usecase/mango_pickle__aam_ka_achaar__03.png",
        },

    ];


    return (
        <section className="w-full bg-white py-5">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-[22px] font-bold text-[#2b2b2b] mb-8">
                    Cooking ideas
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