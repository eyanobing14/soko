import React from "react";

export const colorSelector: Record<string, string> = {
  Noir: "#252525",
  Blanc: "#FFFFFF",
  Violet: "#8434E1",
  Gris: "#808080",
  "Gris clair": "#D3D3D3",
  Bleu: "#0000FF",
  Rouge: "#FF0000",
  Orange: "#FFA500",
  Marine: "#000080",
  Jaune: "#FFFF00",
  Rose: "#FFC0CB",
  Vert: "#008000",
  Beige: "#F5F5DC",
  Crème: "#FFFDD0",
  Marron: "#964B00",
  Chocolat: "#7B3F00",
  Camel: "#C4A484",
  "Bleu clair": "#ADD8E6",
  Kaki: "#6B8E23",
  "Vert olive": "#808000",
  Bordeaux: "#800020",
  Corail: "#FF7F50",
  Turquoise: "#40E0D0",
  "Bleu marine": "#000080",
  Taupe: "#483C32",
  Écru: "#F4F1DE",
  Sable: "#C2B280",
  Ocre: "#CC7722",
};

interface ColorsFilterProps {
  colors: string[];
  selectedColors?: string[];
  onChange?: (colors: string[]) => void;
}

const ColorsFilter = ({ colors, selectedColors = [], onChange }: ColorsFilterProps) => {
  const handleColorClick = (color: string) => {
    const newSelection = selectedColors.includes(color)
      ? selectedColors.filter((c) => c !== color)
      : [...selectedColors, color];
    onChange?.(newSelection);
  };

  return (
    <div className="flex flex-col mb-4">
      <p className="text-base text-gray-900 font-light mt-5 mb-5">Couleurs</p>
      <div
        className="flex flex-wrap gap-1"
        role="group"
        aria-label="Filtrer par couleur"
      >
        {colors?.map((color) => {
          const isSelected = selectedColors.includes(color);
          return (
            <button
              key={color}
              type="button"
              aria-pressed={isSelected}
              title={color}
              onClick={() => handleColorClick(color)}
              className="flex min-h-11 min-w-11 flex-col items-center justify-start gap-1 rounded-lg px-1 py-1 text-center transition-colors hover:bg-gray-50"
            >
              <span
                aria-hidden="true"
                className={`h-6 w-6 shrink-0 rounded-full border ${
                  isSelected ? "border-2 border-black" : "border-gray-300"
                }`}
                style={{ background: colorSelector[color] || "#ccc" }}
              />
              <span
                className={`text-xs leading-tight ${
                  isSelected ? "font-medium text-black" : "text-gray-500"
                }`}
              >
                {color}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ColorsFilter;
