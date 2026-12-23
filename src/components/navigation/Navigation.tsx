import React, { useState, useEffect, useRef } from "react";
import "./Navigation.css";
import { NavLink, Link, useNavigate } from "react-router";
import { useAppSelector, useAuth } from "@/hooks";
import { selectCartCount } from "@/store/features/cartSlice";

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
      className={`border-2 pl-2 pr-4 sm:pr-6 py-1.5 sm:py-2 border-gray-300 rounded-3xl flex overflow-hidden hover:border-pink-700 active:border-pink-700 ${fullWidth ? "w-full" : ""}`}
    >
      <div className="flex items-center justify-between gap-1.5 flex-1">
        <button
          type="submit"
          aria-label="Rechercher"
          className="h-6 w-6 flex items-center justify-center rounded-full bg-gray-900 hover:bg-gray-500 hover:cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#fff" className="h-4 w-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
        </button>
        <input
          type="text"
          aria-label="Rechercher un produit"
          placeholder="Rechercher..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`text-sm px-2 rounded-2xl outline-none border-none focus:outline-none focus:ring-0 ${fullWidth ? "w-full min-w-0" : "w-32 xl:w-48"}`}
        />
      </div>
    </form>
  );

  const icons = (
    <ul className="flex items-center gap-4" aria-label="Actions du compte">
      <li>
        <button type="button" aria-label="Favoris" className="text-gray-600 hover:text-black">♡</button>
      </li>
      <li>
        <Link to={isAuthenticated ? "/profile" : "/auth/login"} aria-label="Compte" className="text-gray-600 hover:text-black">👤</Link>
      </li>
      <li>
        <Link to="/cart" aria-label="Panier" className="text-gray-600 hover:text-black relative">
          🛒
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center" aria-label={`${cartCount} article${cartCount > 1 ? "s" : ""} dans le panier`}>{cartCount}</span>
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
        <div>
          <a href="/">
            <h1 className="text-2xl font-bold text-gray-800">SOKO</h1>
          </a>
        </div>

        {variant === "default" && (
          <div className="hidden lg:flex flex-1 items-center justify-between gap-6 xl:gap-10 pl-8">
            <ul className="flex items-center gap-6 xl:gap-8 nav-items">
              {links.map((link) => (
                <li key={link.to} className="text-gray-600 hover:text-black active:text-black">
                  <NavLink to={link.to} className={({ isActive }) => (isActive ? "active-link" : "")}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
              {isAdmin && (
                <li className="text-gray-600 hover:text-black active:text-black">
                  <NavLink to="/admin" className={({ isActive }) => (isActive ? "active-link" : "")}>
                    Administration
                  </NavLink>
                </li>
              )}
            </ul>
            <div className="flex items-center gap-4 xl:gap-8">
              {searchForm()}
              {icons}
            </div>
          </div>
        )}

        {variant === "auth" && (
          <ul className="flex items-center gap-6 sm:gap-8 nav-items">
            <li className="text-gray-600 hover:text-black active:text-black">
              <NavLink to="/auth/login" className={({ isActive }) => (isActive ? "active-link" : "")}>Login</NavLink>
            </li>
            <li className="text-gray-600 hover:text-black active:text-black">
              <NavLink to="/auth/register" className={({ isActive }) => (isActive ? "active-link" : "")}>SignUp</NavLink>
            </li>
          </ul>
        )}

        {variant === "default" && (
          <div className="flex items-center gap-4 lg:hidden">
            {icons}
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileOpen}
              aria-controls="menu-mobile"
              onClick={() => setMobileOpen((open) => !open)}
              className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 text-gray-700"
            >
              <span className={`h-0.5 w-6 bg-current transition-transform ${mobileOpen ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`h-0.5 w-6 bg-current transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-6 bg-current transition-transform ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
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
              <li key={link.to} className="text-gray-600 hover:text-black active:text-black">
                <NavLink
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => (isActive ? "active-link" : "")}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            {isAdmin && (
              <li className="text-gray-600 hover:text-black active:text-black">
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
