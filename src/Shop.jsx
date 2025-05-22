import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./Shop.css";
import Footer from "./components/Footer/Footer";
import HeroSection from "./components/Hero/HeroSection";
import Category from "./components/Sections/Categories/Category";
import CtaContainer from "./components/Sections/CtaContainer/CtaContainer";
import Nouveau from "./components/Sections/Nouveau";
import Navigation from "./components/navigation/Navigation";
import Spinner from "./components/Spinner/Spinner"; // <-- Ajout import Spinner
import content from "./data/content.json";
import { Outlet, Link } from "react-router";
import { fetchCategories } from "./api/fetchCategories";
import { loadCategories } from "./store/features/category";
import { setLoading } from "./store/features/common";

function Shop() {
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state?.commonState?.isLoading); // <-- Ajout

  useEffect(() => {
    dispatch(setLoading(true));
    fetchCategories()
      .then((res) => {
        console.log("Catégories récupérées du backend :", res);
        dispatch(loadCategories(res));
      })
      .catch((err) => {})
      .finally(() => {
        dispatch(setLoading(false));
      });
  }, [dispatch]);

  if (isLoading) {
    return <Spinner />; // <-- Affiche le spinner pendant le chargement
  }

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
