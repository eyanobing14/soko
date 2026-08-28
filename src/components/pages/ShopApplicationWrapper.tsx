import React from "react";
import Navigation from "@/components/navigation/Navigation";
import Spinner from "@/components/Spinner/Spinner";
import { Outlet } from "react-router";
import { useAppSelector } from "@/hooks";

function ShopApplicationWrapper() {
  const isLoading = useAppSelector((state) => state.commonState.isLoading);
  return (
    <div>
      <Navigation />
      <Outlet />
      {isLoading && <Spinner />}
    </div>
  );
}

export default ShopApplicationWrapper;
