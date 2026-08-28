import { useAppSelector } from "./useAppSelector";
import { useAppDispatch } from "./useAppDispatch";
import { loginSuccess, logout } from "@/store/features/userSlice";
import { authAPI } from "@/api/AuthService";
import type { User } from "@/types";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isLoading } = useAppSelector(
    (state) => state.userState
  );

  const login = async (email: string, password: string) => {
    const response = await authAPI.login(email, password);
    dispatch(loginSuccess({ token: response.token, user: response.user }));
    return response;
  };

  const register = async (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) => {
    return await authAPI.register(data);
  };

  const verify = async (email: string, code: string) => {
    const response = await authAPI.verify(email, code);
    dispatch(loginSuccess({ token: response.token, user: response.user }));
    return response;
  };

  const logoutUser = () => {
    dispatch(logout());
  };

  const updateProfile = async (data: Partial<User>) => {
    const updatedUser = await authAPI.updateProfile(data);
    dispatch(loginSuccess({ token: "", user: updatedUser }));
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    verify,
    logout: logoutUser,
    updateProfile,
  };
};
