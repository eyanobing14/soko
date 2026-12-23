import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router";
import Navigation from "@/components/navigation/Navigation";
import cartReducer from "@/store/features/cartSlice";

vi.mock("@/hooks", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/hooks")>();
  return {
    ...actual,
    useAuth: () => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      logout: vi.fn(),
    }),
  };
});

const renderNavigation = () => {
  const store = configureStore({
    reducer: { cartState: cartReducer },
  });
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/men"]}>
        <Navigation />
      </MemoryRouter>
    </Provider>
  );
};

describe("Navigation", () => {
  it("ouvre le menu mobile puis le ferme avec Échap et rend le focus au bouton", () => {
    renderNavigation();
    const toggle = screen.getByRole("button", { name: "Ouvrir le menu" });
    fireEvent.click(toggle);

    const closeButton = screen.getByRole("button", { name: "Fermer le menu" });
    expect(closeButton).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("menu-mobile")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });

    const reopenedToggle = screen.getByRole("button", { name: "Ouvrir le menu" });
    expect(reopenedToggle).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById("menu-mobile")).not.toBeInTheDocument();
    expect(reopenedToggle).toHaveFocus();
  });

  it("donne un nom accessible à la recherche et au panier", () => {
    renderNavigation();
    expect(
      screen.getAllByRole("textbox", { name: "Rechercher un produit" }).length
    ).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /Panier/ }).length).toBeGreaterThan(0);
  });
});
