import { useEffect } from "react";
import { useDispatch } from "react-redux";
import "./Shop.css";
import Footer from "./components/Footer/Footer";
import HeroSection from "./components/Hero/HeroSection";
import Category from "./components/Sections/Categories/Category";
import CtaContainer from "./components/Sections/CtaContainer/CtaContainer";
import Nouveau from "./components/Sections/Nouveau";
import Navigation from "./components/navigation/Navigation";
import content from "./data/content.json";
import { Outlet, Link } from "react-router";
import { fetchCategories } from "./api/fetchCategories";
import { loadCategories } from "./store/features/category";
import { setLoading } from "./store/features/common"; // ajouter cet import

function Shop() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setLoading(true)); // spinner ON
    fetchCategories()
      .then((res) => {
        dispatch(loadCategories(res));
      })
      .catch((err) => {})
      .finally(() => {
        dispatch(setLoading(false)); // spinner OFF
      });
  }, [dispatch]);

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
