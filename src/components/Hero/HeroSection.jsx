import React from "react";
import HeroImg from "../../assets/img/Hero.png"; // Import your image here

function HeroSection() {
  return (
    <div className="grid grid-cols-2 items-center   gap-4 px-16 ">
      <div className=" flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <h1 className="text-6xl font-light text-gray-7900  leading-14 tracking-[-1px] ">
            Profitez des{" "}
            <span className="text-gray-400">meilleures offres</span>, dès
            maintenant!
          </h1>
          <p className="text-gray-500 text-[16px] font-light tracking-[0.4px] leading-6">
            Découvrez une large gamme de produits de qualité à des prix
            imbattables. Livraison rapide et service client exceptionnel.
          </p>
        </div>
        <div>
          <button className="pl-2 pr-6 py-2 border-[2px] border-gray-300 text-gray-700 rounded-3xl flex items-center gap-2 hover:border-pink-700 active:border-pink-700 tracking-[0.4px]">
            <div className="h-7 w-7 flex items-center justify-center rounded-full bg-gray-900 hover:bg-gray-600 ">
              {/* Placeholder for SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="#fff"
                class="size-5"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </div>
            Commander Maintenant
          </button>
        </div>
      </div>
      <div>
        <img src={HeroImg} alt="Hero" className="w-full h-auto" />
      </div>
    </div>
  );
}

export default HeroSection;
