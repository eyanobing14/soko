import React, { useEffect, useState } from "react";
import SectionHeading from "./SecrionHeading/SectionHeading";
import Card from "../Card/Card";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { responsive } from "@/utils/Section.constants";
import { getAllProducts } from "@/api/ProductService";
import { categoryAPI } from "@/api/CategoryService";
import { useNavigate } from "react-router";
import type { Product } from "@/types";

function Nouveau() {
  const [newProducts, setNewProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    categoryAPI
      .getCategories()
      .then((categories) => {
        const ids = Array.isArray(categories)
          ? categories.map((cat) => cat.id)
          : [];
        return Promise.all(ids.map((id) => getAllProducts(id)));
      })
      .then((results) => {
        const all = results.flat().filter(Boolean);
        const filtered = all.filter((p) => p.isNewArrival);
        setNewProducts(filtered);
      })
      .catch(() => setNewProducts([]));
  }, []);

  return (
    <div className="pb-4">
      <SectionHeading
        title="Nouveautés"
        ctaText="Ne manquez pas les nouveautés qui pourraient devenir vos prochains coups de cœur !"
      />
      <div className="px-4 sm:px-8 lg:px-16 relative z-0 mb-8 mt-[-20px]">
        <Carousel
          responsive={responsive}
          infinite={true}
          autoPlay={false}
          swipeable={true}
          draggable={true}
          partialVisible={false}
          showDots={true}
          className="py-4"
          itemClass="px-4"
          containerClass="carousel-container"
          dotListClass="custom-dot-list-style"
          renderDotsOutside={true}
          customTransition="transform 500ms ease-in-out"
        >
          {newProducts.length > 0 ? (
            newProducts.map((item) => (
              <div
                key={item.id}
                className="cursor-pointer"
                onClick={() => navigate(`/product/${item.slug}`)}
              >
                <Card
                  title={item.name}
                  imagePath={item.resources?.[0]?.url || ""}
                  description={item.description || ""}
                />
              </div>
            ))
          ) : (
            <div className="text-center text-gray-500 py-8">
              Aucun nouveau produit pour le moment.
            </div>
          )}
        </Carousel>
      </div>
    </div>
  );
}

export default Nouveau;
