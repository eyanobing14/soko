import "./Shop.css";
import Footer from "./components/Footer/Footer";
import HeroSection from "./components/Hero/HeroSection";
import Category from "./components/Sections/Categories/Category";
import CtaContainer from "./components/Sections/CtaContainer/CtaContainer";
import Nouveau from "./components/Sections/Nouveau";
import Navigation from "./components/navigation/Navigation";
import content from "./data/content.json";
import { Outlet, Link } from "react-router";
function Shop() {
  return (
    <div className="App">
      <HeroSection />
      <Nouveau />
      {content?.pages?.shop?.sections &&
        content.pages.shop.sections.map((item, index) => (
          <Category key={item?.title + index} {...item} />
        ))}
      <CtaContainer />
      <Footer content={content?.footer} />
    </div>
  );
}

export default Shop;
