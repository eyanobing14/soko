import React, { useEffect, useState } from "react";
import { adminAPI } from "@/api/AdminService";
import { getApiErrorMessage } from "@/utils/apiError";
import { ORDER_STATUS_LABELS } from "@/utils/constants";
import type { Order, OrderStatus } from "@/types";

const STATUSES: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = async () => {
    try {
      const data = await adminAPI.getOrders();
      setOrders(data);
    } catch (err) {
      setError(getApiErrorMessage(err, "Impossible de charger les commandes."));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleStatusChange = async (id: string, status: OrderStatus) => {
    setError("");
    setMessage("");
    setBusyId(id);
    try {
      const updated = await adminAPI.updateOrderStatus(id, status);
      setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
      setMessage(
        `Statut de la commande #${id.slice(0, 8).toUpperCase()} changé en « ${
          ORDER_STATUS_LABELS[status] || status
        } ».`
      );
    } catch (err) {
      setError(getApiErrorMessage(err, "Impossible de changer le statut."));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section>
      <h2 className="text-xl font-medium text-gray-900 mb-4">Commandes</h2>
      {error && (
        <p role="alert" className="p-3 rounded-lg bg-red-100 text-red-700 text-sm mb-4">
          {error}
        </p>
      )}
      {message && (
        <p role="status" aria-live="polite" className="p-3 rounded-lg bg-green-100 text-green-700 text-sm mb-4">
          {message}
        </p>
      )}
      {isLoading ? (
        <p className="text-gray-600" role="status" aria-live="polite">Chargement...</p>
      ) : orders.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-gray-300 rounded-2xl">
          <p className="text-gray-600">
            Aucune commande pour le moment. Les commandes des clients apparaissent ici.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="border border-gray-200 rounded-2xl p-6">
              <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                <div className="text-sm">
                  <p className="font-medium text-gray-900">
                    Commande #{order.id.slice(0, 8).toUpperCase()}
                  </p>
                  <p className="text-gray-500">
                    {new Date(order.orderDate).toLocaleString("fr-FR")}
                  </p>
                  {order.shipmentTrackingNumber && (
                    <p className="text-xs text-gray-500 mt-1">
                      Suivi : {order.shipmentTrackingNumber}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <label
                    htmlFor={`status-${order.id}`}
                    className="text-sm text-gray-500"
                  >
                    Statut
                  </label>
                  <select
                    id={`status-${order.id}`}
                    value={order.orderStatus}
                    disabled={busyId === order.id}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value as OrderStatus)
                    }
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-black disabled:opacity-50"
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {ORDER_STATUS_LABELS[status] || status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-3">
                {order.orderItemList?.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center py-1 text-sm"
                  >
                    <span className="text-gray-700">
                      {item.product?.name || "Produit"}
                      {item.variant
                        ? ` (${item.variant.color} • ${item.variant.size})`
                        : ""}{" "}
                      × {item.quantity}
                    </span>
                    <span className="text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-3 mt-2 flex flex-wrap justify-between gap-2 text-sm">
                <span className="text-gray-500">
                  {order.address
                    ? `${order.address.street}, ${order.address.city}`
                    : "Adresse non renseignée"}
                </span>
                <span className="font-medium text-gray-900">
                  Total : ${Number(order.totalAmount).toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default AdminOrdersPage;
