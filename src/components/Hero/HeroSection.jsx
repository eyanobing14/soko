import React from "react";
import HeroImg from "../../assets/img/Hero.png"; // Import your image here

function HeroSection() {
  return (
    <div className="grid grid-cols-2 items-center   gap-4 px-16 ">
      <div className=" flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <h1 className="text-6xl font-semibold text-gray-600  leading-14">
            Profitez des <span className="text-red-400">meilleures offres</span>
            , dès maintenant!
          </h1>
          <p className="text-gray-700 text-lg font-light tracking-[0.2px]">
            Découvrez une large gamme de produits de qualité à des prix
            imbattables. Livraison rapide et service client exceptionnel.
          </p>
        </div>
        <div>
          <button className="pl-2 pr-6 py-2 border-2 border-gray-300 text-gray-700 rounded-3xl flex items-center gap-2 hover:border-gray-800 active:border-gray-800">
            <div className="h-7 w-7 flex items-center justify-center rounded-full bg-gray-700">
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
