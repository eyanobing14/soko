import React, { useEffect, useState } from "react";
import { adminAPI } from "@/api/AdminService";
import { getApiErrorMessage } from "@/utils/apiError";
import { ORDER_STATUS_LABELS } from "@/utils/constants";
import Modal from "@/components/ui/Modal";
import Steps from "@/components/ui/Steps";
import type { Order, OrderStatus } from "@/types";

const STATUSES: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

const STATUS_STYLES: Record<OrderStatus, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  SHIPPED: "bg-purple-100 text-purple-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
};

function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [statusOrder, setStatusOrder] = useState<Order | null>(null);
  const [nextStatus, setNextStatus] = useState<OrderStatus>("PENDING");
  const [statusStep, setStatusStep] = useState(0);
  const [statusError, setStatusError] = useState("");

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

  const openStatusModal = (order: Order) => {
    setStatusOrder(order);
    setNextStatus(order.orderStatus);
    setStatusStep(0);
    setStatusError("");
  };

  const closeStatusModal = () => {
    setStatusOrder(null);
    setStatusStep(0);
    setStatusError("");
  };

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
      closeStatusModal();
    } catch (err) {
      setStatusError(getApiErrorMessage(err, "Impossible de changer le statut."));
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
        <p
          role="status"
          aria-live="polite"
          className="p-3 rounded-lg bg-green-100 text-green-700 text-sm mb-4"
        >
          {message}
        </p>
      )}
      {isLoading ? (
        <p className="text-gray-600" role="status" aria-live="polite">
          Chargement...
        </p>
      ) : orders.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-gray-300 rounded-2xl">
          <p className="text-gray-600">
            Aucune commande pour le moment. Les commandes des clients apparaissent
            ici.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="border border-gray-200 rounded-2xl p-6">
              <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                <div className="text-sm">
                  <p className="font-medium text-gray-900">
                    Commande #{order.id.slice(0, 8).toUpperCase()}
                  </p>
                  <p className="text-gray-600">
                    {new Date(order.orderDate).toLocaleString("fr-FR")}
                  </p>
                  {order.shipmentTrackingNumber && (
                    <p className="text-xs text-gray-500 mt-1">
                      Suivi : {order.shipmentTrackingNumber}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      STATUS_STYLES[order.orderStatus] || STATUS_STYLES.PENDING
                    }`}
                  >
                    {ORDER_STATUS_LABELS[order.orderStatus] || order.orderStatus}
                  </span>
                  <button
                    type="button"
                    onClick={() => openStatusModal(order)}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-800 hover:border-black hover:bg-gray-50"
                  >
                    Changer le statut
                  </button>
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
                <span className="text-gray-600">
                  {order.address
                    ? `${order.address.street}, ${order.address.city}`
                    : "Adresse non renseignée"}
                </span>
                <span className="font-medium text-gray-900">
                  Total : ${Number(order.totalAmount).toFixed(2)}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal
        open={statusOrder !== null}
        onClose={closeStatusModal}
        title="Changer le statut de la commande"
        description={
          statusOrder
            ? `Commande #${statusOrder.id.slice(0, 8).toUpperCase()}`
            : undefined
        }
        size="sm"
        footer={
          <>
            <button
              type="button"
              onClick={closeStatusModal}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
            >
              Annuler
            </button>
            {statusStep === 1 && (
              <button
                type="button"
                onClick={() => {
                  setStatusError("");
                  setStatusStep(0);
                }}
                disabled={busyId === statusOrder?.id}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50"
              >
                Précédent
              </button>
            )}
            {statusStep === 0 ? (
              <button
                type="button"
                onClick={() => {
                  if (!statusOrder) return;
                  if (nextStatus === statusOrder.orderStatus) {
                    setStatusError("Choisissez un statut différent du statut actuel.");
                    return;
                  }
                  setStatusError("");
                  setStatusStep(1);
                }}
                className="px-4 py-2 bg-black text-white rounded-lg text-sm hover:bg-gray-800"
              >
                Suivant
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  statusOrder && handleStatusChange(statusOrder.id, nextStatus)
                }
                disabled={busyId === statusOrder?.id}
                className="px-4 py-2 bg-black text-white rounded-lg text-sm hover:bg-gray-800 disabled:opacity-50"
              >
                {busyId === statusOrder?.id
                  ? "Enregistrement..."
                  : "Confirmer le changement"}
              </button>
            )}
          </>
        }
      >
        <Steps steps={["Nouveau statut", "Confirmation"]} current={statusStep} />

        {statusError && (
          <p
            role="alert"
            aria-live="assertive"
            className="p-3 rounded-lg bg-red-100 text-red-700 text-sm mb-4"
          >
            {statusError}
          </p>
        )}

        {statusStep === 0 && statusOrder && (
          <fieldset className="space-y-2">
            <legend className="text-sm text-gray-700 mb-2">
              Choisissez le nouveau statut
            </legend>
            {STATUSES.map((status) => (
              <label
                key={status}
                className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-colors ${
                  nextStatus === status
                    ? "border-black bg-gray-50"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <input
                  type="radio"
                  name="order-status"
                  value={status}
                  checked={nextStatus === status}
                  onChange={() => setNextStatus(status)}
                  className="accent-black"
                />
                <span className="text-sm text-gray-900">
                  {ORDER_STATUS_LABELS[status] || status}
                </span>
                {status === statusOrder.orderStatus && (
                  <span className="ml-auto text-xs text-gray-500">
                    Statut actuel
                  </span>
                )}
              </label>
            ))}
          </fieldset>
        )}

        {statusStep === 1 && statusOrder && (
          <div className="border border-gray-200 rounded-xl divide-y divide-gray-100 text-sm">
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Commande</span>
              <span className="text-gray-900 font-medium">
                #{statusOrder.id.slice(0, 8).toUpperCase()}
              </span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Statut actuel</span>
              <span className="text-gray-900">
                {ORDER_STATUS_LABELS[statusOrder.orderStatus] ||
                  statusOrder.orderStatus}
              </span>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-gray-600">Nouveau statut</span>
              <span className="text-gray-900 font-medium">
                {ORDER_STATUS_LABELS[nextStatus] || nextStatus}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

export default AdminOrdersPage;
