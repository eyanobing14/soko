import React from "react";
import { Link } from "react-router-dom";
import Leftarrow from "../Boutons/LeftArrow/Leftarrow";
import "./Card.css";

interface CardProps {
  imagePath: string;
  title: string;
  description: string;
  to?: string;
}

function Card({ imagePath, title, description, to }: CardProps) {
  const content = (
    <>
      <div className="img rounded-3xl overflow-hidden h-80 w-full relative">
        <img
          src={imagePath}
          className="w-full h-full object-cover scale-0.5"
          alt={title}
        />
      </div>
      <div className="flex justify-between px-6 items-center w-full">
        <span
          className={
            to
              ? "lien text-gray-500 text-lg pb-1.5"
              : "text-gray-500 text-lg pb-1.5"
          }
        >
          {title}
        </span>
        {to && <Leftarrow className="arrw" />}
      </div>
      <p className="text-gray-500 px-6 font-light text-sm">{description}</p>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className="card card--interactive flex w-full flex-col items-start gap-2 rounded-3xl"
      >
        {content}
      </Link>
    );
  }

  return (
    <article className="card flex w-full flex-col items-start gap-2">
      {content}
    </article>
  );
}

export default Card;
