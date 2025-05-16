import "./Shop.css";
import HeroSection from "./components/Hero/HeroSection";
import Category from "./components/Sections/Categories/Category";
import Nouveau from "./components/Sections/Nouveau";
import Navigation from "./components/navigation/Navigation";
import content from "./data/content.json";

function Shop() {
  return (
    <div className="App">
      <Navigation />
      <HeroSection />
      <Nouveau />
      {content?.categories &&
        content?.categories?.map((item, index) => (
          <Category key={item?.title + index} {...item} />
        ))}
    </div>
  );
}

export default Shop;
