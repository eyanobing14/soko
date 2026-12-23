import React, { useEffect, useState } from "react";
import SectionHeading from "./SecrionHeading/SectionHeading";
import Card from "../Card/Card";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { responsive } from "@/utils/Section.constants";
import { getAllProducts } from "@/api/ProductService";
import { categoryAPI } from "@/api/CategoryService";
import { getApiErrorMessage } from "@/utils/apiError";
import ErrorState from "@/components/ui/ErrorState";
import type { Product } from "@/types";

const LOAD_ERROR_MESSAGE =
  "Impossible de charger les nouveautés. Vérifiez votre connexion puis réessayez.";

function Nouveau() {
  const [newProducts, setNewProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError("");

    const load = async () => {
      try {
        const categories = await categoryAPI.getCategories();
        const ids = Array.isArray(categories)
          ? categories.map((cat) => cat.id)
          : [];
        const results = await Promise.all(ids.map((id) => getAllProducts(id)));
        if (!active) return;
        const all = results.flat().filter(Boolean);
        setNewProducts(all.filter((p) => p.isNewArrival));
      } catch (err) {
        if (!active) return;
        setNewProducts([]);
        setError(getApiErrorMessage(err, LOAD_ERROR_MESSAGE));
      } finally {
        if (active) setIsLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  return (
    <div className="pb-4">
      <SectionHeading
        title="Nouveautés"
        ctaText="Ne manquez pas les nouveautés qui pourraient devenir vos prochains coups de cœur !"
      />
      <div className="px-4 sm:px-8 lg:px-16 relative z-0 mb-8 -mt-5">
        {isLoading ? (
          <p
            className="py-8 text-center text-gray-600"
            role="status"
            aria-live="polite"
          >
            Chargement des nouveautés...
          </p>
        ) : error ? (
          <ErrorState
            title="Impossible de charger les nouveautés"
            message={error}
            onRetry={() => setReloadKey((key) => key + 1)}
          />
        ) : (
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
                <Card
                  key={item.id}
                  to={`/product/${item.slug}`}
                  title={item.name}
                  imagePath={item.resources?.[0]?.url || ""}
                  description={item.description || ""}
                />
              ))
            ) : (
              <div className="text-center text-gray-500 py-8">
                Aucun nouveau produit pour le moment.
              </div>
            )}
          </Carousel>
        )}
      </div>
    </div>
  );
}

export default Nouveau;
