import React from "react";

function HeroSection() {
  return (
    <section className="px-4 sm:px-8 lg:px-16 py-12 sm:py-16 lg:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-700 leading-tight tracking-[-1px]">
            Profitez des{" "}
            <span className="text-rose-400">meilleures offres</span>, dès
            maintenant !
          </h1>
          <p className="text-gray-500 text-base sm:text-[16px] font-light tracking-[0.4px] leading-6 sm:leading-7">
            Découvrez une large gamme de produits de qualité à des prix
            imbattables. Livraison rapide et service client exceptionnel.
          </p>
        </div>
        <div>
          <button className="pl-2 pr-6 py-2 border-[2px] border-gray-300 text-gray-700 rounded-3xl flex items-center gap-2 hover:border-pink-700 active:border-pink-700 tracking-[0.4px]">
            <div className="h-7 w-7 flex items-center justify-center rounded-full bg-gray-900 hover:bg-gray-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="#fff"
                className="size-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </div>
            Commander Maintenant
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
