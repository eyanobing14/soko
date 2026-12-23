import React from "react";
import { Link } from "react-router-dom";
import { IconArrowRight } from "@/components/ui/Icons";
import SearchForm from "@/components/ui/SearchForm";

function HeroSection() {
  return (
    <section data-hero className="noise-bg noise-bg--light noise-bg--hero -mt-[var(--header-height)] flex min-h-svh items-center px-4 pb-44 pt-[calc(var(--header-height)+2rem)] sm:px-8 sm:pb-48 sm:pt-[calc(var(--header-height)+2.5rem)] lg:px-16 lg:pb-56 lg:pt-[calc(var(--header-height)+3rem)]">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 text-center">
        <div className="flex w-full max-w-3xl flex-col gap-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-ink leading-tight tracking-tight">
            Profitez des{" "}
            <span className="text-brand-dark">meilleures offres</span>, dès
            maintenant !
          </h1>
          <p className="text-base font-light tracking-wide leading-6 text-gray-600 sm:leading-7">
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
