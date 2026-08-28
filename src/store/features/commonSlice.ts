import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";

interface CommonState {
  isLoading: boolean;
  toast: {
    message: string;
    type: "success" | "error" | "info";
  } | null;
}

const initialState: CommonState = {
  isLoading: false,
  toast: null,
};

const commonSlice = createSlice({
  name: "commonState",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    showToast: (
      state,
      action: PayloadAction<{ message: string; type: "success" | "error" | "info" }>
    ) => {
      state.toast = action.payload;
    },
    hideToast: (state) => {
      state.toast = null;
    },
  },
});

export const { setLoading, showToast, hideToast } = commonSlice.actions;
export const selectIsLoading = (state: RootState) => state.commonState.isLoading;
export const selectToast = (state: RootState) => state.commonState.toast;

export default commonSlice.reducer;
