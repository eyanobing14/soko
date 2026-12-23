import React, { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import content from "@/data/content.json";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import Rating from "@/components/Rating/Rating";
import ProductColors from "./ProductColors";
import AddToCartBtn from "@/components/Boutons/AddToCart/AddToCartBtn";
import SvgCreditCard from "@/components/common/SvgCreditCard";
import SvgCloth from "@/components/common/SvgCloth";
import SvgShipping from "@/components/common/SvgShipping";
import SvgReturn from "@/components/common/SvgReturn";
import Footer from "@/components/Footer/Footer";
import SectionHeading from "@/components/Sections/SecrionHeading/SectionHeading";
import ProductCard from "@/components/pages/ProductlistPage/ProductCard";
import apiClient from "@/api/apiClient";
import { colorSelector } from "@/components/Filters/ColorsFilter";
import { useCart } from "@/hooks";
import ReviewList from "@/components/Reviews/ReviewList";
import ReviewForm from "@/components/Reviews/ReviewForm";
import type { Product } from "@/types";

const extraSections = [
  { Icon: SvgCreditCard, label: "Paiement sécurisé" },
  { Icon: SvgCloth, label: "Guide des tailles" },
  { Icon: SvgShipping, label: "Livraison gratuite" },
  { Icon: SvgReturn, label: "Retours gratuits" },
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
  const [product, setProduct] = useState<Product | null>(null);
  const [image, setImage] = useState<string>("");
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [cartMessage, setCartMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);
  const [reviewsRefresh, setReviewsRefresh] = useState(0);
  const { addItem } = useCart();

  useEffect(() => {
    if (!productId) return;
    apiClient
      .get(`/api/products?slug=${productId}`)
      .then((res) => {
        const data = res.data;
        const prod = Array.isArray(data) ? data[0] : data;
        setProduct(prod);
        if (prod?.resources?.length > 0) {
          setImage(prod.resources[0].url);
        }
      })
      .catch(() => setProduct(null));
  }, [productId]);

  useEffect(() => {
    apiClient
      .get("/api/products")
      .then((res) => {
        setAllProducts(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => setAllProducts([]));
  }, []);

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

  const totalStock = useMemo(() => {
    if (!product?.productVariants) return 0;
    return product.productVariants.reduce((sum, v) => sum + (v.stock || 0), 0);
  }, [product]);

  const breadcrumbLinks = [
    { title: "Shop", path: "/" },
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
    if (size) {
      const match = inStock.find((v) =>
        v.size
          ?.split(",")
          .map((s) => s.trim())
          .includes(size)
      );
      if (match) return match;
      return null;
    }
    return inStock[0] ?? null;
  }, [product, selectedSizes]);

  if (!product) {
    return <div className="p-8 text-center">Chargement...</div>;
  }

  const handleSizeClick = (size: string) => {
    setCartMessage(null);
    setSelectedSizes((prev) => (prev[0] === size ? [] : [size]));
  };

  const handleAddToCart = async () => {
    setCartMessage(null);
    if (sizesWithQuantities.length > 0 && !selectedSizes[0]) {
      setCartMessage({ text: "Sélectionnez une taille.", type: "error" });
      return;
    }
    if (!chosenVariant) {
      setCartMessage({
        text: "Ce produit est en rupture de stock.",
        type: "error",
      });
      return;
    }
    setIsAdding(true);
    try {
      await addItem(product, chosenVariant, 1);
      setCartMessage({ text: "Produit ajouté au panier.", type: "success" });
    } catch (err) {
      setCartMessage({
        text:
          err instanceof Error
            ? err.message
            : "Impossible d'ajouter ce produit au panier.",
        type: "error",
      });
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <>
      <div className="px-4 sm:px-8 lg:px-10 flex flex-col md:flex-row gap-6 py-5">
        <div className="w-full lg:w-1/2 md:w-[45%]">
          <div className="flex flex-col md:flex-row h-auto md:h-100">
            <div className="w-[100%] md:w-[30%] justify-center">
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
                      className="h-[90px] w-[70px] rounded-lg bg-cover bg-center hover:scale-105 hover:border-gray-600 hover:border-2"
                      alt=""
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="w-full md:w-[70%] h-72 md:h-full">
              {image ? (
                <img
                  src={image}
                  alt={product.name}
                  className="rounded-2xl overflow-hidden h-full w-full object-cover relative border-[0.5px] border-gray-200 cursor-pointer"
                />
              ) : (
                <div
                  className="rounded-2xl h-full w-full border-[0.5px] border-gray-200 bg-gray-100 flex items-center justify-center text-gray-500"
                  role="img"
                  aria-label={product.name}
                >
                  🛍️
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="w-full lg:w-1/2 md:w-[55%] px-2 md:px-6 lg:px-10">
          <div className="mb-2">
            <Breadcrumb links={breadcrumbLinks} />
          </div>
          <h3 className="text-3xl mt-[6px]">{product.name}</h3>
          <Rating rating={product.rating || 0} />
          <p className="text-2xl bold mb-2">${product.price}</p>

          <div className="mt-2">
            <div className="flex gap-2">
              <p className="text-sm font-medium">Sélectionnez une taille</p>
            </div>
            <div className="flex flex-wrap gap-4 mt-4">
              {sizesWithQuantities.map(({ size, quantity }) => (
                <div key={size} className="relative">
                  <button
                    type="button"
                    aria-pressed={selectedSizes.includes(size)}
                    aria-label={`Taille ${size}, ${quantity} en stock`}
                    className={`w-[60px] h-[30px] flex items-center justify-center border rounded-lg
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

          <div className="mt-2">
                          <p className="text-sm font-medium">Couleurs disponibles</p>
            <div className="flex pt-2">
              {colorQuantities.map((color, index) => (
                <div key={index} className="flex items-center mr-4">
                  <div
                    className="rounded-[50%] w-4 h-4 border border-gray-500"
                    style={{
                      background: colorSelector[color as keyof typeof colorSelector],
                    }}
                    title={color}
                    aria-label={`Couleur ${color}`}
                    role="img"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <AddToCartBtn
              ctaText={isAdding ? "Ajout..." : "Ajouter au panier"}
              onClick={handleAddToCart}
              disabled={isAdding || totalStock === 0}
            />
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
          </div>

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
                  <div className="size-4"><IconComponent /></div>
                  <p className="text-sm text-gray-600">{section.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <SectionHeading title="Description du produit" />
      <div className="px-4 sm:px-8 lg:px-16">
        <p className="text-gray-600 text-sm md:w-[70%] mt-[-16px]">
          {product.description}
        </p>
      </div>
      <SectionHeading title="Avis des clients" />
      <div className="px-4 sm:px-8 lg:px-16 pb-10 grid grid-cols-1 lg:grid-cols-3 gap-8 mt-[-10px]">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-[-10px]">
          {similarProducts.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.slug}`}
              className="block transition-all hover:opacity-95"
              onClick={() => {
                setImage(
                  item.resources?.[0]?.url || product.resources?.[0]?.url || ""
                );
                window.scrollTo(0, 0);
              }}
            >
              <ProductCard {...item} />
            </Link>
          ))}
          {!similarProducts.length && (
            <p className="text-gray-600">Aucun produit similaire pour le moment.</p>
          )}
        </div>
      </div>
      <Footer content={(content as any)?.footer} />
    </>
  );
};

export default ProductDetails;
