import apiClient from "./apiClient";
import type { AuthResponse, User } from "@/types";

export const authAPI = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>("/api/auth/login", {
      email,
      password,
    });
    return response.data;
  },

  register: async (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>(
      "/api/auth/register",
      data
    );
    return response.data;
  },

  verify: async (email: string, code: string): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>("/api/auth/verify", {
      email,
      code,
    });
    return response.data;
  },

  getProfile: async (): Promise<User> => {
    const response = await apiClient.get<User>("/api/user/profile");
    return response.data;
  },

  updateProfile: async (data: Partial<User>): Promise<User> => {
    const response = await apiClient.put<User>("/api/user/profile", data);
    return response.data;
  },
};
