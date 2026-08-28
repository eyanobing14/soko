import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { User } from "@/types";
import type { RootState } from "../store";

interface UserState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const loadTokenFromStorage = (): string | null => {
  try {
    return localStorage.getItem("authToken");
  } catch {
    return null;
  }
};

const initialState: UserState = {
  user: null,
  token: loadTokenFromStorage(),
  isAuthenticated: !!loadTokenFromStorage(),
  isLoading: false,
};

interface LoginPayload {
  token: string;
  user: User;
}

const userSlice = createSlice({
  name: "userState",
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<LoginPayload>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.isLoading = false;
      localStorage.setItem("authToken", action.payload.token);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      localStorage.removeItem("authToken");
    },
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    setUserLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
  },
});

export const { loginSuccess, logout, updateUser, setUserLoading, setUser } =
  userSlice.actions;

export const selectCurrentUser = (state: RootState) => state.userState.user;
export const selectIsAuthenticated = (state: RootState) =>
  state.userState.isAuthenticated;
export const selectToken = (state: RootState) => state.userState.token;
export const selectUserLoading = (state: RootState) => state.userState.isLoading;

export default userSlice.reducer;
