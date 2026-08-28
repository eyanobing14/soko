import React from "react";
import Navigation from "@/components/navigation/Navigation";
import { Outlet } from "react-router";
import Spinner from "@/components/Spinner/Spinner";
import { useAppSelector } from "@/hooks";

function AuthenticationWrapper() {
  const isLoading = useAppSelector((state) => state.commonState.isLoading);
  return (
    <div>
      <Navigation variant="auth" />
      <div className="flex px-16">
        <div className="w-[50%] lg:w-[60%] flex justify-center items-center bg-gray-200 rounded-2xl">
          <div className="bg-center h-[80%] bg-cover mt-4 items-center text-6xl">
            🛍️
          </div>
        </div>
        <div>
          <Outlet />
        </div>
        {isLoading && <Spinner />}
      </div>
    </div>
  );
}

export default AuthenticationWrapper;
