import React from "react";
import CtaBtn from "../../Boutons/ctabtn/CtaBtn";

function CtaContainer() {
  return (
    <div className="flex flex-col bg-gray-00 mt-10  justify-between gap-6 px-16 py-8 items-center ">
      <p className="text-6xl font-light space-x-0.5 mb-10 text-gray-900 text tracking-[-0.2px]">
        Bien plus qu’un magasin, nous sommes la solution à vos bésoins !
      </p>
      <CtaBtn ctaText={"Découvrez Notre boutique"} />
    </div>
  );
}

export default CtaContainer;
