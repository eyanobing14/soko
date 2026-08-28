import apiClient from "./apiClient";

interface AuthBody {
  userName?: string;
  email?: string;
  password: string;
}

interface RegisterBody extends AuthBody {
  firstName: string;
  lastName: string;
}

interface VerifyBody {
  email: string;
  code: string;
}

export const loginAPI = async (body: AuthBody) => {
  const response = await apiClient.post("/api/auth/login", body);
  return response.data;
};

export const registerAPI = async (body: RegisterBody) => {
  const response = await apiClient.post("/api/auth/register", body);
  return response.data;
};

export const verifyAPI = async (body: VerifyBody) => {
  const response = await apiClient.post("/api/auth/verify", body);
  return response.data;
};
