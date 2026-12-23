import { describe, expect, it } from "vitest";
import cartReducer, {
  addToCart,
  clearCart,
  loadCartFromServer,
  removeFromCart,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
  updateQuantity,
} from "@/store/features/cartSlice";
import type { RootState } from "@/store/store";
import type { CartItem } from "@/types";
import { makeCartItem, makeProduct, makeVariant } from "@/test/fixtures";

const stateWith = (items: CartItem[]) =>
  ({ cartState: { items } }) as unknown as RootState;

describe("cartSlice", () => {
  it("ajoute un article et calcule son sous-total", () => {
    const product = makeProduct();
    const variant = makeVariant();
    const state = cartReducer(
      undefined,
      addToCart({ product, variant, quantity: 2, price: 25 })
    );
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(2);
    expect(state.items[0].subTotal).toBe(50);
    expect(JSON.parse(localStorage.getItem("cart") || "[]")).toHaveLength(1);
  });

  it("cumule la quantité pour une variante déjà présente", () => {
    const product = makeProduct();
    const variant = makeVariant();
    let state = cartReducer(
      undefined,
      addToCart({ product, variant, quantity: 1, price: 25 })
    );
    state = cartReducer(
      state,
      addToCart({ product, variant, quantity: 2, price: 25 })
    );
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(3);
    expect(state.items[0].subTotal).toBe(75);
  });

  it("modifie la quantité, retire un article puis vide le panier", () => {
    const product = makeProduct();
    const variant = makeVariant();
    let state = cartReducer(
      undefined,
      addToCart({ product, variant, quantity: 1, price: 25 })
    );
    state = cartReducer(
      state,
      updateQuantity({ variantId: variant.id, quantity: 4 })
    );
    expect(state.items[0].subTotal).toBe(100);

    state = cartReducer(
      state,
      removeFromCart({ productId: product.id, variantId: variant.id })
    );
    expect(state.items).toHaveLength(0);

    state = cartReducer(
      state,
      addToCart({ product, variant, quantity: 1, price: 25 })
    );
    state = cartReducer(state, clearCart());
    expect(state.items).toHaveLength(0);
    expect(localStorage.getItem("cart")).toBe("[]");
  });

  it("charge le panier serveur sans écrire dans localStorage", () => {
    localStorage.setItem("cart", JSON.stringify([makeCartItem()]));
    const serverItems = [
      makeCartItem({
        variant: makeVariant({ id: "variant-2" }),
        quantity: 2,
        subTotal: 50,
      }),
    ];
    const state = cartReducer(undefined, loadCartFromServer(serverItems));
    expect(state.items).toEqual(serverItems);
    expect(JSON.parse(localStorage.getItem("cart") || "[]")).toHaveLength(1);
  });

  it("calcule le nombre d'articles et le total", () => {
    const items = [
      makeCartItem({ quantity: 2, price: 25, subTotal: 50 }),
      makeCartItem({
        product: makeProduct({ id: "product-2" }),
        variant: makeVariant({ id: "variant-2", price: 10 }),
        quantity: 3,
        price: 10,
        subTotal: 30,
      }),
    ];
    const state = stateWith(items);
    expect(selectCartItems(state)).toHaveLength(2);
    expect(selectCartCount(state)).toBe(5);
    expect(selectCartTotal(state)).toBe(80);
  });
});
