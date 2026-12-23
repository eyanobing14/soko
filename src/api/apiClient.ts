import axios from "axios";
import { getToken, logOut } from "@/utils/jwt";
import { API_BASE_URL } from "@/api/config";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Request interceptor - add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle 401
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const url: string = error.config?.url || "";
    const isAuthCall = url.startsWith("/api/auth/");
    if (error.response?.status === 401 && !isAuthCall) {
      logOut();
      window.location.href = "/auth/login";
    }
    return Promise.reject(error);
  }
);

export default apiClient;
