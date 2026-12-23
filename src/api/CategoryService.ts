import apiClient from "./apiClient";
import type { Category } from "@/types";

export interface CategoryTypeInput {
  name: string;
  code: string;
  description: string;
}

export interface CategoryInput {
  name: string;
  code: string;
  description: string;
  categoryTypeList?: CategoryTypeInput[];
}

export const categoryAPI = {
  getCategories: async (): Promise<Category[]> => {
    const response = await apiClient.get<Category[]>("/api/category");
    return response.data;
  },

  getCategoryById: async (id: string): Promise<Category> => {
    const response = await apiClient.get<Category>(`/api/category/${id}`);
    return response.data;
  },

  createCategory: async (data: CategoryInput): Promise<Category> => {
    const response = await apiClient.post<Category>("/api/category", data);
    return response.data;
  },

  updateCategory: async (
    id: string,
    data: CategoryInput
  ): Promise<Category> => {
    const response = await apiClient.put<Category>(`/api/category/${id}`, data);
    return response.data;
  },

  deleteCategory: async (id: string): Promise<void> => {
    await apiClient.delete(`/api/category/${id}`);
  },
};
