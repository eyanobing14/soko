import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth, useCart } from "@/hooks";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/Footer/Footer";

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
      <Navigation />
      <div className="flex-1 px-4 sm:px-8 lg:px-16 py-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-light text-gray-900">
              Panier ({count} {count > 1 ? "articles" : "article"})
            </h1>
            {items.length > 0 && (
              <button
                onClick={clear}
                className="text-sm text-red-500 hover:text-red-700 underline"
              >
                Vider le panier
              </button>
            )}
          </div>

          {error && (
            <div role="alert" className="p-4 rounded-lg mb-6 bg-red-100 text-red-700">
              {error}
            </div>
          )}

          {items.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg mb-4">Votre panier est vide</p>
              <Link
                to="/"
                className="px-6 py-3 bg-black text-white rounded-3xl hover:bg-gray-800 inline-block"
              >
                Découvrir nos produits
              </Link>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.variant.id}
                    className="flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-6 border border-gray-200 rounded-2xl p-4 sm:p-6"
                  >
                    <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={item.product.resources?.[0]?.url || ""}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.product.name}</h3>
                      <p className="text-sm text-gray-500">
                        {item.variant.color} • {item.variant.size}
                      </p>
                      <p className="text-lg font-medium text-gray-900 mt-1">${item.price}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          handleQuantityChange(item.variant.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        aria-label="Diminuer la quantité"
                        className="w-8 h-8 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() =>
                          handleQuantityChange(item.variant.id, item.quantity + 1)
                        }
                        aria-label="Augmenter la quantité"
                        className="w-8 h-8 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeItem(item.product.id, item.variant.id)}
                        className="text-sm text-red-500 hover:text-red-700 mt-1"
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 border-t border-gray-200 pt-6">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg text-gray-600">Sous-total</span>
                  <span className="text-lg font-medium text-gray-900">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg text-gray-600">Livraison</span>
                  <span className="text-lg text-green-600">Gratuite</span>
                </div>
                <div className="flex justify-between items-center border-t border-gray-200 pt-4">
                  <span className="text-xl font-medium text-gray-900">Total</span>
                  <span className="text-xl font-medium text-gray-900">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={() => navigate("/checkout")}
                  className="w-full mt-6 py-4 bg-black text-white rounded-3xl text-lg font-medium hover:bg-gray-800 transition-colors"
                >
                  Procéder au paiement
                </button>
                <Link
                  to="/"
                  className="block text-center mt-4 text-gray-500 hover:text-black underline"
                >
                  Continuer mes achats
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default CartPage;
