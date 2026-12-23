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
import { getApiErrorMessage } from "@/utils/apiError";
import ErrorState from "@/components/ui/ErrorState";
import type { Product, CategoryType } from "@/types";

interface ProductListPageProps {
  categoryType: string;
}

interface ContentCategory {
  name: string;
  path: string;
  meta_data: {
    colors: string[];
    sizes: string[];
  };
}

type SortOption = "newest" | "oldest" | "price-asc" | "price-desc" | "name";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Nouveautés" },
  { value: "oldest", label: "Anciens produits" },
  { value: "price-asc", label: "Prix croissant" },
  { value: "price-desc", label: "Prix décroissant" },
  { value: "name", label: "Nom (A-Z)" },
];

const categoriesJson = content?.categories as ContentCategory[];

function ProductListPage({ categoryType }: ProductListPageProps) {
  const location = useLocation();
  const path = location.pathname;
  const dispatch = useAppDispatch();
  const categoryData = useAppSelector((state) => state.categoryState.categories);
  const categoryCount = categoryData?.length ?? 0;
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(
    () => categoryCount === 0
  );
  const [categoriesError, setCategoriesError] = useState("");
  const [categoriesReloadKey, setCategoriesReloadKey] = useState(0);

  useEffect(() => {
    if (categoryCount > 0) {
      setIsCategoriesLoading(false);
      return;
    }
    let active = true;
    setIsCategoriesLoading(true);
    setCategoriesError("");
    categoryAPI
      .getCategories()
      .then((res) => {
        if (!active) return;
        dispatch(loadCategories(res));
        setIsCategoriesLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setCategoriesError(
          getApiErrorMessage(
            err,
            "Impossible de charger les catégories. Vérifiez votre connexion puis réessayez."
          )
        );
        setIsCategoriesLoading(false);
      });
    return () => {
      active = false;
    };
  }, [categoryCount, categoriesReloadKey, dispatch]);

  const currentCategory = useMemo(() => {
    if (!categoryData || !categoryType) return undefined;
    return categoryData.find(
      (cat) =>
        cat.code?.toLowerCase().trim() === categoryType.toLowerCase().trim()
    );
  }, [categoryData, categoryType]);

  const categoryContent = useMemo(() => {
    return (
      categoriesJson?.find((category) => category.path === path) ??
      categoriesJson?.find(
        (category) =>
          category.name?.toLowerCase() === currentCategory?.name?.toLowerCase()
      )
    );
  }, [path, currentCategory?.name]);

  const categoryTypes: CategoryType[] = currentCategory?.categoryTypes || [];

  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 500 });
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [isProductsLoading, setIsProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");
  const [productsReloadKey, setProductsReloadKey] = useState(0);

  useEffect(() => {
    if (!currentCategory?.id) {
      setProducts([]);
      setProductsError("");
      setIsProductsLoading(false);
      return;
    }
    let active = true;
    setIsProductsLoading(true);
    setProductsError("");
    getAllProducts(currentCategory.id)
      .then((res) => {
        if (!active) return;
        setProducts(res || []);
      })
      .catch((err) => {
        if (!active) return;
        setProducts([]);
        setProductsError(
          getApiErrorMessage(
            err,
            "Impossible de charger les produits. Vérifiez votre connexion puis réessayez."
          )
        );
      })
      .finally(() => {
        if (active) setIsProductsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [currentCategory, productsReloadKey]);

  const allColors = useMemo(
    () => categoryContent?.meta_data?.colors ?? Object.keys(colorSelector),
    [categoryContent]
  );

  const handlePriceChange = useCallback(
    (range: { min: number; max: number }) => setPriceRange(range),
    []
  );
  const handleSizeChange = useCallback((sizes: string[]) => {
    setSelectedSizes(sizes);
  }, []);
  const handleColorChange = useCallback((colors: string[]) => {
    setSelectedColors(colors);
  }, []);
  const handleCategoryChange = useCallback((categories: string[]) => {
    setSelectedCategories(categories);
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
        const categoryMatch =
          selectedCategories.length === 0 ||
          (product.categoryType?.id
            ? selectedCategories.includes(product.categoryType.id)
            : false);
        return priceMatch && sizeMatch && colorMatch && categoryMatch;
      });

      const sorted = [...filtered].sort((a, b) => {
        switch (sortBy) {
          case "oldest":
            return (
              (new Date(a.createdAt ?? 0).getTime() || 0) -
              (new Date(b.createdAt ?? 0).getTime() || 0)
            );
          case "price-asc":
            return (a.price ?? 0) - (b.price ?? 0);
          case "price-desc":
            return (b.price ?? 0) - (a.price ?? 0);
          case "name":
            return (a.name ?? "").localeCompare(b.name ?? "", "fr");
          case "newest":
          default:
            return (
              (new Date(b.createdAt ?? 0).getTime() || 0) -
              (new Date(a.createdAt ?? 0).getTime() || 0)
            );
        }
      });

      setDebouncedProducts(sorted);
    }, 300);
    return () => clearTimeout(timer);
  }, [
    products,
    priceRange,
    selectedSizes,
    selectedColors,
    selectedCategories,
    sortBy,
  ]);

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

  const hasActiveFilters =
    selectedSizes.length > 0 ||
    selectedColors.length > 0 ||
    selectedCategories.length > 0 ||
    priceRange.min !== 0 ||
    priceRange.max !== 500 ||
    sortBy !== "newest";

  const resetFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedCategories([]);
    setPriceRange({ min: 0, max: 500 });
    setSortBy("newest");
  };

  const retryCategories = () => {
    setCategoriesError("");
    setIsCategoriesLoading(true);
    setCategoriesReloadKey((key) => key + 1);
  };

  const retryProducts = () => {
    setProductsError("");
    setIsProductsLoading(true);
    setProductsReloadKey((key) => key + 1);
  };

  const categoryError =
    categoriesError ||
    (!isCategoriesLoading && !currentCategory
      ? "Cette catégorie est indisponible. Réessayez dans un instant."
      : "");

  const pageTitle =
    currentCategory?.name ||
    categoryContent?.name ||
    {
      HOMMES: "Hommes",
      FEMMES: "Femmes",
      ENFANTS: "Enfants",
    }[String(categoryType || "").toUpperCase()] ||
    "Boutique";

  if (isCategoriesLoading && !currentCategory) {
    return (
      <main id="main-content" className="px-4 pt-2 sm:px-8 lg:px-10">
        <h1 className="mb-4 text-3xl font-light text-gray-900">{pageTitle}</h1>
        <p className="text-gray-600" role="status" aria-live="polite">
          Chargement du catalogue...
        </p>
      </main>
    );
  }

  if (categoryError) {
    return (
      <main id="main-content" className="px-4 pt-2 sm:px-8 lg:px-10">
        <h1 className="mb-4 text-3xl font-light text-gray-900">{pageTitle}</h1>
        <ErrorState
          title="Impossible de charger le catalogue"
          message={categoryError}
          onRetry={retryCategories}
        />
      </main>
    );
  }

  return (
    <main id="main-content">
      <h1 className="px-4 pt-2 text-3xl font-light text-gray-900 sm:px-8 lg:px-10">
        {pageTitle}
      </h1>
      <div className="flex flex-col md:flex-row pt-2 px-4 sm:px-8 lg:px-10 gap-6 lg:gap-8">
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setFiltersOpen((open) => !open)}
            aria-expanded={filtersOpen}
            aria-controls="product-filters"
            className="btn-pill btn-pill-outline w-full"
          >
            {filtersOpen ? "Masquer les filtres" : "Afficher les filtres"}
          </button>
        </div>
        <div
          id="product-filters"
          className={`w-full md:w-1/4 p-4 ${filtersOpen ? "flex" : "hidden"} md:flex flex-col gap-4 border border-gray-100 rounded-2xl`}
        >
          <div className="flex justify-between">
            <p className="text-gray-600">Filtre</p>
            <FilterIcon />
          </div>
          <div className="flex flex-col">
            <p className="text-gray-900 mt-5 mb-2 font-light">Catégories</p>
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-2">
            <p className="text-gray-700 text-xl font-light">
              {currentCategory?.description}
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-600 self-start sm:self-auto">
              <label htmlFor="product-sort">Trier par :</label>
              <select
                id="product-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-11 border border-gray-300 rounded-lg px-3 py-1.5 bg-white text-gray-700  focus:border-black"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            {!isProductsLoading && !productsError && (
              <p
                role="status"
                aria-live="polite"
                className="text-sm text-gray-500"
              >
                {debouncedProducts.length} produit
                {debouncedProducts.length !== 1 ? "s" : ""}
              </p>
            )}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-11 items-center text-sm text-gray-600 hover:text-black underline"
              >
                Réinitialiser les filtres
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-4 gap-6">
            {isProductsLoading ? (
              <p
                role="status"
                aria-live="polite"
                className="col-span-1 py-10 text-center text-gray-600 sm:col-span-2 lg:col-span-3"
              >
                Chargement des produits...
              </p>
            ) : productsError ? (
              <div className="col-span-1 sm:col-span-2 lg:col-span-3">
                <ErrorState
                  title="Impossible de charger les produits"
                  message={productsError}
                  onRetry={retryProducts}
                />
              </div>
            ) : debouncedProducts.length === 0 ? (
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
    </main>
  );
}

export default ProductListPage;
