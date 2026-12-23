import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { CartItem, Product, ProductVariant } from "@/types";
import type { RootState } from "../store";

interface CartState {
  items: CartItem[];
}

const loadCartFromStorage = (): CartItem[] => {
  try {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveCartToStorage = (items: CartItem[]) => {
  try {
    localStorage.setItem("cart", JSON.stringify(items));
  } catch {
    // stockage indisponible : le panier reste en memoire
  }
};

export const readStoredCart = (): CartItem[] => loadCartFromStorage();

const initialState: CartState = {
  items: loadCartFromStorage(),
};

interface AddToCartPayload {
  product: Product;
  variant: ProductVariant;
  quantity: number;
  price: number;
}

interface UpdateQuantityPayload {
  variantId: string;
  quantity: number;
}

interface RemoveFromCartPayload {
  productId: string;
  variantId: string;
}

const cartSlice = createSlice({
  name: "cartState",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<AddToCartPayload>) => {
      const existing = state.items.find(
        (item) => item.variant.id === action.payload.variant.id
      );
      if (existing) {
        existing.quantity += action.payload.quantity;
        existing.subTotal = existing.quantity * existing.price;
      } else {
        state.items.push({
          ...action.payload,
          subTotal: action.payload.quantity * action.payload.price,
        });
      }
      saveCartToStorage(state.items);
    },
    removeFromCart: (state, action: PayloadAction<RemoveFromCartPayload>) => {
      state.items = state.items.filter(
        (item) =>
          !(
            item.product.id === action.payload.productId &&
            item.variant.id === action.payload.variantId
          )
      );
      saveCartToStorage(state.items);
    },
    updateQuantity: (state, action: PayloadAction<UpdateQuantityPayload>) => {
      const item = state.items.find(
        (i) => i.variant.id === action.payload.variantId
      );
      if (item) {
        item.quantity = action.payload.quantity;
        item.subTotal = item.quantity * item.price;
      }
      saveCartToStorage(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      saveCartToStorage(state.items);
    },
    // Panier serveur : on ne l'ecrit pas dans localStorage (reserve aux invites)
    loadCartFromServer: (state, action: PayloadAction<CartItem[]>) => {
      state.items = action.payload;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  loadCartFromServer,
} = cartSlice.actions;

export const selectCartItems = (state: RootState) => state.cartState.items;
export const selectCartCount = (state: RootState) =>
  state.cartState.items.reduce((acc, item) => acc + item.quantity, 0);
export const selectCartTotal = (state: RootState) =>
  state.cartState.items.reduce((acc, item) => acc + item.subTotal, 0);

export default cartSlice.reducer;
