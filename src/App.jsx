import React from "react";
import HeaderLg from "./Components/HeaderLg";
import HeaderMd from "./Components/HeaderMd";
import MainSection from "./Components/MainSection";
import ItemsMenu from "./Components/ItemsMenu";
import RollingPaper from "./Components/RollingPaper";
import MouthFresher from "./Components/MouthFresher";
import ColdDrinks from "./Components/ColdDrinks";
import Candies from "./Components/Candies";
import Footer from "./Components/Footer";
import GroceryMenu from "./Components/GroceryMenu";
import GroceryMenuCard from "./Components/GroceryMenuCard";
import Snacks from "./Components/Snacks";
import Beauty from "./Components/Beauty";
import HouseHold from "./Components/HouseHold";
import ShopByStore from "./Components/ShopByStore";
import HotDeals from "./Components/HotDeals"
import FreshNeeds from "./Components/FreshNeeds"
import SnakeIT from "./Components/SnakeIT"
import DairyProducts from "./Components/DairyProducts"
import CookingIdeas from "./Components/CookingIdeas"
import CleaningSection from "./Components/CleaningSection"
import IndiasLatest from "./Components/IndiasLatest"

export default function App() {
    return (
        <>
            <div className="hidden lg:block">
                <HeaderLg />
            </div>


            <div className="block lg:hidden">
                <HeaderMd />
            </div>

            <div className="hidden lg:block">
                <MainSection />
            </div>
            <div className="hidden lg:block">
                <ItemsMenu />
                <RollingPaper />
                <MouthFresher />
                <ColdDrinks />
                <Candies />
                <Footer />
            </div>

            <div className="block lg:hidden">
                <GroceryMenu />
                <Snacks />
                <Beauty />
                <HouseHold />
                <ShopByStore />
                <HotDeals />
                <FreshNeeds />
                <SnakeIT />
                <DairyProducts />
                <CookingIdeas />
                <CleaningSection />
                <IndiasLatest />
            </div>

        </>
    );
}