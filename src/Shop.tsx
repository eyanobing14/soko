import { useEffect } from "react";
import Footer from "@/components/Footer/Footer";
import HeroSection from "@/components/Hero/HeroSection";
import Category from "@/components/Sections/Categories/Category";
import CtaContainer from "@/components/Sections/CtaContainer/CtaContainer";
import Nouveau from "@/components/Sections/Nouveau";
import content from "@/data/content.json";
import { useLocation } from "react-router";

interface ShopSection {
  title: string;
  description?: string;
  data?: { image: string; title: string; description: string }[];
}

function Shop() {
  const location = useLocation();
  const token = location.state?.token;

  useEffect(() => {
    if (token) {
      localStorage.setItem("authToken", token);
    }
  }, [token]);

  const shopSections = (content as any)?.pages?.shop?.sections as ShopSection[];

  return (
    <>
      <main id="main-content" className="App w-full overflow-x-hidden">
        <HeroSection />
        <Nouveau />
        {shopSections?.map((item, index) => (
          <Category key={item.title + index} title={item.title} data={item.data || []} />
        ))}
        <CtaContainer />
      </main>
      <Footer content={(content as any)?.footer} />
    </>
  );
}

export default Shop;
