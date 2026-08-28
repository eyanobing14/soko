import React from "react";
import Leftarrow from "../Boutons/LeftArrow/Leftarrow";
import "./Card.css";

interface CardProps {
  imagePath: string;
  title: string;
  description: string;
}

function Card({ imagePath, title, description }: CardProps) {
  return (
    <div className="card flex flex-col gap-2 items-start">
      <div className="img rounded-3xl overflow-hidden h-80 w-full relative">
        <img
          src={imagePath}
          className="w-full h-full object-cover scale-0.5"
          alt={title}
        />
      </div>
      <div className="flex justify-between px-6 items-center w-full">
        <div>
          <a href="#" className="lien text-gray-500 text-lg pb-1.5">
            {title}
          </a>
        </div>
        <Leftarrow className="arrw" />
      </div>
      <p className="text-gray-500 px-6 font-light text-[14px]">{description}</p>
    </div>
  );
}

export default Card;
