import apiClient from "./apiClient";
import type { Order, OrderStatus, User } from "@/types";

export const adminAPI = {
  getUsers: async (): Promise<User[]> => {
    const response = await apiClient.get<User[]>("/api/admin/users");
    return response.data;
  },

  getOrders: async (): Promise<Order[]> => {
    const response = await apiClient.get<Order[]>("/api/admin/orders");
    return response.data;
  },

  getOrderById: async (id: string): Promise<Order> => {
    const response = await apiClient.get<Order>(`/api/admin/orders/${id}`);
    return response.data;
  },

  updateOrderStatus: async (
    id: string,
    status: OrderStatus
  ): Promise<Order> => {
    const response = await apiClient.put<Order>(
      `/api/admin/orders/${id}/status`,
      { status }
    );
    return response.data;
  },
};
