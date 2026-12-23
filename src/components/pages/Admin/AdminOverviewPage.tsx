import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { adminAPI } from "@/api/AdminService";
import { categoryAPI } from "@/api/CategoryService";
import { getAllProducts } from "@/api/ProductService";
import { getApiErrorMessage } from "@/utils/apiError";
import { ORDER_STATUS_LABELS, getOrderStatusStyle } from "@/utils/constants";
import type {
  Category,
  Order,
  OrderStatus,
  Product,
  User,
} from "@/types";

const STATUSES: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

const MONTH_LABELS = [
  "Jan",
  "Fév",
  "Mar",
  "Avr",
  "Mai",
  "Juin",
  "Juil",
  "Août",
  "Sep",
  "Oct",
  "Nov",
  "Déc",
];

const LOW_STOCK_THRESHOLD = 5;

function AdminOverviewPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const [ordersData, usersData, productsData, categoriesData] =
          await Promise.all([
            adminAPI.getOrders(),
            adminAPI.getUsers(),
            getAllProducts(),
            categoryAPI.getCategories(),
          ]);
        if (!active) return;
        setOrders(ordersData);
        setUsers(usersData);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (err) {
        if (active) {
          setError(
            getApiErrorMessage(
              err,
              "Impossible de charger la vue d'ensemble."
            )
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
  }, []);

  const revenue = useMemo(
    () =>
      orders
        .filter((order) => order.orderStatus !== "CANCELLED")
        .reduce((sum, order) => sum + (Number(order.totalAmount) || 0), 0),
    [orders]
  );

  const pendingCount = useMemo(
    () => orders.filter((order) => order.orderStatus === "PENDING").length,
    [orders]
  );

  const verifiedUsers = useMemo(
    () => users.filter((user) => user.verified).length,
    [users]
  );

  const stockByProduct = useMemo(
    () =>
      products.map((product) => ({
        product,
        stock: (product.productVariants ?? []).reduce(
          (sum, variant) => sum + (variant.stock ?? 0),
          0
        ),
      })),
    [products]
  );

  const lowStockProducts = useMemo(
    () =>
      [...stockByProduct]
        .filter((item) => item.stock <= LOW_STOCK_THRESHOLD)
        .sort((a, b) => a.stock - b.stock)
        .slice(0, 5),
    [stockByProduct]
  );

  const lowStockCount = useMemo(
    () =>
      stockByProduct.filter((item) => item.stock <= LOW_STOCK_THRESHOLD)
        .length,
    [stockByProduct]
  );

  const statusCounts = useMemo(
    () =>
      STATUSES.map((status) => ({
        status,
        count: orders.filter((order) => order.orderStatus === status).length,
      })),
    [orders]
  );

  const maxStatusCount = Math.max(
    ...statusCounts.map((item) => item.count),
    1
  );

  const monthlyOrders = useMemo(() => {
    const now = new Date();
    const months: { key: string; label: string }[] = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({
        key: `${date.getFullYear()}-${date.getMonth()}`,
        label: MONTH_LABELS[date.getMonth()],
      });
    }
    const counts = new Map<string, number>();
    orders.forEach((order) => {
      const date = new Date(order.orderDate);
      if (Number.isNaN(date.getTime())) return;
      const key = `${date.getFullYear()}-${date.getMonth()}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    });
    return months.map((month) => ({
      ...month,
      count: counts.get(month.key) ?? 0,
    }));
  }, [orders]);

  const maxMonthlyCount = Math.max(
    ...monthlyOrders.map((item) => item.count),
    1
  );

  const categoryStats = useMemo(() => {
    const counts = new Map<string, number>();
    products.forEach((product) => {
      const name = product.category?.name || "Sans catégorie";
      counts.set(name, (counts.get(name) ?? 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [products]);

  const maxCategoryCount = Math.max(
    ...categoryStats.map((item) => item.count),
    1
  );

  const recentOrders = useMemo(
    () =>
      [...orders]
        .sort(
          (a, b) =>
            new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
        )
        .slice(0, 5),
    [orders]
  );

  return (
    <section>
      <h2 className="text-xl font-medium text-gray-900 mb-4">
        Vue d'ensemble
      </h2>

      {error && (
        <p
          role="alert"
          className="p-3 rounded-lg bg-red-100 text-red-700 text-sm mb-4"
        >
          {error}
        </p>
      )}

      {isLoading ? (
        <p className="text-gray-600" role="status" aria-live="polite">
          Chargement...
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            <article className="border border-gray-200 rounded-2xl p-5">
              <p className="text-sm text-gray-500">Chiffre d'affaires</p>
              <p className="text-2xl font-medium text-gray-900 mt-1">
                ${revenue.toFixed(2)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Hors commandes annulées
              </p>
            </article>
            <article className="border border-gray-200 rounded-2xl p-5">
              <p className="text-sm text-gray-500">Commandes</p>
              <p className="text-2xl font-medium text-gray-900 mt-1">
                {orders.length}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {pendingCount} en attente
              </p>
            </article>
            <article className="border border-gray-200 rounded-2xl p-5">
              <p className="text-sm text-gray-500">Produits</p>
              <p className="text-2xl font-medium text-gray-900 mt-1">
                {products.length}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {categories.length} catégorie
                {categories.length !== 1 ? "s" : ""} • {lowStockCount} stock
                faible
              </p>
            </article>
            <article className="border border-gray-200 rounded-2xl p-5">
              <p className="text-sm text-gray-500">Utilisateurs</p>
              <p className="text-2xl font-medium text-gray-900 mt-1">
                {users.length}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {verifiedUsers} vérifié{verifiedUsers !== 1 ? "s" : ""}
              </p>
            </article>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
            <section className="border border-gray-200 rounded-2xl p-5 lg:col-span-2">
              <h3 className="text-lg font-medium text-gray-900">
                Commandes des 6 derniers mois
              </h3>
              <div
                className="flex items-end gap-3 h-44 mt-4"
                role="img"
                aria-label={`Commandes des 6 derniers mois : ${monthlyOrders
                  .map((item) => `${item.label} ${item.count}`)
                  .join(", ")}`}
              >
                {monthlyOrders.map((item) => (
                  <div
                    key={item.key}
                    className="flex-1 flex flex-col items-center justify-end gap-1 h-full"
                  >
                    <span className="text-xs text-gray-500">{item.count}</span>
                    <div
                      className="w-full max-w-10 bg-black rounded-t transition-all"
                      style={{
                        height: `${Math.max(
                          (item.count / maxMonthlyCount) * 78,
                          item.count > 0 ? 6 : 2
                        )}%`,
                      }}
                    />
                    <span className="text-xs text-gray-500">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="border border-gray-200 rounded-2xl p-5">
              <h3 className="text-lg font-medium text-gray-900">
                Commandes par statut
              </h3>
              <div className="space-y-3 mt-4">
                {statusCounts.map(({ status, count }) => (
                  <div key={status}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700">
                        {ORDER_STATUS_LABELS[status] || status}
                      </span>
                      <span className="text-gray-600">{count}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-black rounded-full"
                        style={{
                          width: `${(count / maxStatusCount) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <section className="border border-gray-200 rounded-2xl p-5 lg:col-span-2">
              <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Dernières commandes
                </h3>
                <Link
                  to="/admin/orders"
                  className="text-sm text-gray-600 hover:text-black underline"
                >
                  Tout voir
                </Link>
              </div>
              {recentOrders.length === 0 ? (
                <p className="text-sm text-gray-500">
                  Aucune commande pour le moment.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <caption className="sr-only">
                      Dernières commandes
                    </caption>
                    <thead className="text-left text-gray-500">
                      <tr>
                        <th className="py-2 pr-4 font-medium">Commande</th>
                        <th className="py-2 pr-4 font-medium">Date</th>
                        <th className="py-2 pr-4 font-medium">Statut</th>
                        <th className="py-2 text-right font-medium">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {recentOrders.map((order) => (
                        <tr key={order.id}>
                          <td className="py-3 pr-4 text-gray-900 font-medium whitespace-nowrap">
                            #{order.id.slice(0, 8).toUpperCase()}
                          </td>
                          <td className="py-3 pr-4 text-gray-600 whitespace-nowrap">
                            {new Date(order.orderDate).toLocaleDateString(
                              "fr-FR"
                            )}
                          </td>
                          <td className="py-3 pr-4">
                            <span
                              className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getOrderStatusStyle(
                                order.orderStatus
                              )}`}
                            >
                              {ORDER_STATUS_LABELS[order.orderStatus] ||
                                order.orderStatus}
                            </span>
                          </td>
                          <td className="py-3 text-right text-gray-900 whitespace-nowrap">
                            ${(Number(order.totalAmount) || 0).toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <div className="space-y-4">
              <section className="border border-gray-200 rounded-2xl p-5">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Produits par catégorie
                </h3>
                {categoryStats.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    Aucun produit enregistré.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {categoryStats.map((item) => (
                      <div key={item.name}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-700">{item.name}</span>
                          <span className="text-gray-600">{item.count}</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-black rounded-full"
                            style={{
                              width: `${
                                (item.count / maxCategoryCount) * 100
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="border border-gray-200 rounded-2xl p-5">
                <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Stock faible
                  </h3>
                  <Link
                    to="/admin/products"
                    className="text-sm text-gray-600 hover:text-black underline"
                  >
                    Gérer
                  </Link>
                </div>
                {lowStockProducts.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    Stock suffisant pour tous les produits.
                  </p>
                ) : (
                  <ul className="divide-y divide-gray-100 text-sm">
                    {lowStockProducts.map(({ product, stock }) => (
                      <li
                        key={product.id}
                        className="py-2 flex justify-between items-center gap-3"
                      >
                        <span className="text-gray-700">{product.name}</span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                            stock === 0
                              ? "bg-red-100 text-red-700"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {stock === 0 ? "Rupture" : `${stock} restant(s)`}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default AdminOverviewPage;
