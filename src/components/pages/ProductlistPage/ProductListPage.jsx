import React, { useMemo, useEffect, useState, useCallback } from "react";
import { useLocation } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import content from "../../../data/content.json";
import FilterIcon from "../../common/FilterIcon";
import Categories from "../../Filters/Categories";
import PriceFilter from "../../Filters/PriceFilter";
import ColorsFilter from "../../Filters/ColorsFilter";
import SizeFilter from "../../Filters/SizeFilter";
import ProductCard from "./ProductCard";
import { getAllProducts } from "../../../api/fetchProducts";
import { fetchCategories } from "../../../api/fetchCategories";
import { loadCategories } from "../../../store/features/category";
import { setLoading } from "../../../store/features/common";

const categoriesJson = content?.categories;

function ProductListPage({ categoryType }) {
  const location = useLocation();
  const path = location.pathname;
  const dispatch = useDispatch();
  const categoryData = useSelector((state) => state?.categoryState?.categories);

  // Fetch categories si non chargées
  useEffect(() => {
    if (!categoryData || categoryData.length === 0) {
      dispatch(setLoading(true));
      fetchCategories()
        .then((res) => {
          dispatch(loadCategories(res));
        })
        .catch(() => {})
        .finally(() => {
          dispatch(setLoading(false));
        });
    }
  }, [categoryData, dispatch]);

  // Catégorie courante depuis le backend (pour types et prix)
  const currentCategory = useMemo(() => {
    if (!categoryData || !categoryType) return undefined;
    return categoryData.find(
      (cat) =>
        cat.code?.toLowerCase().trim() === categoryType.toLowerCase().trim()
    );
  }, [categoryData, categoryType]);

  // Catégorie courante depuis content.json (pour couleurs et tailles)
  const categoryContent = useMemo(() => {
    return categoriesJson?.find((category) => category.path === path);
  }, [path]);

  // Types (backend)
  const categoryTypes = currentCategory?.categoryTypes || [];

  // Couleurs et tailles (content.json)
  const colors = categoryContent?.meta_data?.colors || [];
  const sizes = categoryContent?.meta_data?.sizes || [];

  // State pour le filtre de prix
  const [priceRange, setPriceRange] = useState({ min: 0, max: 500 });

  // Produits depuis le backend
  const [products, setProducts] = useState([]);
  useEffect(() => {
    if (!currentCategory?.id) {
      setProducts([]);
      return;
    }
    getAllProducts(currentCategory.id)
      .then((res) => {
        setProducts(res || []);
      })
      .catch(() => setProducts([]));
  }, [currentCategory?.id]);

  // Callback pour le filtre de prix
  const handlePriceChange = useCallback((range) => {
    setPriceRange(range);
  }, []);

  // Filtrage des produits selon le prix
  const filteredProducts = useMemo(() => {
    return products.filter(
      (p) =>
        (p.price ?? 0) >= priceRange.min && (p.price ?? 0) <= priceRange.max
    );
  }, [products, priceRange]);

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
            {/* Categories (types du backend) */}
            <p className="text-gray-900 mt-5 mb-2 font-light ">Categories</p>
            <Categories types={categoryTypes} />
            <hr className="text-gray-300 mt-2 " />
            {/* Price Filter (backend) */}
            <PriceFilter range={priceRange} onChange={handlePriceChange} />
            <hr className="text-gray-300 " />
            {/* Colors Filter (content.json) */}
            {categoryContent && colors.length > 0 && (
              <>
                <ColorsFilter colors={colors} />
                <hr className="text-gray-300 " />
              </>
            )}
            {/* Size Filter (content.json) */}
            {categoryContent && sizes.length > 0 && (
              <SizeFilter sizes={sizes} />
            )}
          </div>
        </div>
        <div className="w-3/4 flex flex-col gap-4">
          {/* Product List */}
          <p className="text-gray-700 text-xl font-light ">
            {currentCategory?.description}
          </p>
          <div className="grid lg:grid-cols-3 md:grid-cols-2 mt-4 gap-6">
            {filteredProducts?.length === 0 ? (
              <div className="col-span-3 text-center text-gray-500 py-10">
                Aucun produit disponible pour cette catégorie.
              </div>
            ) : (
              filteredProducts?.map((item, index) => (
                <div key={item.id || index}>
                  <div className="font-semibold text-base mb-2">
                    {item.title}
                  </div>
                  <ProductCard {...item} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductListPage;
