import { describe, expect, it, vi } from "vitest";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/store/features/cartSlice";
import {
  applyServerCart,
  mergeLocalCartIntoServer,
  refreshServerCart,
} from "@/utils/cartHelpers";
import { cartAPI } from "@/api/CartService";
import type { AppDispatch } from "@/store/store";
import { makeCartItem } from "@/test/fixtures";

vi.mock("@/api/CartService", () => ({
  cartAPI: {
    addToCart: vi.fn(),
    getCart: vi.fn(),
    updateQuantity: vi.fn(),
    removeFromCart: vi.fn(),
    clearCart: vi.fn(),
  },
}));

const mockedCartAPI = vi.mocked(cartAPI);

const makeStore = () =>
  configureStore({
    reducer: { cartState: cartReducer },
  });

describe("cartHelpers", () => {
  it("fusionne le panier invité dans le panier serveur puis vide le stockage local", async () => {
    const localItem = makeCartItem({ quantity: 2 });
    localStorage.setItem("cart", JSON.stringify([localItem]));
    mockedCartAPI.addToCart.mockResolvedValue({
      id: "cart-1",
      items: [],
      totalAmount: 0,
    });
    const serverCart = {
      id: "cart-1",
      items: [makeCartItem({ quantity: 2, subTotal: 50 })],
      totalAmount: 50,
    };
    mockedCartAPI.getCart.mockResolvedValue(serverCart);
    const store = makeStore();

    const items = await mergeLocalCartIntoServer(
      store.dispatch as unknown as AppDispatch
    );

    expect(mockedCartAPI.addToCart).toHaveBeenCalledWith({
      productId: localItem.product.id,
      variantId: localItem.variant.id,
      quantity: 2,
    });
    expect(localStorage.getItem("cart")).toBeNull();
    expect(items).toEqual(serverCart.items);
    expect(store.getState().cartState.items).toEqual(serverCart.items);
  });

  it("continue la fusion si un article local est refusé et conserve cet article", async () => {
    const first = makeCartItem({ variant: { ...makeCartItem().variant, id: "v-1" } });
    const second = makeCartItem({ variant: { ...makeCartItem().variant, id: "v-2" } });
    localStorage.setItem("cart", JSON.stringify([first, second]));
    mockedCartAPI.addToCart
      .mockRejectedValueOnce(new Error("stock insuffisant"))
      .mockResolvedValueOnce({ id: "cart-1", items: [], totalAmount: 0 });
    mockedCartAPI.getCart.mockResolvedValue({
      id: "cart-1",
      items: [second],
      totalAmount: second.price,
    });
    const store = makeStore();

    await mergeLocalCartIntoServer(store.dispatch as unknown as AppDispatch);

    expect(mockedCartAPI.addToCart).toHaveBeenCalledTimes(2);
    expect(JSON.parse(localStorage.getItem("cart") || "[]")).toEqual([first]);
    expect(store.getState().cartState.items).toEqual([second]);
  });

  it("charge le panier serveur affiché sans toucher au stockage local", async () => {
    const serverItem = makeCartItem();
    localStorage.setItem("cart", "[]");
    mockedCartAPI.getCart.mockResolvedValue({
      id: "cart-1",
      items: [serverItem],
      totalAmount: serverItem.subTotal,
    });
    const store = makeStore();

    await refreshServerCart(store.dispatch as unknown as AppDispatch);

    expect(store.getState().cartState.items).toEqual([serverItem]);
    expect(localStorage.getItem("cart")).toBe("[]");
  });

  it("applyServerCart remplit l'état avec la réponse serveur", () => {
    const item = makeCartItem();
    const store = makeStore();
    applyServerCart(store.dispatch as unknown as AppDispatch, {
      id: "cart-1",
      items: [item],
      totalAmount: item.subTotal,
    });
    expect(store.getState().cartState.items).toEqual([item]);
  });
});
