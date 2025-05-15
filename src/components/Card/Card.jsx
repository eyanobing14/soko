import React from "react";
import Jeans from "../../assets/img/jeans.jpg"; // Adjust the path if necessary
import Leftarrow from "../Boutons/LeftArrow/Leftarrow";
import "./Card.css"; // Adjust the path if necessary

function Card() {
  return (
    <div className="flex flex-col gap-2 items-start w-1/4 ">
      <div className="flex  justify-between mb-2 px-6 items-center w-full">
        <div>
          <a
            href="#"
            className=" lien text-gray-500 text-lg uppercase  pb-1.5 "
          >
            Jeans
          </a>
        </div>
        <Leftarrow className="" />
      </div>
      <div className="rounded-3xl overflow-hidden h-80 w-full shadow-custom">
        <img
          src={Jeans}
          className="w-full h-full object-cover scale-0.5"
          alt="Jeans"
        />
      </div>
    </div>
  );
}

export default Card;
