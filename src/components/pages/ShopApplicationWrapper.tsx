import React, { useEffect } from "react";
import Navigation from "@/components/navigation/Navigation";
import Spinner from "@/components/Spinner/Spinner";
import { Outlet } from "react-router";
import { useAppDispatch, useAppSelector } from "@/hooks";
import {
  selectCurrentUser,
  selectToken,
  logout,
  setUser,
} from "@/store/features/userSlice";
import { authAPI } from "@/api/AuthService";
import { refreshServerCart } from "@/utils/cartHelpers";

function ShopApplicationWrapper() {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector((state) => state.commonState.isLoading);
  const token = useAppSelector(selectToken);
  const user = useAppSelector(selectCurrentUser);

  useEffect(() => {
    if (!token) return;
    let active = true;

    const loadSession = async () => {
      if (!user) {
        try {
          const profile = await authAPI.getProfile();
          if (active) dispatch(setUser(profile));
        } catch {
          if (active) dispatch(logout());
          return;
        }
      }
      try {
        await refreshServerCart(dispatch);
      } catch {
        // Panier rechargeable plus tard
      }
    };

    loadSession();
    return () => {
      active = false;
    };
  }, [token, user, dispatch]);

  return (
    <div>
      <Navigation />
      <Outlet />
      {isLoading && <Spinner />}
    </div>
  );
}

export default ShopApplicationWrapper;
