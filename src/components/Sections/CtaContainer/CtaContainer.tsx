import React from "react";
import CtaBtn from "../../Boutons/ctabtn/CtaBtn";
import Hero from "../../../assets/img/Hero.png";

function CtaContainer() {
  return (
    <div className="flex  bg-gray-00 mt-10  justify-between gap-6 px-16 py-8 items-center ">
      <div className="w-120">
        {" "}
        <img
          src={Hero}
          alt=""
          className="bg-center h-[80%] bg-cover mt-4 items-center opacity"
        />
      </div>
      <p className="text-4xl font-light  mb-10 text-gray-900 text tracking-[0.1px]">
        Bien plus qu’un magasin, nous sommes la solution à vos bésoins !
      </p>
    </div>
  );
}

export default CtaContainer;
