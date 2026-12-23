import { useAppSelector } from "./useAppSelector";
import { useAppDispatch } from "./useAppDispatch";
import { loginSuccess, logout, updateUser } from "@/store/features/userSlice";
import { clearCart as clearLocalCart } from "@/store/features/cartSlice";
import { authAPI, type RegisterRequest } from "@/api/AuthService";
import { mergeLocalCartIntoServer } from "@/utils/cartHelpers";
import type { User } from "@/types";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isLoading } = useAppSelector(
    (state) => state.userState
  );

  const login = async (email: string, password: string) => {
    const response = await authAPI.login(email, password);
    dispatch(loginSuccess({ token: response.token, user: response.user }));
    try {
      await mergeLocalCartIntoServer(dispatch);
    } catch {
      // Le panier sera recharge plus tard
    }
    return response;
  };

  const register = async (data: RegisterRequest) => {
    return await authAPI.register(data);
  };

  const verify = async (email: string, code: string) => {
    const response = await authAPI.verify(email, code);
    dispatch(loginSuccess({ token: response.token, user: response.user }));
    try {
      await mergeLocalCartIntoServer(dispatch);
    } catch {
      // Le panier sera recharge plus tard
    }
    return response;
  };

  const logoutUser = () => {
    dispatch(logout());
    dispatch(clearLocalCart());
  };

  const updateProfile = async (data: Partial<User>) => {
    const updatedUser = await authAPI.updateProfile(data);
    dispatch(updateUser(updatedUser));
    return updatedUser;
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
