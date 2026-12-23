import React from "react";
import { Link } from "react-router-dom";
import { IconArrowRight } from "@/components/ui/Icons";
import SearchForm from "@/components/ui/SearchForm";

function HeroSection() {
  return (
    <section className="px-4 sm:px-8 lg:px-16 py-12 sm:py-16 lg:py-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        <div className="flex max-w-3xl flex-col gap-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-700 leading-tight tracking-tight">
            Profitez des{" "}
            <span className="text-brand-dark">meilleures offres</span>, dès
            maintenant !
          </h1>
          <p className="text-gray-500 text-base font-light tracking-wide leading-6 sm:leading-7">
            Découvrez une large gamme de produits de qualité à des prix
            imbattables. Livraison rapide et service client exceptionnel.
          </p>
        </div>
        <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
          <SearchForm className="sm:flex-1" />
          <Link
            to="/men"
            className="btn-pill btn-pill-primary relative h-14 w-full shrink-0 justify-center whitespace-nowrap px-14 transition-all duration-200 active:scale-[0.98] sm:w-auto"
          >
            <span className="btn-pill-icon">
              <IconArrowRight className="w-4 h-4" />
            </span>
            Commander Maintenant
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
