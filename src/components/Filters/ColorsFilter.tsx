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
      <p className="text-[16px] text-gray-900 font-light mt-5 mb-5">Couleurs</p>
      <div className="flex flex-wrap gap-2">
        {colors?.map((color) => (
          <div key={color} className="flex flex-col items-center mb-2">
            <div
              className={`w-6 h-6 border rounded-full cursor-pointer hover:scale-110 transition-all
                ${
                  selectedColors.includes(color)
                    ? "border-2 border-black"
                    : "border-gray-200"
                }`}
              onClick={() => handleColorClick(color)}
              style={{ background: colorSelector[color] || "#ccc" }}
              title={color}
            />
            <p
              className={`text-[10px] mt-1 ${
                selectedColors.includes(color) ? "text-black" : "text-gray-500"
              }`}
            >
              {color}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ColorsFilter;
