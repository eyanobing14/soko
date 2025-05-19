import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import Shop from "./Shop";
import ShopApplicationWrapper from "./components/pages/ShopApplicationWrapper.jsx";
import ProductListPage from "./components/pages/ProductlistPage/ProductListPage.jsx";
import ProductDetails from "./components/pages/ProductDetailPage/ProductDetails.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { loadProductById } from "./routes/products.jsx";
const root = document.getElementById("root");

const router = createBrowserRouter([
  {
    element: <ShopApplicationWrapper />,
    children: [
      { path: "/", element: <Shop /> },
      { path: "/men", element: <ProductListPage categoryType="HOMMES" /> },
      { path: "/womens", element: <ProductListPage categoryType="FEMMES" /> },
      { path: "/enfants", element: <ProductListPage categoryType="ENFANTS" /> },
      {
        path: "/product/:productId",
        element: <ProductDetails />,
        loader: loadProductById,
      },
    ],
  },
]);

ReactDOM.createRoot(root).render(<RouterProvider router={router} />);
