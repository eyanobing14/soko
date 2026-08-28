import React from "react";
import type { CategoryType } from "@/types";

interface CategoriesProps {
  types: CategoryType[];
  selectedCategories?: string[];
  onChange?: (categories: string[]) => void;
}

const Categories = ({ types, selectedCategories = [], onChange }: CategoriesProps) => {
  const handleChange = (typeId: string) => {
    const newSelection = selectedCategories.includes(typeId)
      ? selectedCategories.filter((id) => id !== typeId)
      : [...selectedCategories, typeId];
    onChange?.(newSelection);
  };

  return (
    <div>
      {types?.map((type) => (
        <div key={type.id} className="flex items-center p-1">
          <input
            type="checkbox"
            id={type.id}
            checked={selectedCategories.includes(type.id)}
            onChange={() => handleChange(type.id)}
            className="border rounded-xl w-4 h-4 accent-black text-black"
          />
          <label htmlFor={type.id} className="px-2 text-[14px] text-gray-600">
            {type.name}
          </label>
        </div>
      ))}
    </div>
  );
};

export default Categories;
