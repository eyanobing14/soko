import React from "react";
import { Link, useLocation } from "react-router";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/Footer/Footer";

function OrderConfirmation() {
  const location = useLocation();
  const orderId = location.state?.orderId;

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <div className="flex-1 px-16 py-16">
        <div className="max-w-lg mx-auto text-center">
          <div className="text-6xl mb-6">✅</div>
          <h1 className="text-3xl font-light text-gray-900 mb-4">
            Commande confirmée !
          </h1>
          <p className="text-gray-500 mb-2">
            Merci pour votre achat. Votre commande a été enregistrée avec succès.
          </p>
          {orderId && (
            <p className="text-sm text-gray-400 mb-8">
              N° de commande : <span className="font-mono">{orderId.toString().slice(0, 8)}</span>
            </p>
          )}
          <div className="bg-gray-50 rounded-2xl p-6 mb-8">
            <p className="text-gray-600 mb-2">📧 Un email de confirmation vous sera envoyé.</p>
            <p className="text-gray-600">📦 Livraison estimée sous 7 jours.</p>
          </div>
          <div className="flex gap-4 justify-center">
            <Link
              to="/"
              className="px-6 py-3 bg-black text-white rounded-3xl hover:bg-gray-800"
            >
              Retour à l'accueil
            </Link>
            <Link
              to="/profile/orders"
              className="px-6 py-3 border border-gray-300 rounded-3xl hover:bg-gray-50"
            >
              Mes commandes
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default OrderConfirmation;
