import { createBrowserRouter } from "react-router-dom";
import Shop from "./Shop";
import ProductListPage from "./components/pages/ProductlistPage/ProductListPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Shop />,
  },
  {
    path: "/mens",
    element: <ProductListPage categoryType="HOMMES" />,
  },
  {
    path: "/womens",
    element: <ProductListPage categoryType="FEMMES" />,
  },
]);
