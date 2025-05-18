import React, { useCallback, useState } from "react";

export const colorSelector = {
  // Ajout des couleurs en français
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
};

const ColorsFilter = ({ colors }) => {
  const [appliedColors, setAppliedColors] = useState([]);
  const onClickDiv = useCallback(
    (item) => {
      if (appliedColors.indexOf(item) > -1) {
        setAppliedColors(appliedColors?.filter((color) => color !== item));
      } else {
        setAppliedColors([...appliedColors, item]);
      }
    },
    [appliedColors, setAppliedColors]
  );

  return (
    <div className="flex flex-col mb-4">
      <p className="text-[16px] text-gray-900 font-light mt-5 mb-5">Couleurs</p>
      <div className="flex flex-wrap justify-between px-2">
        {colors?.map((item) => {
          return (
            <div className="flex flex-col  mr-2">
              <div
                className="w-8 h-8 border border-gray-200 rounded-xl mr-4 cursor-pointer hover:scale-110"
                onClick={() => onClickDiv(item)}
                style={{ background: `${colorSelector[item]}` }}
              ></div>
              <p
                className="text-[12px] text-gray-400 font-light mb-2"
                style={{
                  color: `${appliedColors?.includes(item) ? "black" : ""}`,
                }}
              >
                {item}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ColorsFilter;
