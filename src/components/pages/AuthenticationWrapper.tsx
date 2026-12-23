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
      <div className="flex flex-col lg:flex-row px-4 sm:px-8 lg:px-16">
        <div className="hidden lg:flex lg:w-[55%] justify-center items-center bg-gray-200 rounded-2xl">
          <div className="bg-center h-[80%] bg-cover mt-4 items-center text-6xl">
            🛍️
          </div>
        </div>
        <div className="w-full lg:w-[45%] py-8">
          <Outlet />
        </div>
        {isLoading && <Spinner />}
      </div>
    </div>
  );
}

export default AuthenticationWrapper;
