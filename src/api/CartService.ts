import apiClient from "./apiClient";
import type { CartItem } from "@/types";

export interface CartResponse {
  id: string;
  items: CartItem[];
  totalAmount: number;
}

export const cartAPI = {
  getCart: async (): Promise<CartResponse> => {
    const response = await apiClient.get<CartResponse>("/api/cart");
    return response.data;
  },

  addToCart: async (data: {
    productId: string;
    variantId: string;
    quantity: number;
  }): Promise<CartResponse> => {
    const response = await apiClient.post<CartResponse>("/api/cart/items", data);
    return response.data;
  },

  updateQuantity: async (
    variantId: string,
    quantity: number
  ): Promise<CartResponse> => {
    const response = await apiClient.put<CartResponse>(
      `/api/cart/items/${variantId}`,
      { quantity }
    );
    return response.data;
  },

  removeFromCart: async (variantId: string): Promise<CartResponse> => {
    const response = await apiClient.delete<CartResponse>(
      `/api/cart/items/${variantId}`
    );
    return response.data;
  },

  clearCart: async (): Promise<void> => {
    await apiClient.delete("/api/cart");
  },
};
