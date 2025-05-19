import React from "react";
import SvgFavourite from "../../common/SvgFavourite";
import { Link } from "react-router-dom";

function ProductCard({
  id,
  title,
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
        <Link to={`/product/${id}`}>
          {" "}
          <img
            src={thumbnail}
            className="w-full h-full object-cover"
            alt={title}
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
        <div>
          <a
            href="#"
            className="lie text-gray-900   text-[14px] tracking-[-0.1px]"
          >
            {title}
          </a>
        </div>
        <div>
          <p className="text-gray-700 ">${price}</p>
        </div>
      </div>
      {description && (
        <p className="text-gray-500 mt-[-8px] px-4 font-light text-[12px] tracking-[0.12px]">
          {brand}
        </p>
      )}
    </div>
  );
}

export default ProductCard;
