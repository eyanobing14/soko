import apiClient from "./apiClient";
import type { Category } from "@/types";

export const categoryAPI = {
  getCategories: async (): Promise<Category[]> => {
    const response = await apiClient.get<Category[]>("/api/category");
    return response.data;
  },

  getCategoryById: async (id: string): Promise<Category> => {
    const response = await apiClient.get<Category>(`/api/category/${id}`);
    return response.data;
  },
};
