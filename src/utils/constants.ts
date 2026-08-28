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

export const PAYMENT_METHODS = [
  { id: "card", label: "Carte bancaire", icon: "💳" },
  { id: "paypal", label: "PayPal", icon: "🅿️" },
  { id: "cod", label: "Paiement à la livraison", icon: "💵" },
] as const;
