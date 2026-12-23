import axios from "axios";

interface ApiErrorBody {
  message?: string;
}

export const getApiErrorMessage = (err: unknown, fallback: string): string => {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as ApiErrorBody | undefined;
    if (data?.message) {
      return data.message;
    }
  }
  return fallback;
};
