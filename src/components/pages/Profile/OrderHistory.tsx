import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "@/hooks";
import { orderAPI } from "@/api/OrderService";
import Footer from "@/components/Footer/Footer";
import { ORDER_STATUS_LABELS } from "@/utils/constants";
import { getApiErrorMessage } from "@/utils/apiError";
import { IconPackage } from "@/components/ui/Icons";
import type { Order } from "@/types";

function OrderHistory() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/auth/login");
      return;
    }

    orderAPI
      .getOrders()
      .then((data) => setOrders(data))
      .catch((err) =>
        setError(
          getApiErrorMessage(err, "Erreur lors du chargement des commandes")
        )
      )
      .finally(() => setIsLoading(false));
  }, [isAuthenticated, navigate]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "CONFIRMED":
        return "bg-blue-100 text-blue-800";
      case "SHIPPED":
        return "bg-purple-100 text-purple-800";
      case "DELIVERED":
        return "bg-green-100 text-green-800";
      case "CANCELLED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-gray-600" role="status" aria-live="polite">
        Chargement des commandes...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 px-4 sm:px-8 lg:px-16 py-10">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-light text-gray-900">Mes commandes</h1>
            <button
              onClick={() => navigate("/profile")}
              className="text-sm text-gray-500 hover:text-black underline"
            >
              ← Retour au profil
            </button>
          </div>

          {error && (
            <div role="alert" className="p-4 rounded-lg mb-6 bg-red-100 text-red-700">
              {error}
            </div>
          )}

          {orders.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-gray-300 rounded-2xl">
              <p className="text-lg font-medium text-gray-900 mb-2">
                Aucune commande pour le moment
              </p>
              <p className="text-gray-600 mb-6">
                Vos commandes apparaîtront ici après votre premier achat.
              </p>
              <button
                onClick={() => navigate("/")}
                className="px-6 py-3 bg-black text-white rounded-3xl hover:bg-gray-800"
              >
                Découvrir nos produits
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-200 rounded-2xl p-6 hover:shadow-sm transition-shadow"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-sm text-gray-500">
                        Commande #{order.id.slice(0, 8).toUpperCase()}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(order.orderDate).toLocaleDateString("fr-FR")}
                      </p>
                      {order.shipmentTrackingNumber && (
                        <p className="text-xs text-gray-500 mt-1">
                          Suivi : {order.shipmentTrackingNumber}
                        </p>
                      )}
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        getStatusColor(order.orderStatus)
                      }`}
                    >
                      {ORDER_STATUS_LABELS[order.orderStatus] || order.orderStatus}
                    </span>
                  </div>

                  <div className="border-t border-gray-100 pt-4">
                    {order.orderItemList?.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between items-center py-2"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
                            <IconPackage className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-800">
                              {item.product?.name || "Produit"}
                            </p>
                            <p className="text-xs text-gray-500">
                              {item.variant?.color} • {item.variant?.size} • Quantité :{" "}
                              {item.quantity}
                            </p>
                          </div>
                        </div>
                        <p className="text-sm font-medium text-gray-700">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-100 pt-4 mt-2 flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                      <p>{order.orderItemList?.length} article(s)</p>
                      {order.expectedDeliveryDate && (
                        <p className="text-xs text-gray-500">
                          Livraison prévue :{" "}
                          {new Date(order.expectedDeliveryDate).toLocaleDateString("fr-FR")}
                        </p>
                      )}
                    </div>
                    <p className="text-lg font-medium text-gray-900">
                      Total : ${Number(order.totalAmount).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default OrderHistory;
