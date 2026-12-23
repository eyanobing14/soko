import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import content from "@/data/content.json";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import Rating from "@/components/Rating/Rating";
import ProductColors from "./ProductColors";
import AddToCartBtn from "@/components/Boutons/AddToCart/AddToCartBtn";
import {
  IconArrowRight,
  IconMinus,
  IconPackage,
  IconPlus,
  IconReturn,
  IconRuler,
  IconShield,
  IconTruck,
} from "@/components/ui/Icons";
import Footer from "@/components/Footer/Footer";
import SectionHeading from "@/components/Sections/SecrionHeading/SectionHeading";
import ProductCard from "@/components/pages/ProductlistPage/ProductCard";
import apiClient from "@/api/apiClient";
import { useAuth, useCart } from "@/hooks";
import ReviewList from "@/components/Reviews/ReviewList";
import ReviewForm from "@/components/Reviews/ReviewForm";
import type { Product } from "@/types";

const extraSections = [
  { Icon: IconShield, label: "Paiement sécurisé" },
  { Icon: IconRuler, label: "Guide des tailles" },
  { Icon: IconTruck, label: "Livraison gratuite" },
  { Icon: IconReturn, label: "Retours gratuits" },
];

interface ContentCategory {
  name: string;
  meta_data: {
    colors: string[];
    sizes: string[];
  };
}

