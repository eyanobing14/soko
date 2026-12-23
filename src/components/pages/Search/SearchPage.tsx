import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import apiClient from "@/api/apiClient";
import Footer from "@/components/Footer/Footer";
import ProductCard from "@/components/pages/ProductlistPage/ProductCard";
import type { Product } from "@/types";

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (query && query.trim().length >= 2) {
      setIsLoading(true);
      setHasSearched(true);
      apiClient
        .get(`/api/products/search`, { params: { q: query } })
        .then((res) => setResults(res.data))
        .catch(() => setResults([]))
        .finally(() => setIsLoading(false));
    } else {
      setResults([]);
      setHasSearched(false);
    }
  }, [query]);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 px-4 sm:px-8 lg:px-16 py-10">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-light text-gray-900 mb-2">
            Recherche
          </h1>
          <p className="text-gray-600 mb-6">
            Trouvez un produit par son nom ou sa marque.
          </p>
          {query && (
            <p className="text-gray-600 mb-8" role="status" aria-live="polite">
              {isLoading
                ? "Recherche en cours..."
                : `${results.length} résultat${results.length !== 1 ? "s" : ""} pour "${query}"`}
            </p>
          )}

          {!query && !hasSearched && (
            <div className="text-center py-16 border border-dashed border-gray-300 rounded-2xl">
              <p className="text-gray-600 text-lg">
                Utilisez la barre de recherche pour trouver des produits.
              </p>
            </div>
          )}

          {query && !isLoading && results.length === 0 && hasSearched && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg mb-2">
                Aucun résultat pour "{query}"
              </p>
              <p className="text-gray-600 text-sm mb-6">
                Essayez avec d'autres mots-clés ou parcourez la boutique.
              </p>
              <Link
                to="/"
                className="inline-block px-6 py-3 bg-black text-white rounded-3xl hover:bg-gray-800"
              >
                Retour à la boutique
              </Link>
            </div>
          )}

          {!isLoading && results.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  className="block transition-all hover:opacity-95"
                >
                  <ProductCard {...product} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default SearchPage;
