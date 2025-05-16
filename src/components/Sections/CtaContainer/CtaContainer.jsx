import React from "react";
import CtaBtn from "../../Boutons/ctabtn/CtaBtn";

function CtaContainer() {
  return (
    <div className="flex flex-col bg-gray-100 mt-20 justify-between gap-6 px-16 py-8 items-center ">
      <p className="text-6xl font-semibold space-x-0.5 text-gray-400 text-center tracking-[-1.6px]">
        Bien plus qu’un magasin, nous sommes la solution à vos bésoins !
      </p>
      <CtaBtn ctaText={"Découvrez Notre boutique"} />
    </div>
  );
}

export default CtaContainer;
