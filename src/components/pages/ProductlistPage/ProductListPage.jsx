import React, { useMemo } from "react";
import { useLocation } from "react-router";
import Navigation from "../../navigation/Navigation";
import FilterIcon from "../../common/FilterIcon";
import content from "../../../data/content.json";
import Categories from "../../Filters/Categories";
import PriceFilter from "../../Filters/PriceFilter";
import ColorsFilter from "../../Filters/ColorsFilter";
import SizeFilter from "../../Filters/SizeFilter";
import ProductCard from "./ProductCard";
const categories = content?.categories;

function ProductListPage() {
  const location = useLocation();
  const path = location.pathname;

  const categoryContent = useMemo(() => {
    return categories?.find((category) => category.path === path);
  }, [path]);

  // Corrige le filtrage des produits
  const productListItems = useMemo(() => {
    if (!categoryContent) return [];
    return content.products?.filter(
      (product) => product.category_id === categoryContent.id
    );
  }, [categoryContent]);

  // Debug pour voir les valeurs
  console.log({
    path,
    categoryId: categoryContent?.id,
    products: productListItems,
  });

  const colors =
    categoryContent?.colors || categoryContent?.meta_data?.colors || [];

  return (
    <div>
      <div className="flex pt-2 px-10 gap-8">
        <div className="w-1/4 p-4 flex flex-col gap-4 border-[1.6px] border-gray-100 rounded-2xl ">
          {/* Filters */}
          <div className="flex justify-between">
            <p className="text-gray-600">Filtre</p>
            <FilterIcon />
          </div>
          <div className="flex flex-col ">
            {/* Categories*/}
            <p className="text-gray-900 mt-5 mb-2 font-light ">Categories</p>
            <Categories types={categoryContent?.types} />
            <hr className="text-gray-300 mt-2 " />
            {/* Price Filter */}
            <PriceFilter />
            <hr className="text-gray-300 " />
            {/* Colors Filter */}
            <ColorsFilter colors={colors} />
            <hr className="text-gray-300 " />
            {/* Size Filter */}
            <SizeFilter sizes={categoryContent?.meta_data?.sizes} />
          </div>
        </div>
        <div className="w-3/4 flex flex-col gap-4">
          {/* Product List */}
          <p className="text-gray-700 text-xl font-light ">
            {categoryContent?.description}
          </p>
          <div className="grid lg:grid-cols-3 md:grid-cols-2 mt-4 gap-6">
            {productListItems?.map((item, index) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductListPage;
