import apiClient from "./apiClient";
import type { Order, Address } from "@/types";

export interface CheckoutRequest {
  addressId: string;
  paymentMethod: string;
  totalAmount: number;
  discount: number;
  expectedDeliveryDate: Date;
  orderItemRequests: {
    productId: string;
    productVariantId: string;
    quantity: number;
  }[];
}

export interface AddressInput {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber?: string;
  country?: string;
}

export const orderAPI = {
  checkout: async (data: CheckoutRequest): Promise<Order> => {
    const response = await apiClient.post<Order>("/api/orders", data);
    return response.data;
  },

  getOrders: async (): Promise<Order[]> => {
    const response = await apiClient.get<Order[]>("/api/orders");
    return response.data;
  },

  getOrderById: async (id: string): Promise<Order> => {
    const response = await apiClient.get<Order>(`/api/orders/${id}`);
    return response.data;
  },

  getAddresses: async (): Promise<Address[]> => {
    const response = await apiClient.get<Address[]>("/api/addresses");
    return response.data;
  },

  createAddress: async (data: AddressInput): Promise<Address> => {
    const response = await apiClient.post<Address>("/api/addresses", data);
    return response.data;
  },

  updateAddress: async (
    id: string,
    data: Partial<AddressInput>
  ): Promise<Address> => {
    const response = await apiClient.put<Address>(`/api/addresses/${id}`, data);
    return response.data;
  },

  deleteAddress: async (id: string): Promise<void> => {
    await apiClient.delete(`/api/addresses/${id}`);
  },
};
