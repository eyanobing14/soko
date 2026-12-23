import React from "react";
import CtaBtn from "../../Boutons/ctabtn/CtaBtn";
import Hero from "../../../assets/img/Hero.png";

function CtaContainer() {
  return (
    <div className="mt-10 flex flex-col md:flex-row justify-between gap-6 px-4 sm:px-8 lg:px-16 py-8 items-center">
      <div className="w-full md:w-1/2 max-w-md">
        <img
          src={Hero}
          alt=""
          className="w-full h-auto bg-center bg-cover mt-4 items-center opacity"
        />
      </div>
      <p className="text-2xl sm:text-3xl lg:text-4xl font-light mb-0 md:mb-10 text-gray-900 text-center md:text-left tracking-[0.1px]">
        Bien plus qu’un magasin, nous sommes la solution à vos besoins !
      </p>
    </div>
  );
}

export default CtaContainer;
