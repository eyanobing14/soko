import React from "react";
import { colorSelector } from "@/components/Filters/ColorsFilter";

interface ProductColorsProps {
  colors: string[];
  selectedColor?: string;
  onSelect?: (color: string) => void;
}

const ProductColors = ({
  colors,
  selectedColor,
  onSelect,
}: ProductColorsProps) => {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      {colors?.map((color) => {
        const isSelected = selectedColor === color;
        return (
          <button
            key={color}
            type="button"
            aria-label={`Couleur ${color}`}
            aria-pressed={isSelected}
            title={color}
            onClick={() => onSelect?.(color)}
            className={`min-h-11 flex items-center gap-2 rounded-full border px-2 py-1 transition-colors cursor-pointer ${
              isSelected
                ? "border-black bg-gray-50"
                : "border-transparent hover:border-gray-300"
            }`}
          >
            <span
              className="w-5 h-5 rounded-full border border-gray-400"
              style={{ background: colorSelector[color] || "#ccc" }}
            />
            <span className="text-xs text-gray-700">{color}</span>
          </button>
        );
      })}
    </div>
  );
};

export default ProductColors;
