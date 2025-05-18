import React from "react";
import Navigation from "../navigation/Navigation";
import { Outlet } from "react-router";
function ShopApplicationWrapper() {
  return (
    <div>
      <Navigation />
      <Outlet />
    </div>
  );
}

export default ShopApplicationWrapper;
