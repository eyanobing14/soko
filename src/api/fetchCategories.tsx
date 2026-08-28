import apiClient from "./apiClient";
import type { Category } from "@/types";

export const fetchCategories = async (): Promise<Category[]> => {
  try {
    const result = await apiClient.get<Category[]>("/api/category");
    return result.data;
  } catch (err) {
    if (err instanceof Error) {
      console.error("Error fetching categories:", err.message);
    }
    throw err;
  }
};
