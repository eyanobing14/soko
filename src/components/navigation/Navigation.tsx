import React, { useState, useEffect, useRef } from "react";
import "./Navigation.css";
import { NavLink, Link, useLocation } from "react-router";
import { useAppSelector, useAuth } from "@/hooks";
import { selectCartCount } from "@/store/features/cartSlice";
import { IconCart, IconClose, IconUser } from "@/components/ui/Icons";
import SearchForm from "@/components/ui/SearchForm";

interface NavigationProps {
  variant?: "default" | "auth";
}

const links = [
  { to: "/", label: "Accueil" },
  { to: "/men", label: "Homme" },
  { to: "/womens", label: "Femme" },
  { to: "/enfants", label: "Enfants" },
];

function Navigation({ variant = "default" }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const cartCount = useAppSelector(selectCartCount);
  const { isAuthenticated, user } = useAuth();
  const isAdmin = user?.roles?.includes("ADMIN") ?? false;
  const location = useLocation();
  const isHome = location.pathname === "/";
  const showHeaderSearch = variant === "default" && location.pathname !== "/";
  const [isOverHero, setIsOverHero] = useState(isHome);

  useEffect(() => {
    const updateHeaderTheme = () => {
      if (!isHome) {
        setIsOverHero(false);
        return;
      }
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      if (!hero) {
        setIsOverHero(false);
        return;
      }
      const headerHeight = headerRef.current?.offsetHeight ?? 68;
      const fadeHeight =
        parseFloat(getComputedStyle(hero, "::after").height) || 0;
      setIsOverHero(
        hero.getBoundingClientRect().bottom > headerHeight + fadeHeight * 0.5
      );
    };

    updateHeaderTheme();
    window.addEventListener("scroll", updateHeaderTheme, { passive: true });
    window.addEventListener("resize", updateHeaderTheme);
    return () => {
      window.removeEventListener("scroll", updateHeaderTheme);
      window.removeEventListener("resize", updateHeaderTheme);
    };
  }, [isHome]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const menuRoot = headerRef.current?.querySelector("#menu-mobile");
    const focusRoot = menuRoot ?? headerRef.current;
    const getFocusable = () =>
      Array.from(
        focusRoot?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled])'
        ) ?? []
      ).filter((node) => node.offsetParent !== null);

    const focusTimer = window.setTimeout(() => {
      getFocusable()[0]?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const nodes = getFocusable();
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const iconLinkClass = `h-11 w-11 items-center justify-center rounded-full inline-flex transition-colors ${
    isOverHero
      ? "text-white hover:bg-white/10"
      : "text-gray-600 hover:text-black hover:bg-gray-100"
  }`;

  const icons = (
    <ul className="flex items-center gap-1 sm:gap-2" aria-label="Actions du compte">
      <li>
        <Link
          to={isAuthenticated ? "/profile" : "/auth/login"}
          aria-label="Compte"
          className={iconLinkClass}
        >
          <IconUser className="w-5 h-5" />
        </Link>
      </li>
      <li>
        <Link
          to="/cart"
          aria-label="Panier"
          className={`${iconLinkClass} relative`}
        >
          <IconCart className="w-5 h-5" />
          {cartCount > 0 && (
            <span
              className={`absolute top-0 right-0 text-xs leading-none rounded-full min-w-4 h-4 px-1 flex items-center justify-center ${
                isOverHero ? "bg-white text-ink" : "bg-black text-white"
              }`}
              aria-label={`${cartCount} article${cartCount > 1 ? "s" : ""} dans le panier`}
            >
              {cartCount}
            </span>
          )}
        </Link>
      </li>
    </ul>
  );

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full backdrop-blur-xl transition-colors duration-300 ${
        isOverHero
          ? "site-header--over-hero bg-white/5"
          : "bg-white lg:bg-white/70"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-black focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Aller au contenu principal
      </a>
      <nav aria-label="Navigation principale">
      <div className="flex items-center justify-between gap-4 px-4 sm:px-8 lg:px-16 py-3 lg:py-4">
        <Link
          to="/"
          aria-label="SOKO, retour à l'accueil"
          className="inline-flex min-h-11 items-center"
        >
          <span
            className={`text-2xl font-bold tracking-tight transition-colors duration-300 ${
              isOverHero ? "text-white" : "text-gray-900"
            }`}
          >
            SOKO
          </span>
        </Link>

        {variant === "default" && (
          <div className="hidden lg:flex flex-1 items-center justify-between gap-6 xl:gap-10 pl-8">
            <ul
              className={`flex items-center gap-6 xl:gap-8 nav-items ${
                isOverHero ? "nav-items--light" : ""
              }`}
            >
              {links.map((link) => (
                <li
                  key={link.to}
                  className={
                    isOverHero
                      ? "text-white/80 hover:text-white"
                      : "text-gray-600 hover:text-black"
                  }
                >
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) =>
                      `inline-flex min-h-11 items-center ${
                        isActive
                          ? `active-link${isOverHero ? " active-link--light" : ""}`
                          : ""
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              {isAdmin && (
                <li
                  className={
                    isOverHero
                      ? "text-white/80 hover:text-white"
                      : "text-gray-600 hover:text-black"
                  }
                >
                  <NavLink
                    to="/admin"
                    className={({ isActive }) =>
                      `inline-flex min-h-11 items-center ${
                        isActive
                          ? `active-link${isOverHero ? " active-link--light" : ""}`
                          : ""
                      }`
                    }
                  >
                    Administration
                  </NavLink>
                </li>
              )}
            </ul>
            <div className="flex items-center gap-3 xl:gap-5">
              {icons}
            </div>
          </div>
        )}

        {variant === "auth" && (
          <ul className="flex items-center gap-4 sm:gap-6 nav-items">
            <li className="text-gray-600 hover:text-black">
              <NavLink
                to="/auth/login"
                className={({ isActive }) =>
                      `inline-flex min-h-11 items-center ${isActive ? "active-link" : ""}`
                    }
              >
                Connexion
              </NavLink>
            </li>
            <li className="text-gray-600 hover:text-black">
              <NavLink
                to="/auth/register"
                className={({ isActive }) =>
                      `inline-flex min-h-11 items-center ${isActive ? "active-link" : ""}`
                    }
              >
                Inscription
              </NavLink>
            </li>
          </ul>
        )}

        {variant === "default" && (
          <div className="flex items-center gap-2 lg:hidden">
            {icons}
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileOpen}
              aria-controls="menu-mobile"
              onClick={() => setMobileOpen((open) => !open)}
              className={`flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full transition-colors ${
                isOverHero
                  ? "text-white hover:bg-white/10"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span
                className={`h-0.5 w-5 bg-current transition-transform ${mobileOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`h-0.5 w-5 bg-current transition-opacity ${mobileOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`h-0.5 w-5 bg-current transition-transform ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </button>
          </div>
        )}
      </div>

      {showHeaderSearch && (
        <div className="border-t border-gray-100 px-4 pb-3 pt-2 sm:px-8 sm:pb-4 sm:pt-3 lg:px-16">
          <div className="mx-auto w-full max-w-3xl">
            <SearchForm onSearch={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      {variant === "default" && mobileOpen && (
        <div
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 z-[100] flex h-dvh w-full flex-col overflow-y-auto bg-white lg:hidden"
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-8">
            <Link
              to="/"
              aria-label="SOKO, retour à l'accueil"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-11 items-center"
            >
              <span className="text-2xl font-bold tracking-tight text-gray-900">
                SOKO
              </span>
            </Link>
            <button
              type="button"
              aria-label="Fermer le panneau"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-900 transition-all hover:bg-gray-100 active:scale-95"
            >
              <IconClose className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-1 flex-col px-4 py-6 sm:px-8">
            <ul className="flex flex-col gap-1">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-14 items-center border-b border-gray-100 text-3xl font-light tracking-tight transition-colors ${
                        isActive
                          ? "font-normal text-brand-dark"
                          : "text-gray-900 hover:text-brand-dark"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              {isAdmin && (
                <li>
                  <NavLink
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-14 items-center border-b border-gray-100 text-3xl font-light tracking-tight transition-colors ${
                        isActive
                          ? "font-normal text-brand-dark"
                          : "text-gray-900 hover:text-brand-dark"
                      }`
                    }
                  >
                    Administration
                  </NavLink>
                </li>
              )}
            </ul>
          </div>
        </div>
      )}
      </nav>
    </header>
  );
}

export default Navigation;
