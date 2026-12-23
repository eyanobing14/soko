import apiClient from "./apiClient";
import { API_BASE_URL } from "@/api/config";
import type { Product, PaginatedResponse } from "@/types";

export { API_BASE_URL };

export const API_URLS = {
  GET_PRODUCTS: "/api/products",
  GET_PRODUCT: (id: string) => `/api/product/${id}`,
  GET_CATEGORIES: "/api/category",
  GET_CATEGORY: (id: string) => `/api/category/${id}`,
  SEARCH_PRODUCTS: "/api/products/search",
};

export const getAllProducts = async (
  categoryId?: string,
  typeId?: string
): Promise<Product[]> => {
  let url = API_URLS.GET_PRODUCTS;
  const params = new URLSearchParams();
  if (categoryId) params.append("categoryId", categoryId);
  if (typeId) params.append("typeId", typeId);
  const queryString = params.toString();
  if (queryString) url += `?${queryString}`;

  const response = await apiClient.get<Product[]>(url);
  return response.data;
};

export const getProductById = async (id: string): Promise<Product> => {
  const response = await apiClient.get<Product>(API_URLS.GET_PRODUCT(id));
  return response.data;
};

export const searchProducts = async (
  query: string,
  page: number = 0,
  size: number = 20
): Promise<PaginatedResponse<Product>> => {
  const response = await apiClient.get<PaginatedResponse<Product>>(
    API_URLS.SEARCH_PRODUCTS,
    { params: { q: query, page, size } }
  );
  return response.data;
};