const ProductDetails = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [image, setImage] = useState<string>("");
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [cartMessage, setCartMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);
  const [reviewsRefresh, setReviewsRefresh] = useState(0);
  const { addItem } = useCart();

  useEffect(() => {
    setSelectedSizes([]);
    setSelectedColor("");
    setQuantity(1);
    setCartMessage(null);
  }, [product?.id]);

  useEffect(() => {
    if (!productId) return;
    let active = true;
    setProduct(null);
    apiClient
      .get(`/api/products?slug=${productId}`)
      .then((res) => {
        if (!active) return;
        const data = res.data;
        const prod = Array.isArray(data) ? data[0] : data;
        setProduct(prod);
        if (prod?.resources?.length > 0) {
          setImage(prod.resources[0].url);
        }
      })
      .catch(() => {
        if (active) setProduct(null);
      });
    return () => {
      active = false;
    };
  }, [productId]);

  useEffect(() => {
    let active = true;
    apiClient
      .get("/api/products")
      .then((res) => {
        if (!active) return;
        setAllProducts(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => {
        if (active) setAllProducts([]);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (product?.name) {
      document.title = `${product.name} — SOKO`;
    }
  }, [product?.name]);

  const categoryName = product?.category?.name || "";
  const categoryTypeName = product?.categoryType?.name || "";

  const categoryContent = useMemo(() => {
    if (!categoryName) return null;
    return (content.categories as ContentCategory[])?.find(
      (cat) => cat.name?.toLowerCase() === categoryName.toLowerCase()
    );
  }, [categoryName]);

  const colorQuantities = useMemo(() => {
    if (!product?.productVariants || !categoryContent?.meta_data?.colors) return [];
    const colors = new Set<string>();
    product.productVariants.forEach((v) => {
      if (v.color && categoryContent.meta_data.colors.includes(v.color)) {
        colors.add(v.color);
      }
    });
    return Array.from(colors);
  }, [product, categoryContent]);

  const sizesWithQuantities = useMemo(() => {
    if (!product?.productVariants || !categoryContent?.meta_data?.sizes) return [];
    const sizeMap: Record<string, number> = {};
    product.productVariants.forEach((variant) => {
      if (variant.size && variant.stock) {
        const sizes = variant.size.split(",").map((s) => s.trim());
        sizes.forEach((size) => {
          if (categoryContent.meta_data.sizes.includes(size)) {
            sizeMap[size] = (sizeMap[size] || 0) + variant.stock;
          }
        });
      }
    });
    return Object.entries(sizeMap)
      .map(([size, quantity]) => ({ size, quantity }))
      .sort((a, b) => a.size.localeCompare(b.size));
  }, [product, categoryContent]);

  const sizesForColor = useMemo(() => {
    if (!product?.productVariants || !categoryContent?.meta_data?.sizes) return [];
    if (!selectedColor) return sizesWithQuantities;
    const sizeMap: Record<string, number> = {};
    product.productVariants.forEach((variant) => {
      if (variant.color !== selectedColor || !variant.size || !variant.stock) return;
      variant.size
        .split(",")
        .map((s) => s.trim())
        .forEach((size) => {
          if (categoryContent.meta_data.sizes.includes(size)) {
            sizeMap[size] = (sizeMap[size] || 0) + variant.stock;
          }
        });
    });
    return Object.entries(sizeMap)
      .map(([size, quantity]) => ({ size, quantity }))
      .sort((a, b) => a.size.localeCompare(b.size));
  }, [product, categoryContent, selectedColor, sizesWithQuantities]);

  useEffect(() => {
    if (!selectedColor && colorQuantities.length > 0) {
      setSelectedColor(colorQuantities[0]);
    }
  }, [colorQuantities, selectedColor]);

  const totalStock = useMemo(() => {
    if (!product?.productVariants) return 0;
    return product.productVariants.reduce((sum, v) => sum + (v.stock || 0), 0);
  }, [product]);

  const breadcrumbLinks = [
    { title: "Accueil", path: "/" },
    {
      title: categoryName,
      path:
        categoryName.toLowerCase() === "hommes"
          ? "/men"
          : categoryName.toLowerCase() === "femmes"
          ? "/womens"
          : categoryName.toLowerCase() === "enfants"
          ? "/enfants"
          : "#",
    },
    { title: categoryTypeName, path: "#" },
    { title: product?.name || "", path: "#" },
  ];

  const similarProducts = useMemo(() => {
    if (!product?.categoryType?.id) return [];
    return allProducts
      .filter(
        (p) =>
          p.categoryType?.id === product.categoryType?.id && p.id !== product.id
      )
      .slice(0, 3);
  }, [allProducts, product]);

  const chosenVariant = useMemo(() => {
    if (!product?.productVariants) return null;
    const inStock = product.productVariants.filter((v) => (v.stock ?? 0) > 0);
    const size = selectedSizes[0];
    const color = selectedColor;
    return (
      inStock.find((v) => {
        const sizeMatch =
          !size ||
          v.size
            ?.split(",")
            .map((s) => s.trim())
            .includes(size);
        const colorMatch = !color || v.color === color;
        return Boolean(sizeMatch && colorMatch);
      }) ?? null
    );
  }, [product, selectedSizes, selectedColor]);

  useEffect(() => {
    const max = Math.max(1, chosenVariant?.stock ?? 1);
    setQuantity((prev) => Math.min(prev, max));
  }, [chosenVariant?.id, chosenVariant?.stock]);

  if (!product) {
    return (
      <main id="main-content" className="p-8 text-center" role="status">
        Chargement du produit...
      </main>
    );
  }

  const maxQuantity = Math.max(1, chosenVariant?.stock ?? 0);

  const handleSizeClick = (size: string) => {
    setCartMessage(null);
    setSelectedSizes((prev) => (prev[0] === size ? [] : [size]));
    setQuantity(1);
  };

  const handleColorClick = (color: string) => {
    setCartMessage(null);
    setSelectedColor(color);
    setQuantity(1);
    const currentSize = selectedSizes[0];
    if (currentSize) {
      const colorHasSize = product.productVariants?.some(
        (v) =>
          v.color === color &&
          (v.stock ?? 0) > 0 &&
          v.size
            ?.split(",")
            .map((s) => s.trim())
            .includes(currentSize)
      );
      if (!colorHasSize) setSelectedSizes([]);
    }
  };

  const handleQuantityChange = (delta: 1 | -1) => {
    setQuantity((prev) => Math.min(maxQuantity, Math.max(1, prev + delta)));
  };

  const addSelectedToCart = async (): Promise<boolean> => {
    setCartMessage(null);
    if (sizesForColor.length > 0 && !selectedSizes[0]) {
      setCartMessage({ text: "Sélectionnez une taille.", type: "error" });
      return false;
    }
    if (!chosenVariant) {
      setCartMessage({
        text: "Ce produit est en rupture de stock.",
        type: "error",
      });
      return false;
    }
    if (quantity > (chosenVariant.stock ?? 0)) {
      setCartMessage({
        text: `Stock insuffisant : ${chosenVariant.stock ?? 0} article(s) disponible(s).`,
        type: "error",
      });
      return false;
    }
    setIsAdding(true);
    try {
      await addItem(product, chosenVariant, quantity);
      return true;
    } catch (err) {
      setCartMessage({
        text:
          err instanceof Error
            ? err.message
            : "Impossible d'ajouter ce produit au panier.",
        type: "error",
      });
      return false;
    } finally {
      setIsAdding(false);
    }
  };

  const handleAddToCart = async () => {
    const added = await addSelectedToCart();
    if (added) {
      setCartMessage({ text: "Produit ajouté au panier.", type: "success" });
    }
  };

  const handleBuyNow = async () => {
    const added = await addSelectedToCart();
    if (added) {
      navigate(isAuthenticated ? "/checkout" : "/cart");
    }
  };

  return (
    <>
      <main id="main-content">
      <div className="px-4 sm:px-8 lg:px-10 flex flex-col md:flex-row gap-6 py-5">
        <div className="w-full lg:w-1/2 md:w-[45%]">
          <div className="flex flex-col md:flex-row h-auto md:h-96">
            <div className="w-full md:w-1/3 justify-center">
              <div className="flex flex-row md:flex-col justify-center h-full">
                {product.resources?.map((item, index) => (
                  <button
                    type="button"
                    aria-label={`Afficher l'image ${index + 1} de ${product.name}`}
                    className="rounded-lg w-fit p-2 mb-2"
                    key={item.id || index}
                    onClick={() => setImage(item.url)}
                  >
                    <img
                      src={item.url}
                      className="h-24 w-16 rounded-lg bg-cover bg-center hover:scale-105 hover:border-gray-600 hover:border-2"
                      alt=""
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="w-full md:w-2/3 h-72 md:h-full">
              {image ? (
                <img
                  src={image}
                  alt={product.name}
                  className="rounded-2xl overflow-hidden h-full w-full object-cover relative border border-gray-200 cursor-pointer"
                />
              ) : (
                <div
                  className="rounded-2xl h-full w-full border border-gray-200 bg-gray-100 flex items-center justify-center text-gray-500"
                  role="img"
                  aria-label={product.name}
                >
                  <IconPackage className="w-10 h-10" />
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="w-full lg:w-1/2 md:w-7/12 px-2 md:px-6 lg:px-10">
          <div className="mb-2">
            <Breadcrumb links={breadcrumbLinks} />
          </div>
          <h1 className="text-3xl mt-1.5">{product.name}</h1>
          <Rating rating={product.rating || 0} />
          <p className="text-2xl font-semibold mb-2">${product.price}</p>

          <div className="mt-2">
            <div className="flex gap-2">
              <p className="text-sm font-medium">Sélectionnez une taille</p>
            </div>
            <div className="flex flex-wrap gap-4 mt-4">
              {sizesForColor.map(({ size, quantity }) => (
                <div key={size} className="relative">
                  <button
                    type="button"
                    aria-pressed={selectedSizes.includes(size)}
                    aria-label={`Taille ${size}, ${quantity} en stock`}
                    className={`min-h-11 w-16 flex items-center justify-center border rounded-lg
                      ${
                        selectedSizes.includes(size)
                          ? "bg-black text-white border-black"
                          : "bg-white text-gray-500 hover:bg-gray-100 border-gray-300"
                      }
                    transition-all ${quantity === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
                    onClick={() => quantity > 0 && handleSizeClick(size)}
                    disabled={quantity === 0}
                  >
                    {size}
                  </button>
                  <span
                    className={`absolute -top-2 -right-2 text-xs rounded-full w-5 h-5 flex items-center justify-center
                    ${quantity === 0 ? "bg-red-100 text-red-600" : "bg-gray-100 text-gray-600"}`}
                  >
                    {quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <p className="text-sm font-medium">Couleur</p>
            {colorQuantities.length > 0 ? (
              <ProductColors
                colors={colorQuantities}
                selectedColor={selectedColor}
                onSelect={handleColorClick}
              />
            ) : (
              <p className="text-sm text-gray-500 mt-2">
                Aucune couleur disponible.
              </p>
            )}
          </div>

          <div className="mt-5">
            <p className="text-sm font-medium mb-2">Quantité</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Diminuer la quantité"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1 || isAdding}
                className="w-11 h-11 flex items-center justify-center border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <IconMinus className="w-4 h-4" />
              </button>
              <span
                className="w-8 text-center text-sm font-medium"
                aria-live="polite"
              >
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Augmenter la quantité"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= maxQuantity || isAdding}
                className="w-11 h-11 flex items-center justify-center border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <IconPlus className="w-4 h-4" />
              </button>
              {selectedSizes[0] && chosenVariant && (
                <span className="text-xs text-gray-500">
                  {chosenVariant.stock ?? 0} en stock
                </span>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <AddToCartBtn
              ctaText={isAdding ? "Ajout..." : "Ajouter au panier"}
              onClick={handleAddToCart}
              disabled={isAdding || totalStock === 0}
            />
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={isAdding || totalStock === 0}
              className="pl-6 pr-4 py-2 min-h-11 bg-black text-white rounded-full flex items-center gap-2 hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAdding ? "Traitement..." : "Acheter maintenant"}
              <IconArrowRight className="w-4 h-4" />
            </button>
          </div>
          {cartMessage && (
            <p
              role={cartMessage.type === "error" ? "alert" : "status"}
              aria-live={cartMessage.type === "error" ? "assertive" : "polite"}
              className={`mt-2 text-sm ${
                cartMessage.type === "error"
                  ? "text-red-600"
                  : "text-green-700"
              }`}
            >
              {cartMessage.text}
            </p>
          )}

          <div className="mt-3">
            <span className="text-sm text-gray-500">
              <b className="text-green-700 text-lg">{totalStock}</b> Produits
              restants
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-5">
            {extraSections.map((section, index) => {
              const IconComponent = section.Icon;
              return (
                <div key={index} className="flex items-center gap-2 mt-2">
                  <IconComponent className="w-4 h-4 text-gray-700" />
                  <p className="text-sm text-gray-600">{section.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <SectionHeading title="Description du produit" />
      <div className="px-4 sm:px-8 lg:px-16">
        <p className="text-gray-600 text-sm md:w-2/3 -mt-4">
          {product.description}
        </p>
      </div>
      <SectionHeading title="Avis des clients" />
      <div className="px-4 sm:px-8 lg:px-16 pb-10 grid grid-cols-1 lg:grid-cols-3 gap-8 -mt-2.5">
        <div className="lg:col-span-2">
          <ReviewList productId={product.id} refreshTrigger={reviewsRefresh} />
        </div>
        <div>
          <ReviewForm
            productId={product.id}
            onReviewSubmitted={() => setReviewsRefresh((n) => n + 1)}
          />
        </div>
      </div>
      <SectionHeading title="Produits Similaires" />
      <div className="px-4 sm:px-8 lg:px-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-2.5">
          {similarProducts.map((item) => (
            <ProductCard key={item.id} {...item} />
          ))}
          {!similarProducts.length && (
            <p className="text-gray-600">Aucun produit similaire pour le moment.</p>
          )}
        </div>
      </div>
      </main>
      <Footer content={(content as any)?.footer} />
    </>
  );
};

export default ProductDetails;
