import React, { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import content from "../../../data/content.json";
import Breadcrumb from "../../Breadcrumb/Breadcrumb.jsx";
import Rating from "../../Rating/Rating.jsx";
import ProductColors from "./ProductColors.jsx";
import AddToCartBtn from "../../Boutons/AddToCart/AddToCartBtn.jsx";
import SvgCreditCard from "../../common/SvgCreditCard.jsx";
import SvgCloth from "../../common/SvgCloth.jsx";
import SvgShipping from "../../common/SvgShipping.jsx";
import SvgReturn from "../../common/SvgReturn.jsx";
import Footer from "../../Footer/Footer.jsx";
import SectionHeading from "../../Sections/SecrionHeading/SectionHeading.jsx";
import ProductCard from "../ProductlistPage/ProductCard";
import axios from "axios";
import { API_BASE_URL, API_URLS } from "../../../api/constant";
import { colorSelector } from "../../Filters/ColorsFilter";

const extraSections = [
  { Icon: SvgCreditCard, label: "Paiement sécurisé" },
  { Icon: SvgCloth, label: "Size & Fit" },
  { Icon: SvgShipping, label: "Free shipping" },
  { Icon: SvgReturn, label: "Free Shipping & Returns" },
];

const ProductDetails = () => {
  const { productId } = useParams(); // productId est le slug ici
  const [product, setProduct] = useState(null);
  const [image, setImage] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedSizes, setSelectedSizes] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}${API_URLS.GET_PRODUCTS}?slug=${productId}`)
      .then((res) => {
        const prod = Array.isArray(res.data) ? res.data[0] : res.data;
        setProduct(prod);
        // Pour compatibilité, utilise productResources ou images
        if (prod?.productResources?.length > 0) {
          const primary =
            prod.productResources.find((r) => r.isPrimary) ||
            prod.productResources[0];
          setImage(primary.url);
        } else if (prod?.images?.length > 0) {
          setImage(prod.images[0]);
        } else {
          setImage(prod?.thumbnail);
        }
      })
      .catch(() => setProduct(null));
  }, [productId]);

  // Fetch all products from backend for similar products
  useEffect(() => {
    axios
      .get(`${API_BASE_URL}${API_URLS.GET_PRODUCTS}`)
      .then((res) => {
        setAllProducts(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => setAllProducts([]));
  }, []);

  // Trouver la catégorie et le type depuis le backend (noms déjà dans le produit)
  const categoryName = product?.categoryName || "";
  const categoryTypeName = product?.categoryTypeName || "";

  // Trouver la liste des couleurs valides depuis content.json pour cette catégorie
  const categoryContent = useMemo(() => {
    if (!product?.categoryName) return null;
    return content.categories?.find(
      (cat) => cat.name?.toLowerCase() === product.categoryName?.toLowerCase()
    );
  }, [product]);

  // Couleurs valides (intersection entre backend et content.json) + quantité par couleur
  const colorQuantities = useMemo(() => {
    if (!product?.variants || !categoryContent?.meta_data?.colors) return [];
    const colors = new Set();
    product.variants.forEach((v) => {
      if (
        v.color &&
        categoryContent.meta_data.colors.includes(v.color) &&
        colorSelector[v.color]
      ) {
        colors.add(v.color);
      }
    });
    return Array.from(colors);
  }, [product, categoryContent]);

  // Tailles valides (intersection entre backend et content.json)
  const validSizes = useMemo(() => {
    if (!product?.variants || !categoryContent?.meta_data?.sizes) return [];
    // Récupère toutes les tailles des variants, unique
    let backendSizes = [
      ...new Set(product.variants.map((v) => v.size).filter(Boolean)),
    ];
    // Si une taille est un string long (ex: "MLXL"), on le découpe en caractères
    backendSizes = backendSizes.flatMap((s) =>
      typeof s === "string" &&
      s.length > 1 &&
      !categoryContent.meta_data.sizes.includes(s)
        ? s.split("")
        : [s]
    );
    // Filtre pour ne garder que celles présentes dans content.json
    return backendSizes.filter((s) =>
      categoryContent.meta_data.sizes.includes(s)
    );
  }, [product, categoryContent]);

  // Tailles et leurs quantités depuis les variants
  const sizesWithQuantities = useMemo(() => {
    if (!product?.variants || !categoryContent?.meta_data?.sizes) return [];

    const sizeMap = {};
    product.variants.forEach((variant) => {
      if (variant.size && variant.stockQuantity) {
        const sizes = variant.size.split(",").map((s) => s.trim());
        sizes.forEach((size) => {
          if (categoryContent.meta_data.sizes.includes(size)) {
            sizeMap[size] = (sizeMap[size] || 0) + variant.stockQuantity;
          }
        });
      }
    });

    return Object.entries(sizeMap)
      .map(([size, quantity]) => ({ size, quantity }))
      .sort((a, b) => a.size.localeCompare(b.size));
  }, [product, categoryContent]);

  // Stock total
  const totalStock = useMemo(() => {
    if (!product?.variants) return 0;
    return product.variants.reduce((sum, v) => sum + (v.stockQuantity || 0), 0);
  }, [product]);

  // Breadcrumb : Shop > Catégorie > Type > Produit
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
    { title: product?.name || product?.title || "", path: "#" },
  ];

  // Produits similaires : même categoryTypeId dans les produits du backend
  const similarProducts = useMemo(() => {
    if (!product || !product.categoryTypeId) return [];
    return allProducts
      .filter(
        (p) =>
          p.categoryTypeId === product.categoryTypeId && p.id !== product.id
      )
      .slice(0, 3);
  }, [allProducts, product]);

  if (!product) {
    return <div className="p-8 text-center">Chargement...</div>;
  }

  // Modifie le gestionnaire de tailles pour permettre une sélection illimitée
  const handleSizeClick = (size) => {
    setSelectedSizes((prev) => {
      if (prev.includes(size)) {
        return prev.filter((s) => s !== size);
      }
      return [...prev, size];
    });
  };

  return (
    <>
      <div className="px-10 flex flex-col md:flex-row py-5">
        <div className="w-[100%] lg:w-[50%] md:w-[40%]">
          {/* Image */}
          <div className="flex flex-col  md:flex-row h-100">
            <div className="w-[100%] md:w-[30%] justify-center">
              {/* StackImage */}
              <div className="flex flex-row md:flex-col justify-center h-full">
                {product?.productResources?.map((item, index) => (
                  <button className="rounded-lg w-fit p-2 mb-2" key={index}>
                    <img
                      src={item.url}
                      className="h-[90px] w-[70px] rounded-lg bg-cover bg-center hover:scale-105 hover:border-gray-600 hover:border-2"
                      alt={"sample-" + index}
                      onClick={() => setImage(item.url)}
                    />
                  </button>
                ))}
                {/* fallback for images array */}
                {(!product?.productResources ||
                  product?.productResources.length === 0) &&
                  product?.images?.map((item, index) => (
                    <button className="rounded-lg w-fit p-2 mb-2" key={index}>
                      <img
                        src={item}
                        className="h-[80px] w-[70px] rounded-lg bg-cover bg-center hover:scale-105 hover:border-gray-600 hover:border-2"
                        alt={"sample-" + index}
                        onClick={() => setImage(item)}
                      />
                    </button>
                  ))}
              </div>
            </div>
            <div className="w-[70%] h-full">
              <img
                src={image}
                alt={product?.name || product?.title}
                className="rounded-2xl overflow-hidden h-full w-full object-cover  relative border-[0.5px] border-gray-200 cursor-pointer"
              />
            </div>
          </div>
        </div>
        <div className="w-[60%] px-10">
          {/* Product Details */}
          <div className="mb-2">
            <Breadcrumb links={breadcrumbLinks} />
          </div>
          <h3 className="text-3xl mt-[6px]">
            {product?.name || product?.title}
          </h3>
          <Rating rating={product?.rating} />
          {/* Price Tag */}
          <p className="text-2xl bold mb-2">${product?.price}</p>

          <div className="mt-2">
            <div className="flex gap-2">
              <p className="text-sm bold">Selectionnez une taille</p>
              <Link
                className="text-sm text-gray-500 hover:text-gray-900"
                to="#"
              >
                {" Guide ->"}
              </Link>
            </div>
            <div className="flex flex-wrap gap-4 mt-4">
              {sizesWithQuantities.map(({ size, quantity }) => (
                <div key={size} className="relative">
                  <button
                    className={`w-[60px] h-[30px] flex items-center justify-center border rounded-lg
                      ${
                        selectedSizes.includes(size)
                          ? "bg-black text-white border-black"
                          : "bg-white text-gray-500 hover:bg-gray-100 border-gray-300"
                      } 
                    transition-all ${
                      quantity === 0 ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    onClick={() => quantity > 0 && handleSizeClick(size)}
                    disabled={quantity === 0}
                  >
                    {size}
                  </button>
                  <span
                    className={`absolute -top-2 -right-2 text-xs rounded-full w-5 h-5 flex items-center justify-center
                    ${
                      quantity === 0
                        ? "bg-red-100 text-red-600"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {/* Couleurs section - retiré les onClick et les states de sélection */}
          <div className="mt-2">
            <p className="text-sm bold">Couleurs Disponibles</p>
            <div className="flex pt-2">
              {colorQuantities.map((color, index) => (
                <div key={index} className="flex items-center mr-4">
                  <div
                    className="rounded-[50%] w-4 h-4 border border-gray-500"
                    style={{ background: colorSelector[color] }}
                    title={color}
                  ></div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <AddToCartBtn ctaText="Ajouter au panier" />
          </div>
          <div className="mt-3">
            <span className="text-sm text-gray-500">
              <b className="text-green-700 text-lg">{totalStock}</b> Produits
              restants
            </span>
          </div>
          {/*  */}
          <div className="grid grid-cols-2 gap-2 mt-5">
            {extraSections?.map((section, index) => {
              const IconComponent = section.Icon;
              return (
                <div key={index} className="flex items-center gap-2 mt-2">
                  <IconComponent className="size-4" />
                  <p className="text-sm text-gray-600">{section.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <SectionHeading title="Description du produit" />
      <div className="px-16">
        <p className="text-gray-600 text-sm  md:w-[70%] mt-[-16px]">
          {product?.description}
        </p>
      </div>
      <SectionHeading title="Produits Similaires" />
      <div className="px-16 pb-8">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mt-[-10px]">
          {similarProducts?.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.slug}`}
              className="block transition-all hover:opacity-95"
              onClick={() => {
                setImage(item.images?.[0] ?? item.thumbnail);
                window.scrollTo(0, 0);
              }}
            >
              <ProductCard {...item} className="h-full" />
            </Link>
          ))}
          {!similarProducts?.length && <p>Pas de produits Similaires</p>}
        </div>
      </div>
      <Footer content={content?.footer} />
    </>
  );
};

export default ProductDetails;
