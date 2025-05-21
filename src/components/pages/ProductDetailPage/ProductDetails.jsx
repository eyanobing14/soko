import React, { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import content from "../../../data/content.json";
import Breadcrumb from "../../Breadcrumb/Breadcrumb.jsx";
import Rating from "../../Rating/Rating.jsx";
import SizeFilter from "../../Filters/SizeFilter.jsx";
import ProductColors from "./ProductColors.jsx";
import AddToCartBtn from "../../Boutons/AddToCart/AddToCartBtn.jsx";
import SvgCreditCard from "../../common/SvgCreditCard.jsx";
import SvgCloth from "../../common/SvgCloth.jsx";
import SvgShipping from "../../common/SvgShipping.jsx";
import SvgReturn from "../../common/SvgReturn.jsx";
import Footer from "../../Footer/Footer.jsx";

import SectionHeading from "../../Sections/SecrionHeading/SectionHeading.jsx";
import ProductCard from "../ProductlistPage/ProductCard";

const extraSections = [
  {
    Icon: SvgCreditCard, // Majuscule pour le composant
    label: "Paiement sécurisé",
  },
  {
    Icon: SvgCloth, // Majuscule pour le composant
    label: "Size & Fit",
  },
  {
    Icon: SvgShipping,
    label: "Free shipping",
  },
  {
    Icon: SvgReturn,
    label: "Free Shipping & Returns",
  },
];

const ProductDetails = () => {
  const { productId } = useParams();
  const product = content.products.find(
    (p) => String(p.id) === String(productId)
  );
  const [image, setImage] = useState(product?.images[0] ?? product?.thumbnail);

  const productListItems = useMemo(() => {
    return content?.products?.filter((item) => item?.id === product?.id);
  }, [product]);

  const productCategory = useMemo(() => {
    return content.categories?.find(
      (category) => category?.id === product?.category_id
    );
  }, [product]);

  const breadcrumbLinks = [
    { title: "Shop", path: "/" },
    {
      title: productCategory?.name || "",
      path: productCategory?.path || "/",
    },
    { title: product?.title || "", path: "#" },
  ];

  // Correction du filtrage des produits similaires
  const similarProducts = useMemo(() => {
    return content.products
      ?.filter(
        (p) =>
          p.category_id === product?.category_id && // Même catégorie
          p.id === product?.id && // Même type
          p.id !== product?.id // Exclure le produit actuel
      )
      .slice(0, 3); // Limiter à 3 produits
  }, [product]);

  return (
    <>
      <div className="px-10 flex flex-col md:flex-row py-5">
        <div className="w-[100%] lg:w-[50%] md:w-[40%]">
          {/* Image */}
          <div className="flex flex-col  md:flex-row h-100">
            <div className="w-[100%] md:w-[30%] justify-center">
              {/* StackImage */}
              <div className="flex flex-row md:flex-col justify-center h-full">
                {product?.images?.map((item, index) => (
                  <button className="rounded-lg w-fit p-2 mb-2">
                    <img
                      src={item}
                      className="h-[80px] w-[70px] rounded-lg bg-cover bg-center hover:scale-105 hover:border-gray-600 hover:border-2"
                      alt={"sample-" + index}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="w-[70%] h-full">
              <img
                src={image}
                alt={product?.title}
                className="rounded-2xl overflow-hidden h-full w-full object-cover  relative border-[0.5px] border-gray-200 cursor-pointer"
              />
            </div>
          </div>
        </div>
        <div className="w-[60%] px-10">
          {/* Product Details */}
          <div className="mb-2">
            {" "}
            <Breadcrumb links={breadcrumbLinks} />
          </div>
          <h3 className="text-3xl mt-[6px]">{product?.title}</h3>
          <Rating rating={product?.rating} />
          {/* Price Tag */}
          <p className="text-2xl bold py">${product?.price}</p>
          <div className="flex flex-col ">
            <div className="flex gap-2">
              <p className="text-sm bold">Select Size</p>
              <Link
                className="text-sm text-gray-500 hover:text-gray-900"
                to={"https://en.wikipedia.org/wiki/Clothing_sizes"}
                target="_blank"
              >
                {"Size Guide ->"}
              </Link>
            </div>
          </div>
          <div className="mt-5">
            <SizeFilter sizes={product?.size} hidleTitle />
          </div>
          <div>
            <p className="text-lg bold">Couleurs Disponibles</p>
            <ProductColors colors={product?.color} />
          </div>
          <div className="mt-4">
            <AddToCartBtn ctaText="Ajouter au panier" />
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
              to={`/product/${item.id}`}
              className="block transition-all hover:opacity-95"
              onClick={() => {
                // Mettre à jour l'image et le produit quand on clique
                setImage(item.images[0] ?? item.thumbnail);
                window.scrollTo(0, 0);
              }}
            >
              <ProductCard {...item} className="h-full" />
            </Link>
          ))}
          {!similarProducts?.length && <p>Pas de aproduits Similaires</p>}
        </div>
      </div>
      <Footer content={content?.footer} />
    </>
  );
};

export default ProductDetails;
