import React from "react";
import RollingPaperCard from "./RollingPaperCard";

export default function RollingPaper() {
    const products = [
        {
            id: 1,
            title: "SURILI Aam Papad Mukhvas Mouth Freshener",
            quantity: "200 g",
            price: "225",
            crossPrice: "270",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/61e21313-bdbc-4d60-a3a3-1e6ebf60a1f8.png",
            offer: true,
            offerPresent: "16",
        },
        {
            id: 2,
            title: "Nature's Trunk Ginger Digestive Candy",
            quantity: "250 g",
            price: "399",
            crossPrice: "449",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/f76b4cc0-0201-4584-88c3-2fc0e48aec92.png",
            offer: true,
            offerPresent: "11",
        },
        {
            id: 3,
            title: "Hexhive Soul Food Honey Ginger Digestive Candy Cubes",
            quantity: "300 g",
            price: "525",
            crossPrice: "699",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/rc-upload-1770782640807-28.png",
            offer: true,
            offerPresent: "24",
        },
        {
            id: 4,
            title: "Swad Aam Papad Candy",
            quantity: "400 g",
            price: "399",
            crossPrice: "599",
            img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/3111e367-8856-4509-900f-8c80cdf77114.png",
            offer: true,
            offerPresent: "33",
        },
    ];

    return (
        <section className="w-full bg-white py-6">
            <div className="max-w-7xl mx-auto px-4">
                {/* Heading */}
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-2xl md:text-[26px] font-bold text-black">
                        Candies & Gums
                    </h1>

                    <button className="text-[#0c831f] text-base md:text-[20px] font-bold cursor-pointer">
                        see all
                    </button>
                </div>

                {/* Cards */}
                <div className="flex flex-wrap gap-5">
                    {products.map((item) => {
                        return (
                            <RollingPaperCard
                                key={item.id}
                                title={item.title}
                                quantity={item.quantity}
                                price={item.price}
                                crossPrice={item.crossPrice}
                                img={item.img}
                                offer={item.offer}
                                offerPresent={item.offerPresent}
                            />
                        );
                    })}
                </div>
            </div>
        </section>
    );
}