import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Shop from "./Shop";
import ShopApplicationWrapper from "./components/pages/ShopApplicationWrapper";
import ProductListPage from "./components/pages/ProductlistPage/ProductListPage";
import ProductDetails from "./components/pages/ProductDetailPage/ProductDetails";
import store from "./store/store";
import AuthenticationWrapper from "./components/pages/AuthenticationWrapper";
import Login from "./components/pages/Login/Login";
import Register from "./components/pages/register/Register";
import Verify from "./components/pages/register/verify";
import ProfilePage from "./components/pages/Profile/ProfilePage";
import OrderHistory from "./components/pages/Profile/OrderHistory";
import ProtectedRoute from "./components/ProtectedRoute";
import CartPage from "./components/pages/Cart/CartPage";
import CheckoutPage from "./components/pages/Checkout/CheckoutPage";
import OrderConfirmation from "./components/pages/Checkout/OrderConfirmation";
import SearchPage from "./components/pages/Search/SearchPage";
import NotFoundPage from "./components/pages/NotFound/NotFoundPage";

const root = document.getElementById("root") as HTMLElement;

const router = createBrowserRouter([
  {
    element: <ShopApplicationWrapper />,
    children: [
      { path: "/", element: <Shop /> },
      { path: "/men", element: <ProductListPage categoryType="HOMMES" /> },
      { path: "/womens", element: <ProductListPage categoryType="FEMMES" /> },
      { path: "/enfants", element: <ProductListPage categoryType="ENFANTS" /> },
      { path: "/product/:productId", element: <ProductDetails /> },
      {
        path: "/profile",
        element: (
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/profile/orders",
        element: (
          <ProtectedRoute>
            <OrderHistory />
          </ProtectedRoute>
        ),
      },
      { path: "/cart", element: <CartPage /> },
      { path: "/search", element: <SearchPage /> },
      {
        path: "/checkout",
        element: (
          <ProtectedRoute>
            <CheckoutPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/order-confirmation",
        element: (
          <ProtectedRoute>
            <OrderConfirmation />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: "/auth/",
    element: <AuthenticationWrapper />,
    children: [
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "verify", element: <Verify /> },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);
