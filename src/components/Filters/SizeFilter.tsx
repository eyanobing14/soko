import React, { useCallback } from "react";

interface SizeFilterProps {
  sizes?: string[];
  selectedSizes?: string[];
  onChange?: (sizes: string[]) => void;
  hideTitle?: boolean;
}

const SizeFilter = ({
  sizes = [],
  selectedSizes = [],
  onChange,
  hideTitle = false,
}: SizeFilterProps) => {
  const handleSizeClick = useCallback(
    (size: string) => {
      const newSelection = selectedSizes.includes(size)
        ? selectedSizes.filter((s) => s !== size)
        : [...selectedSizes, size];
      onChange?.(newSelection);
    },
    [selectedSizes, onChange]
  );

  if (!sizes.length) return null;

  return (
    <div className={`flex flex-col ${hideTitle ? "" : "mb-4"}`}>
      {!hideTitle && (
        <p className="text-base text-gray-900 font-light mt-5 mb-5">
          Tailles
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <div key={size} className="relative">
            <button
              type="button"
              className={`inline-flex min-h-11 min-w-11 items-center justify-center px-3 py-1 text-sm rounded-lg transition-colors
                ${
                  selectedSizes.includes(size)
                    ? "bg-black text-white"
                    : "bg-white text-gray-500 hover:bg-gray-100 border border-gray-300"
                }`}
              onClick={() => handleSizeClick(size)}
            >
              {size}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SizeFilter;
