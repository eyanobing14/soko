import "./Shop.css";
import HeroSection from "./components/Hero/HeroSection";
import Nouveau from "./components/Sections/Nouveau";
import Navigation from "./components/navigation/Navigation";

function Shop() {
  return (
    <div className="App">
      <Navigation />
      <HeroSection />
      <Nouveau />
    </div>
  );
}

export default Shop;
