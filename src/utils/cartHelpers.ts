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
  const failedItems: CartItem[] = [];
  for (const item of localItems) {
    try {
      await cartAPI.addToCart({
        productId: item.product.id,
        variantId: item.variant.id,
        quantity: item.quantity,
      });
    } catch {
      // Article supprime ou stock insuffisant : on le garde pour ne pas le perdre
      failedItems.push(item);
    }
  }
  try {
    if (failedItems.length > 0) {
      localStorage.setItem("cart", JSON.stringify(failedItems));
    } else {
      localStorage.removeItem("cart");
    }
  } catch {
    // stockage indisponible : le panier serveur reste charge
  }
  return refreshServerCart(dispatch);
};
