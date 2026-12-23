export const ROUTES = {
  HOME: "/",
  MEN: "/men",
  WOMEN: "/womens",
  KIDS: "/enfants",
  PRODUCT_DETAIL: "/product/:productId",
  CART: "/cart",
  CHECKOUT: "/checkout",
  PROFILE: "/profile",
  ORDERS: "/orders",
  SEARCH: "/search",
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  VERIFY: "/auth/verify",
  ADMIN: "/admin",
} as const;

export const ORDER_STATUS_LABELS: Record<string, string> = {
  PENDING: "En attente",
  CONFIRMED: "Confirmée",
  SHIPPED: "Expédiée",
  DELIVERED: "Livrée",
  CANCELLED: "Annulée",
};

export const ORDER_STATUS_STYLES: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  SHIPPED: "bg-purple-100 text-purple-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
};

export const getOrderStatusStyle = (status?: string) =>
  ORDER_STATUS_STYLES[status || ""] || "bg-gray-100 text-gray-800";

export const PAYMENT_METHODS = [
  { id: "card", label: "Carte bancaire" },
  { id: "paypal", label: "PayPal" },
  { id: "cod", label: "Paiement à la livraison" },
] as const;
