import React, { useMemo, useEffect, useState, useCallback } from "react";
import { useLocation } from "react-router";
import { useAppDispatch, useAppSelector } from "@/hooks";
import content from "@/data/content.json";
import FilterIcon from "@/components/common/FilterIcon";
import Categories from "@/components/Filters/Categories";
import PriceFilter from "@/components/Filters/PriceFilter";
import ColorsFilter, { colorSelector } from "@/components/Filters/ColorsFilter";
import SizeFilter from "@/components/Filters/SizeFilter";
import ProductCard from "./ProductCard";
import { getAllProducts } from "@/api/ProductService";
import { categoryAPI } from "@/api/CategoryService";
import { loadCategories } from "@/store/features/categorySlice";
import { setLoading } from "@/store/features/commonSlice";
import type { Product, CategoryType } from "@/types";

interface ProductListPageProps {
  categoryType: string;
}

interface ContentCategory {
  path: string;
  meta_data: {
    colors: string[];
    sizes: string[];
  };
}

const categoriesJson = content?.categories as ContentCategory[];

function ProductListPage({ categoryType }: ProductListPageProps) {
  const location = useLocation();
  const path = location.pathname;
  const dispatch = useAppDispatch();
  const categoryData = useAppSelector((state) => state.categoryState.categories);

  useEffect(() => {
    if (!categoryData || categoryData.length === 0) {
      dispatch(setLoading(true));
      categoryAPI
        .getCategories()
        .then((res) => dispatch(loadCategories(res)))
        .catch(() => {})
        .finally(() => dispatch(setLoading(false)));
    }
  }, [categoryData, dispatch]);

  const currentCategory = useMemo(() => {
    if (!categoryData || !categoryType) return undefined;
    return categoryData.find(
      (cat) =>
        cat.code?.toLowerCase().trim() === categoryType.toLowerCase().trim()
    );
  }, [categoryData, categoryType]);

  const categoryContent = useMemo(() => {
    return categoriesJson?.find((category) => category.path === path);
  }, [path]);

  const categoryTypes: CategoryType[] = currentCategory?.categoryTypes || [];
  const colors = categoryContent?.meta_data?.colors || [];
  const sizes = categoryContent?.meta_data?.sizes || [];

  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 500 });
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!currentCategory?.id) {
      setProducts([]);
      return;
    }
    getAllProducts(currentCategory.id)
      .then((res) => setProducts(res || []))
      .catch(() => setProducts([]));
  }, [currentCategory]);

  const allColors = useMemo(() => Object.keys(colorSelector), []);

  const handlePriceChange = useCallback(
    (range: { min: number; max: number }) => setPriceRange(range),
    []
  );
  const handleSizeChange = useCallback((sizes: string[]) => {
    setSelectedSizes(sizes);
    window.scrollTo(0, 0);
  }, []);
  const handleColorChange = useCallback((colors: string[]) => {
    setSelectedColors(colors);
    window.scrollTo(0, 0);
  }, []);
  const handleCategoryChange = useCallback((categories: string[]) => {
    setSelectedCategories(categories);
    window.scrollTo(0, 0);
  }, []);

  const [debouncedProducts, setDebouncedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const filtered = products.filter((product) => {
        const priceMatch =
          (product.price ?? 0) >= priceRange.min &&
          (product.price ?? 0) <= priceRange.max;
        const sizeMatch =
          selectedSizes.length === 0 ||
          selectedSizes.some((size) =>
            product.productVariants?.some((v) => v.size?.includes(size))
          );
        const colorMatch =
          selectedColors.length === 0 ||
          selectedColors.some((color) =>
            product.productVariants?.some((v) => v.color === color)
          );
        return priceMatch && sizeMatch && colorMatch;
      });
      setDebouncedProducts(filtered);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 300);
    return () => clearTimeout(timer);
  }, [products, priceRange, selectedSizes, selectedColors, selectedCategories]);

  const getSizesByCategory = useCallback(() => {
    switch (categoryType?.toLowerCase()) {
      case "enfants":
        return ["3-4Y", "5-6Y", "7-8Y", "9-10Y", "11-12Y"];
      case "hommes":
      case "femmes":
        return ["XS", "S", "M", "L", "XL", "XXL"];
      default:
        return [];
    }
  }, [categoryType]);

  return (
    <div>
      <div className="flex flex-col md:flex-row pt-2 px-4 sm:px-8 lg:px-10 gap-6 lg:gap-8">
        <div className="w-full md:w-1/4 p-4 flex flex-col gap-4 border-[1.6px] border-gray-100 rounded-2xl">
          <div className="flex justify-between">
            <p className="text-gray-600">Filtre</p>
            <FilterIcon />
          </div>
          <div className="flex flex-col">
            <p className="text-gray-900 mt-5 mb-2 font-light">Categories</p>
            <Categories
              types={categoryTypes}
              selectedCategories={selectedCategories}
              onChange={handleCategoryChange}
            />
            <hr className="text-gray-300 mt-2" />
            <PriceFilter range={priceRange} onChange={handlePriceChange} />
            <hr className="text-gray-300" />
            <ColorsFilter
              colors={allColors}
              selectedColors={selectedColors}
              onChange={handleColorChange}
            />
            <hr className="text-gray-300" />
            <SizeFilter
              sizes={getSizesByCategory()}
              selectedSizes={selectedSizes}
              onChange={handleSizeChange}
            />
          </div>
        </div>
        <div className="w-full md:w-3/4 flex flex-col gap-4">
          <p className="text-gray-700 text-xl font-light">
            {currentCategory?.description}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-4 gap-6">
            {debouncedProducts.length === 0 ? (
              <div className="col-span-1 sm:col-span-2 lg:col-span-3 text-center text-gray-500 py-10">
                Aucun produit ne correspond aux critères sélectionnés.
              </div>
            ) : (
              debouncedProducts.map((item) => (
                <ProductCard key={item.id} {...item} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductListPage;
