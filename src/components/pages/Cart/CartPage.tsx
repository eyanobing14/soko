import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth, useCart } from "@/hooks";
import Footer from "@/components/Footer/Footer";
import Steps from "@/components/ui/Steps";
import {
  IconCart,
  IconMinus,
  IconPackage,
  IconPlus,
  IconTrash,
} from "@/components/ui/Icons";

function CartPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const {
    items,
    total,
    count,
    error,
    refresh,
    updateQuantity,
    removeItem,
    clear,
  } = useCart();

  useEffect(() => {
    if (isAuthenticated) {
      refresh();
    }
  }, [isAuthenticated, refresh]);

  const handleQuantityChange = async (variantId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    await updateQuantity(variantId, newQuantity);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main id="main-content" className="flex-1 px-4 sm:px-8 lg:px-16 py-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
            <h1 className="text-3xl font-light text-gray-900">
              Panier ({count} {count > 1 ? "articles" : "article"})
            </h1>
            {items.length > 0 && (
              <button
                type="button"
                onClick={clear}
                className="text-sm text-red-600 hover:text-red-700 underline"
              >
                Vider le panier
              </button>
            )}
          </div>

          <div className="mb-8">
            <Steps
              steps={["Panier", "Livraison", "Paiement"]}
              current={0}
            />
          </div>

          {error && (
            <p
              role="alert"
              className="p-4 rounded-xl mb-6 bg-red-100 text-red-700 text-sm"
            >
              {error}
            </p>
          )}

          {items.length === 0 ? (
            <div className="text-center py-16 border border-gray-200 rounded-2xl px-6">
              <div className="flex justify-center mb-4 text-gray-400" aria-hidden="true">
                <IconCart className="w-12 h-12" />
              </div>
              <h2 className="text-xl font-medium text-gray-900 mb-2">
                Votre panier est vide
              </h2>
              <p className="text-gray-600 mb-6">
                Parcourez nos produits et ajoutez vos articles ici.
              </p>
              <Link
                to="/"
                className="btn-pill btn-pill-primary px-6 py-3"
              >
                Découvrir nos produits
              </Link>
            </div>
          ) : (
            <>
              <p className="sr-only" aria-live="polite">
                {count} {count > 1 ? "articles" : "article"} dans le panier, total{" "}
                {total.toFixed(2)} dollars.
              </p>
              <ul className="space-y-4">
                {items.map((item) => (
                  <li
                    key={item.variant.id}
                    className="flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-6 border border-gray-200 rounded-2xl p-4 sm:p-6"
                  >
                    <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                      {item.product.resources?.[0]?.url ? (
                        <img
                          src={item.product.resources[0].url}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">
                          <IconPackage className="w-8 h-8" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-36">
                      <h2 className="font-medium text-gray-900">
                        {item.product.name}
                      </h2>
                      <p className="text-sm text-gray-600">
                        {item.variant.color} • {item.variant.size}
                      </p>
                      <p className="text-lg font-medium text-gray-900 mt-1">
                        ${item.price}
                      </p>
                    </div>
                    <div
                      className="flex items-center gap-3"
                      role="group"
                      aria-label={`Quantité pour ${item.product.name}`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          handleQuantityChange(item.variant.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        aria-label={`Diminuer la quantité de ${item.product.name}`}
                        className="w-11 h-11 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <IconMinus className="w-4 h-4" />
                      </button>
                      <span className="w-11 text-center" aria-live="polite">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleQuantityChange(item.variant.id, item.quantity + 1)
                        }
                        aria-label={`Augmenter la quantité de ${item.product.name}`}
                        className="w-11 h-11 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-100"
                      >
                        <IconPlus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-right ml-auto sm:ml-0">
                      <p className="font-medium text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.product.id, item.variant.id)}
                        aria-label={`Supprimer ${item.product.name} du panier`}
                        className="inline-flex items-center gap-1 text-sm text-red-600 hover:text-red-700 mt-1 underline"
                      >
                        <IconTrash className="w-4 h-4" />
                        Supprimer
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-gray-200 pt-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg text-gray-600">Sous-total</span>
                  <span className="text-lg font-medium text-gray-900">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg text-gray-600">Livraison</span>
                  <span className="text-lg text-green-700">Gratuite</span>
                </div>
                <div className="flex justify-between items-center border-t border-gray-200 pt-4">
                  <span className="text-xl font-medium text-gray-900">Total</span>
                  <span className="text-xl font-medium text-gray-900">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/checkout")}
                  className="btn-pill btn-pill-primary w-full mt-6 py-4 text-lg"
                >
                  Passer à la livraison
                </button>
                <Link
                  to="/"
                  className="block text-center mt-4 text-gray-600 hover:text-black underline"
                >
                  Continuer mes achats
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default CartPage;
