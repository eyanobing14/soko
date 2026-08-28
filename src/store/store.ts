import { combineReducers, configureStore } from "@reduxjs/toolkit";
import productReducer from "./features/productSlice";
import cartReducer from "./features/cartSlice";
import categoryReducer from "./features/categorySlice";
import commonReducer from "./features/commonSlice";
import userReducer from "./features/userSlice";
import orderReducer from "./features/orderSlice";

const rootReducer = combineReducers({
  productState: productReducer,
  cartState: cartReducer,
  categoryState: categoryReducer,
  commonState: commonReducer,
  userState: userReducer,
  orderState: orderReducer,
});

const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

export default store;
