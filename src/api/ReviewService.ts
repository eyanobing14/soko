import apiClient from "./apiClient";
import type { Review } from "@/types";

export interface CreateReviewRequest {
  productId: string;
  rating: number;
  comment: string;
}

export const reviewAPI = {
  getReviewsByProduct: async (productId: string): Promise<Review[]> => {
    const response = await apiClient.get<Review[]>(
      `/api/reviews/product/${productId}`
    );
    return response.data;
  },

  createReview: async (data: CreateReviewRequest): Promise<Review> => {
    const response = await apiClient.post<Review>("/api/reviews", data);
    return response.data;
  },

  deleteReview: async (id: string): Promise<void> => {
    await apiClient.delete(`/api/reviews/${id}`);
  },

  getProductRating: async (
    productId: string
  ): Promise<{ average: number; count: number }> => {
    const response = await apiClient.get<{ average: number; count: number }>(
      `/api/reviews/product/${productId}/rating`
    );
    return response.data;
  },
};
