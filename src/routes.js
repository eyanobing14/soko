import { createBrowserRouter } from "react-router-dom";
import Shop from "./Shop.jsx";
import ProductListPage from "./components/pages/ProductlistPage/ProductListPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Shop />,
  },
  {
    path: "/mens",
    element: <ProductListPage />,
  },
  {
    path: "/womens",
    element: <ProductListPage />,
  },
]);
