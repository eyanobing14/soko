import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/types";
import type { RootState } from "../store";

interface ProductState {
  products: Product[];
  selectedProduct: Product | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  selectedProduct: null,
  isLoading: false,
  error: null,
};

const productSlice = createSlice({
  name: "productState",
  initialState,
  reducers: {
    loadProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
      state.isLoading = false;
    },
    setSelectedProduct: (state, action: PayloadAction<Product | null>) => {
      state.selectedProduct = action.payload;
    },
    setProductLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setProductError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  loadProducts,
  setSelectedProduct,
  setProductLoading,
  setProductError,
} = productSlice.actions;

export const selectProducts = (state: RootState) => state.productState.products;
export const selectSelectedProduct = (state: RootState) =>
  state.productState.selectedProduct;
export const selectProductLoading = (state: RootState) =>
  state.productState.isLoading;

export default productSlice.reducer;
