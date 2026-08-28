import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Category } from "@/types";
import type { RootState } from "../store";

interface CategoryState {
  categories: Category[];
  isLoading: boolean;
}

const initialState: CategoryState = {
  categories: [],
  isLoading: false,
};

const categorySlice = createSlice({
  name: "categoryState",
  initialState,
  reducers: {
    loadCategories: (state, action: PayloadAction<Category[]>) => {
      state.categories = action.payload;
      state.isLoading = false;
    },
    setCategoryLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { loadCategories, setCategoryLoading } = categorySlice.actions;
export const selectCategories = (state: RootState) =>
  state.categoryState.categories;

export default categorySlice.reducer;
