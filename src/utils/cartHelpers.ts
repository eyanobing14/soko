import type { AppDispatch } from "@/store/store";
import { cartAPI, type CartResponse } from "@/api/CartService";
import {
  loadCartFromServer,
  readStoredCart,
} from "@/store/features/cartSlice";
import type { CartItem } from "@/types";

export const applyServerCart = (
  dispatch: AppDispatch,
  res: CartResponse
): CartItem[] => {
  dispatch(loadCartFromServer(res.items));
  return res.items;
};

export const refreshServerCart = async (
  dispatch: AppDispatch
): Promise<CartItem[]> => {
  const res = await cartAPI.getCart();
  return applyServerCart(dispatch, res);
};

/**
 * A la connexion : chaque article du panier local (invite) est envoye au
 * panier serveur, puis le panier local est efface et le panier serveur charge.
 */
export const mergeLocalCartIntoServer = async (
  dispatch: AppDispatch
): Promise<CartItem[]> => {
  const localItems = readStoredCart();
  for (const item of localItems) {
    try {
      await cartAPI.addToCart({
        productId: item.product.id,
        variantId: item.variant.id,
        quantity: item.quantity,
      });
    } catch {
      // Article supprime ou stock insuffisant : on continue avec les autres
    }
  }
  localStorage.removeItem("cart");
  return refreshServerCart(dispatch);
};
