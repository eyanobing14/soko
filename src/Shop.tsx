import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks";
import "./Shop.css";
import Footer from "@/components/Footer/Footer";
import HeroSection from "@/components/Hero/HeroSection";
import Category from "@/components/Sections/Categories/Category";
import CtaContainer from "@/components/Sections/CtaContainer/CtaContainer";
import Nouveau from "@/components/Sections/Nouveau";
import Spinner from "@/components/Spinner/Spinner";
import content from "@/data/content.json";
import { useLocation } from "react-router";
import { categoryAPI } from "@/api/CategoryService";
import { loadCategories } from "@/store/features/categorySlice";
import { setLoading } from "@/store/features/commonSlice";

interface ShopSection {
  title: string;
  description?: string;
  data?: { image: string; title: string; description: string }[];
}

function Shop() {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector((state) => state.commonState.isLoading);
  const location = useLocation();
  const token = location.state?.token;

  useEffect(() => {
    if (token) {
      localStorage.setItem("authToken", token);
    }
    dispatch(setLoading(true));
    categoryAPI
      .getCategories()
      .then((res) => {
        dispatch(loadCategories(res));
      })
      .catch(() => {})
      .finally(() => {
        dispatch(setLoading(false));
      });
  }, [dispatch, token]);

  if (isLoading) {
    return <Spinner />;
  }

  const shopSections = (content as any)?.pages?.shop?.sections as ShopSection[];

  return (
    <div className="App w-full overflow-x-hidden">
      <HeroSection />
      <Nouveau />
      {shopSections?.map((item, index) => (
        <Category key={item.title + index} title={item.title} data={item.data || []} />
      ))}
      <CtaContainer />
      <Footer content={(content as any)?.footer} />
    </div>
  );
}

export default Shop;
