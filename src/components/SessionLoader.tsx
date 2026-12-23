import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks";
import {
  logout,
  selectCurrentUser,
  selectToken,
  setUser,
} from "@/store/features/userSlice";
import { authAPI } from "@/api/AuthService";
import { refreshServerCart } from "@/utils/cartHelpers";

interface SessionLoaderProps {
  children: React.ReactNode;
}

/**
 * Recharge le profil et le panier serveur au demarrage quand un jeton existe.
 * Attend le profil avant d'afficher les pages protegees (ex. /admin).
 */
function SessionLoader({ children }: SessionLoaderProps) {
  const dispatch = useAppDispatch();
  const token = useAppSelector(selectToken);
  const user = useAppSelector(selectCurrentUser);
  const [isReady, setIsReady] = useState(!token);

  useEffect(() => {
    if (!token) {
      setIsReady(true);
      return;
    }
    let active = true;

    const loadSession = async () => {
      if (!user) {
        try {
          const profile = await authAPI.getProfile();
          if (!active) return;
          dispatch(setUser(profile));
        } catch {
          if (active) {
            dispatch(logout());
            setIsReady(true);
          }
          return;
        }
      }
      try {
        await refreshServerCart(dispatch);
      } catch {
        // Panier rechargeable plus tard
      }
      if (active) setIsReady(true);
    };

    loadSession();
    return () => {
      active = false;
    };
  }, [token, user, dispatch]);

  if (!isReady) {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-gray-600"
        role="status"
        aria-live="polite"
      >
        Chargement...
      </div>
    );
  }

  return <>{children}</>;
}

export default SessionLoader;
