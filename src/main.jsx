import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import Shop from "./Shop";
import ShopApplicationWrapper from "./components/pages/ShopApplicationWrapper.jsx";
import ProductListPage from "./components/pages/ProductlistPage/ProductListPage.jsx";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route element={<ShopApplicationWrapper />}>
        {" "}
        <Route path="/" element={<Shop />} />
        <Route path="/men" element={<ProductListPage />} />
        <Route path="/womens" element={<ProductListPage />} />
        <Route path="/enfants" element={<ProductListPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
