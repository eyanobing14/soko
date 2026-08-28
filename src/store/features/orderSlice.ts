import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Order } from "@/types";
import type { RootState } from "../store";

interface OrderState {
  orders: Order[];
  selectedOrder: Order | null;
  isLoading: boolean;
}

const initialState: OrderState = {
  orders: [],
  selectedOrder: null,
  isLoading: false,
};

const orderSlice = createSlice({
  name: "orderState",
  initialState,
  reducers: {
    loadOrders: (state, action: PayloadAction<Order[]>) => {
      state.orders = action.payload;
      state.isLoading = false;
    },
    setSelectedOrder: (state, action: PayloadAction<Order | null>) => {
      state.selectedOrder = action.payload;
    },
    setOrderLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    addOrder: (state, action: PayloadAction<Order>) => {
      state.orders.unshift(action.payload);
    },
  },
});

export const { loadOrders, setSelectedOrder, setOrderLoading, addOrder } =
  orderSlice.actions;

export const selectOrders = (state: RootState) => state.orderState.orders;
export const selectSelectedOrder = (state: RootState) =>
  state.orderState.selectedOrder;
export const selectOrderLoading = (state: RootState) =>
  state.orderState.isLoading;

export default orderSlice.reducer;
