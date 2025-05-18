import React from "react";
import Leftarrow from "../Boutons/LeftArrow/Leftarrow";
import "./Card.css";

function Card({ imagePath, title, description }) {
  // Corrected props destructuring
  return (
    <div className="card flex flex-col gap-2 items-start w-full ">
      <div className="img rounded-3xl overflow-hidden h-80  w-full relative border-[0.5px] border-gray-300">
        <img
          src={imagePath}
          className="w-full h-full object-cover"
          alt={title}
        />
      </div>
      <div className="flex justify-between px-6 items-center w-full">
        <div>
          <a
            href="#"
            className="lien text-gray-900 text-lg font-light pb-1.5 tracking-[-0.6px]"
          >
            {title}
          </a>
        </div>
        <Leftarrow className="arrw" />
      </div>
      <p className="text-gray-500 px-6 font-light text-[14px] tracking-[0.12px]">
        {description}
      </p>
    </div>
  );
}

export default Card;
