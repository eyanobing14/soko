import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter, Route, Routes } from "react-router";
import CheckoutPage from "@/components/pages/Checkout/CheckoutPage";
import cartReducer from "@/store/features/cartSlice";
import userReducer from "@/store/features/userSlice";
import commonReducer from "@/store/features/commonSlice";
import { orderAPI } from "@/api/OrderService";
import { cartAPI } from "@/api/CartService";
import { ADDRESS_REQUIRED_MESSAGE } from "@/utils/validation";
import { makeAddress, makeCartItem } from "@/test/fixtures";
import type { Order } from "@/types";

vi.mock("@/api/OrderService", () => ({
  orderAPI: {
    getAddresses: vi.fn(),
    createAddress: vi.fn(),
    updateAddress: vi.fn(),
    deleteAddress: vi.fn(),
    checkout: vi.fn(),
    getOrders: vi.fn(),
    getOrderById: vi.fn(),
  },
}));

vi.mock("@/api/CartService", () => ({
  cartAPI: {
    getCart: vi.fn(),
    addToCart: vi.fn(),
    updateQuantity: vi.fn(),
    removeFromCart: vi.fn(),
    clearCart: vi.fn(),
  },
}));

const mockedOrderAPI = vi.mocked(orderAPI);
const mockedCartAPI = vi.mocked(cartAPI);

const makeStore = () =>
  configureStore({
    reducer: {
      cartState: cartReducer,
      userState: userReducer,
      commonState: commonReducer,
    },
    preloadedState: {
      userState: {
        user: {
          id: "user-1",
          email: "admin@soko.local",
          firstName: "Admin",
          lastName: "Soko",
          roles: ["ADMIN"],
        },
        token: "token-test",
        isAuthenticated: true,
        isLoading: false,
      },
    },
  });

const renderCheckout = (store = makeStore()) =>
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/checkout"]}>
        <Routes>
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation" element={<div>Commande confirmée</div>} />
          <Route path="/cart" element={<div>Page panier</div>} />
          <Route path="/auth/login" element={<div>Page connexion</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );

describe("CheckoutPage", () => {
  it("refuse une adresse vide avec un message clair", async () => {
    const serverItem = makeCartItem();
    localStorage.setItem("cart", JSON.stringify([serverItem]));
    mockedCartAPI.getCart.mockResolvedValue({
      id: "cart-1",
      items: [serverItem],
      totalAmount: serverItem.subTotal,
    });
    mockedOrderAPI.getAddresses.mockResolvedValue([]);

    renderCheckout();

    const saveButton = await screen.findByRole("button", { name: "Enregistrer" });
    fireEvent.click(saveButton);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      ADDRESS_REQUIRED_MESSAGE
    );
    expect(mockedOrderAPI.createAddress).not.toHaveBeenCalled();
  });

  it("vide le panier et ouvre la confirmation après la commande", async () => {
    const serverItem = makeCartItem({ quantity: 2, subTotal: 50 });
    localStorage.setItem("cart", JSON.stringify([serverItem]));
    mockedCartAPI.getCart.mockResolvedValue({
      id: "cart-1",
      items: [serverItem],
      totalAmount: 50,
    });
    mockedOrderAPI.getAddresses.mockResolvedValue([makeAddress()]);
    mockedOrderAPI.checkout.mockResolvedValue({
      id: "order-12345678",
      orderStatus: "CONFIRMED",
      totalAmount: 50,
    } as Order);
    const store = makeStore();

    renderCheckout(store);

    const continueButton = await screen.findByRole("button", {
      name: "Continuer vers le paiement",
    });
    await waitFor(() => expect(continueButton).toBeEnabled());
    fireEvent.click(continueButton);

    const confirmButton = await screen.findByRole("button", {
      name: "Confirmer la commande",
    });
    await waitFor(() => expect(confirmButton).toBeEnabled());
    fireEvent.click(confirmButton);

    expect(await screen.findByText("Commande confirmée")).toBeInTheDocument();
    expect(mockedOrderAPI.checkout).toHaveBeenCalledTimes(1);
    expect(store.getState().cartState.items).toEqual([]);
    expect(localStorage.getItem("cart")).toBe("[]");
  });
});
