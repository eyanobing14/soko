import React from "react";
import Navigation from "../navigation/Navigation";
import Spinner from "../Spinner/Spinner";
import { Outlet } from "react-router";
import { useSelector } from "react-redux";

function ShopApplicationWrapper() {
  const isLoading = useSelector((state) => state?.commonState?.isLoading);
  return (
    <div>
      <Navigation />
      <Outlet />
      {isLoading && <Spinner />}
    </div>
  );
}

export default ShopApplicationWrapper;
