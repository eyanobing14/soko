import type { Address, CartItem, Product, ProductVariant } from "@/types";

export const makeVariant = (
  overrides: Partial<ProductVariant> = {}
): ProductVariant => ({
  id: "variant-1",
  color: "Noir",
  size: "M",
  stock: 5,
  price: 25,
  ...overrides,
});

export const makeProduct = (overrides: Partial<Product> = {}): Product => ({
  id: "product-1",
  name: "T-shirt Goma",
  description: "T-shirt en coton",
  price: 25,
  brand: "Soko",
  rating: 4.5,
  isNewArrival: true,
  slug: "t-shirt-goma",
  category: { id: "cat-1", name: "Hommes", categoryTypes: [] },
  categoryType: { id: "type-1", name: "T-shirts" },
  productVariants: [makeVariant()],
  resources: [{ id: "res-1", url: "https://example.com/image.jpg", type: "IMAGE" }],
  createdAt: "2026-01-01T00:00:00Z",
  updatedAt: "2026-01-01T00:00:00Z",
  ...overrides,
});

export const makeCartItem = (
  overrides: Partial<CartItem> = {}
): CartItem => {
  const product = overrides.product ?? makeProduct();
  const variant = overrides.variant ?? product.productVariants[0];
  const quantity = overrides.quantity ?? 1;
  const price = overrides.price ?? variant.price ?? product.price;
  return {
    product,
    variant,
    quantity,
    price,
    subTotal: overrides.subTotal ?? price * quantity,
    ...overrides,
  };
};

export const makeAddress = (overrides: Partial<Address> = {}): Address => ({
  id: "address-1",
  street: "Avenue du Lac 12",
  city: "Goma",
  state: "Nord-Kivu",
  zipCode: "0000",
  phoneNumber: "+243900000000",
  country: "RD Congo",
  ...overrides,
});
