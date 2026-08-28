import React from "react";
import { colorSelector } from "@/components/Filters/ColorsFilter";

interface ProductColorsProps {
  colors: string[];
}

const ProductColors = ({ colors }: ProductColorsProps) => {
  return (
    <div className="flex pt-2">
      {colors?.map((color, index) => (
        <div
          key={index}
          className="rounded-[50%] w-4 h-4 mx-2 border border-gray-500 cursor-pointer hover:scale-110"
          style={{ background: colorSelector[color] || "#ccc" }}
        />
      ))}
    </div>
  );
};

export default ProductColors;
