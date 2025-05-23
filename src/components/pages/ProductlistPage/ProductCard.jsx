import React from "react";
import SvgFavourite from "../../common/SvgFavourite";
import { Link } from "react-router-dom";
import { colorSelector } from "../../Filters/ColorsFilter"; // pour afficher la couleur

function ProductCard({
  id,
  name,
  slug,
  color, // <-- Ajoute le slug ici
  description,
  price,
  discount,
  rating,
  brand,
  thumbnail,
}) {
  return (
    <div className="card flex flex-col gap-2 items-start w-full  ">
      <div className="img rounded-3xl overflow-hidden h-80  w-full relative border-[0.5px] border-gray-300">
        <Link to={`/product/${slug}`}>
          {/* Utilise le slug dans l'URL */}
          <img
            src={thumbnail}
            className="w-full h-full object-cover"
            alt={name}
          />
        </Link>
        <button
          onClick={() => console.log("bonjour")}
          className="absolute top-2 right-2"
        >
          <SvgFavourite />
        </button>
      </div>
      <div className="flex justify-between gap-1 px-4  w-full">
        <div className="flex flex-col">
          <span className="text-gray-700 text-[14px] tracking-[-0.1px] ">
            {name}
          </span>
          <div className="flex items-start justify-between  mt-1">
            <span className="text-gray-500 text-xs">{brand}</span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <p className="text-gray-600 font-semibold ">${price}</p>
          <div className="flex items-center gap-1">
            <span className="text-gray-700 text-xs">{rating}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-3 h-3 text-yellow-400"
            >
              <path
                fillRule="evenodd"
                d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>
      {/* Indicateur de couleur si présent */}
      {color && color.length > 0 && (
        <div className="flex items-center mt-[-4px] px-4">
          <span className="text-xs text-gray-500 mr-2">Couleur :</span>
          <span
            className="inline-block w-4 h-4 rounded-full border border-gray-400"
            style={{ background: colorSelector[color[0]] }}
            title={color[0]}
          ></span>
          <span className="ml-2 text-xs text-gray-500">{color[0]}</span>
        </div>
      )}
    </div>
  );
}

export default ProductCard;
