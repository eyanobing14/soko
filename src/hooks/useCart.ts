import { useCallback, useState } from "react";
import { useAppDispatch } from "./useAppDispatch";
import { useAppSelector } from "./useAppSelector";
import { useAuth } from "./useAuth";
import {
  addToCart as addLocalItem,
  clearCart as clearLocalCart,
  removeFromCart as removeLocalItem,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
  updateQuantity as updateLocalQuantity,
} from "@/store/features/cartSlice";
import { cartAPI } from "@/api/CartService";
import {
  applyServerCart,
  refreshServerCart,
} from "@/utils/cartHelpers";
import { getApiErrorMessage } from "@/utils/apiError";
import type { Product, ProductVariant } from "@/types";

export const useCart = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAuth();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const count = useAppSelector(selectCartCount);
  const [error, setError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  const refresh = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      await refreshServerCart(dispatch);
    } catch (err) {
      setError(getApiErrorMessage(err, "Impossible de charger le panier."));
    }
  }, [dispatch, isAuthenticated]);

  const addItem = useCallback(
    async (product: Product, variant: ProductVariant, quantity = 1) => {
      setError(null);
      if (isAuthenticated) {
        setIsBusy(true);
        try {
          const res = await cartAPI.addToCart({
            productId: product.id,
            variantId: variant.id,
            quantity,
          });
          applyServerCart(dispatch, res);
        } catch (err) {
          const message = getApiErrorMessage(
            err,
            "Impossible d'ajouter ce produit au panier."
          );
          setError(message);
          throw new Error(message);
        } finally {
          setIsBusy(false);
        }
      } else {
        dispatch(
          addLocalItem({
            product,
            variant,
            quantity,
            price: variant.price ?? product.price,
          })
        );
      }
    },
    [dispatch, isAuthenticated]
  );

  const updateQuantity = useCallback(
    async (variantId: string, quantity: number) => {
      setError(null);
      if (!isAuthenticated) {
        dispatch(updateLocalQuantity({ variantId, quantity }));
        return;
      }
      try {
        const res = await cartAPI.updateQuantity(variantId, quantity);
        applyServerCart(dispatch, res);
      } catch (err) {
        setError(getApiErrorMessage(err, "Impossible de modifier la quantité."));
      }
    },
    [dispatch, isAuthenticated]
  );

  const removeItem = useCallback(
    async (productId: string, variantId: string) => {
      setError(null);
      if (!isAuthenticated) {
        dispatch(removeLocalItem({ productId, variantId }));
        return;
      }
      try {
        const res = await cartAPI.removeFromCart(variantId);
        applyServerCart(dispatch, res);
      } catch (err) {
        setError(getApiErrorMessage(err, "Impossible de retirer cet article."));
      }
    },
    [dispatch, isAuthenticated]
  );

  const clear = useCallback(async () => {
    setError(null);
    if (!isAuthenticated) {
      dispatch(clearLocalCart());
      return;
    }
    try {
      await cartAPI.clearCart();
      dispatch(clearLocalCart());
    } catch (err) {
      setError(getApiErrorMessage(err, "Impossible de vider le panier."));
    }
  }, [dispatch, isAuthenticated]);

  const clearError = useCallback(() => setError(null), []);

  return {
    items,
    total,
    count,
    error,
    isBusy,
    refresh,
    addItem,
    updateQuantity,
    removeItem,
    clear,
    clearError,
  };
};
