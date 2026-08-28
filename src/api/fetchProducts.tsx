import apiClient from "./apiClient";
import type { Product } from "@/types";

export const getAllProducts = async (
  id?: string,
  typeId?: string
): Promise<Product[]> => {
  let url = "/api/products";
  const params = new URLSearchParams();
  if (id) params.append("categoryId", id);
  if (typeId) params.append("typeId", typeId);
  const queryString = params.toString();
  if (queryString) url += `?${queryString}`;

  try {
    const result = await apiClient.get<Product[]>(url);
    return result.data;
  } catch (err) {
    console.error("Error fetching products:", err);
    return [];
  }
};
