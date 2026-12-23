import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import Footer from "@/components/Footer/Footer";
import { orderAPI } from "@/api/OrderService";
import { getApiErrorMessage } from "@/utils/apiError";
import { ORDER_STATUS_LABELS } from "@/utils/constants";
import { IconCheckCircle, IconPackage, IconTruck } from "@/components/ui/Icons";
import type { Order } from "@/types";

interface ConfirmationState {
  orderId?: string;
}

function OrderConfirmation() {
  const location = useLocation();
  const state = location.state as ConfirmationState | null;
  const stateOrderId = state?.orderId;
  const hasOrderId = Boolean(stateOrderId);

  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!stateOrderId) {
        setIsLoading(false);
        return;
      }
      try {
        const data = await orderAPI.getOrderById(stateOrderId);
        if (active) setOrder(data);
      } catch (err) {
        if (active) {
          setError(
            getApiErrorMessage(err, "Impossible de charger la commande.")
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [stateOrderId]);

  return (
    <div className="min-h-screen flex flex-col">
      <main id="main-content" className="flex-1 px-4 sm:px-8 lg:px-16 py-16">
        <div className="max-w-lg mx-auto text-center">
          <div className="flex justify-center mb-6" aria-hidden="true">
            <span
              className={`w-16 h-16 rounded-full flex items-center justify-center ${
                hasOrderId
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {hasOrderId ? (
                <IconCheckCircle className="w-9 h-9" />
              ) : (
                <IconPackage className="w-9 h-9" />
              )}
            </span>
          </div>
          <h1 className="text-3xl font-light text-gray-900 mb-4">
            {hasOrderId ? "Commande confirmée !" : "Commande introuvable"}
          </h1>
          <p className="text-gray-500 mb-2">
            {hasOrderId
              ? "Merci pour votre achat. Votre commande a été enregistrée avec succès."
              : "Cette page s'ouvre après une commande. Aucun numéro de commande n'a été fourni."}
          </p>

          {isLoading && (
            <p className="text-gray-600 mt-6" role="status" aria-live="polite">
              Chargement de la commande...
            </p>
          )}

          {error && (
            <p role="alert" className="mt-6 p-3 rounded-lg bg-red-100 text-red-700 text-sm">
              {error}
            </p>
          )}

          {order && (
            <div className="mt-6 border border-gray-200 rounded-2xl p-6 text-left space-y-3" role="status" aria-live="polite">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Numéro</span>
                <span className="font-mono text-gray-900">
                  {order.id.slice(0, 8).toUpperCase()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Statut</span>
                <span className="font-medium text-gray-900">
                  {ORDER_STATUS_LABELS[order.orderStatus] || order.orderStatus}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total</span>
                <span className="font-medium text-gray-900">
                  ${Number(order.totalAmount).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Articles</span>
                <span className="text-gray-900">
                  {order.orderItemList?.length ?? 0}
                </span>
              </div>
              {order.shipmentTrackingNumber && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Suivi</span>
                  <span className="font-mono text-gray-900">
                    {order.shipmentTrackingNumber}
                  </span>
                </div>
              )}
            </div>
          )}

          {hasOrderId && (
            <div className="bg-gray-50 rounded-2xl p-6 my-8">
              <p className="text-gray-600 mb-2 inline-flex items-center gap-2">
                <IconTruck className="w-5 h-5 text-gray-700" />
                Livraison estimée sous 7 jours.
              </p>
              <p className="text-gray-600">
                Suivez l'avancement dans « Mes commandes ».
              </p>
            </div>
          )}
          <div className="flex gap-4 justify-center">
            <Link
              to="/"
              className="btn-pill btn-pill-primary px-6 py-3"
            >
              Retour à l'accueil
            </Link>
            <Link
              to="/profile/orders"
              className="btn-pill btn-pill-outline px-6 py-3"
            >
              Mes commandes
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default OrderConfirmation;
