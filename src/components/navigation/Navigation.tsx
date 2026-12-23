import React, { useState, useEffect, useRef } from "react";
import "./Navigation.css";
import { NavLink, Link, useNavigate } from "react-router";
import { useAppSelector, useAuth } from "@/hooks";
import { selectCartCount } from "@/store/features/cartSlice";
import {
  IconCart,
  IconHeart,
  IconSearch,
  IconUser,
} from "@/components/ui/Icons";

interface NavigationProps {
  variant?: "default" | "auth";
}

const links = [
  { to: "/", label: "Shop" },
  { to: "/men", label: "Homme" },
  { to: "/womens", label: "Femme" },
  { to: "/enfants", label: "Enfants" },
];

function Navigation({ variant = "default" }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const cartCount = useAppSelector(selectCartCount);
  const { isAuthenticated, user } = useAuth();
  const isAdmin = user?.roles?.includes("ADMIN") ?? false;
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileOpen(false);
    }
  };

  const searchForm = (fullWidth = false) => (
    <form
      onSubmit={handleSearch}
      role="search"
      className={`border border-gray-300 pl-1.5 pr-3 py-1.5 rounded-full flex items-center gap-2 bg-white focus-within:border-black transition-colors ${fullWidth ? "w-full" : ""}`}
    >
      <button
        type="submit"
        aria-label="Rechercher"
        className="h-7 w-7 flex items-center justify-center rounded-full bg-black text-white hover:bg-gray-700"
      >
        <IconSearch className="w-4 h-4" />
      </button>
      <input
        type="text"
        aria-label="Rechercher un produit"
        placeholder="Rechercher..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className={`text-sm px-1 rounded-full outline-none border-none bg-transparent ${fullWidth ? "w-full min-w-0" : "w-32 xl:w-44"}`}
      />
    </form>
  );

  const icons = (
    <ul className="flex items-center gap-1 sm:gap-2" aria-label="Actions du compte">
      <li>
        <button
          type="button"
          aria-label="Favoris"
          className="p-2 rounded-full text-gray-600 hover:text-black hover:bg-gray-100 inline-flex"
        >
          <IconHeart className="w-5 h-5" />
        </button>
      </li>
      <li>
        <Link
          to={isAuthenticated ? "/profile" : "/auth/login"}
          aria-label="Compte"
          className="p-2 rounded-full text-gray-600 hover:text-black hover:bg-gray-100 inline-flex"
        >
          <IconUser className="w-5 h-5" />
        </Link>
      </li>
      <li>
        <Link
          to="/cart"
          aria-label="Panier"
          className="p-2 rounded-full text-gray-600 hover:text-black hover:bg-gray-100 inline-flex relative"
        >
          <IconCart className="w-5 h-5" />
          {cartCount > 0 && (
            <span
              className="absolute top-0 right-0 bg-black text-white text-[10px] rounded-full min-w-4 h-4 px-1 flex items-center justify-center"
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
    <nav
      aria-label="Navigation principale"
      className={`sticky top-0 z-50 w-full bg-white ${isScrolled ? "shadow-sm" : ""}`}
    >
      <div className="flex items-center justify-between gap-4 px-4 sm:px-8 lg:px-16 py-3 lg:py-4">
        <Link to="/" aria-label="SOKO, retour à l'accueil">
          <span className="text-2xl font-bold text-gray-900 tracking-tight">
            SOKO
          </span>
        </Link>

        {variant === "default" && (
          <div className="hidden lg:flex flex-1 items-center justify-between gap-6 xl:gap-10 pl-8">
            <ul className="flex items-center gap-6 xl:gap-8 nav-items">
              {links.map((link) => (
                <li key={link.to} className="text-gray-600 hover:text-black">
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) => (isActive ? "active-link" : "")}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              {isAdmin && (
                <li className="text-gray-600 hover:text-black">
                  <NavLink
                    to="/admin"
                    className={({ isActive }) => (isActive ? "active-link" : "")}
                  >
                    Administration
                  </NavLink>
                </li>
              )}
            </ul>
            <div className="flex items-center gap-3 xl:gap-5">
              {searchForm()}
              {icons}
            </div>
          </div>
        )}

        {variant === "auth" && (
          <ul className="flex items-center gap-4 sm:gap-6 nav-items">
            <li className="text-gray-600 hover:text-black">
              <NavLink
                to="/auth/login"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Connexion
              </NavLink>
            </li>
            <li className="text-gray-600 hover:text-black">
              <NavLink
                to="/auth/register"
                className={({ isActive }) => (isActive ? "active-link" : "")}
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
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full text-gray-700 hover:bg-gray-100"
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

      {variant === "default" && mobileOpen && (
        <div
          id="menu-mobile"
          className="lg:hidden border-t border-gray-100 px-4 sm:px-8 py-4 flex flex-col gap-4"
        >
          <ul className="flex flex-col gap-3 nav-items">
            {links.map((link) => (
              <li key={link.to} className="text-gray-600 hover:text-black">
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => (isActive ? "active-link" : "")}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            {isAdmin && (
              <li className="text-gray-600 hover:text-black">
                <NavLink
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => (isActive ? "active-link" : "")}
                >
                  Administration
                </NavLink>
              </li>
            )}
          </ul>
          {searchForm(true)}
        </div>
      )}
    </nav>
  );
}

export default Navigation;
