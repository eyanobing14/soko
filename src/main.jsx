import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./Shop.css";
import Shop from "./Shop.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Shop />
  </StrictMode>
);
