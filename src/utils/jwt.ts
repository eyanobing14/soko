import { jwtDecode } from "jwt-decode";

interface DecodedToken {
  exp: number;
  sub: string;
  roles: string[];
}

export const isTokenValid = (): boolean => {
  const token = localStorage.getItem("authToken");
  if (!token) return false;

  try {
    const decoded = jwtDecode<DecodedToken>(token);
    const currentTime = Date.now() / 1000;
    return decoded.exp > currentTime;
  } catch {
    return false;
  }
};

export const saveToken = (token: string): void => {
  localStorage.setItem("authToken", token);
};

export const logOut = (): void => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("cart");
};

export const getToken = (): string | null => {
  return localStorage.getItem("authToken");
};

export const getUserFromToken = (): { email: string; roles: string[] } | null => {
  const token = localStorage.getItem("authToken");
  if (!token) return null;

  try {
    const decoded = jwtDecode<DecodedToken>(token);
    return {
      email: decoded.sub,
      roles: decoded.roles || [],
    };
  } catch {
    return null;
  }
};
