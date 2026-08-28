import React, { useState, useEffect } from "react";
import "./Navigation.css";
import { NavLink, Link, useNavigate } from "react-router";
import { useAppSelector, useAuth } from "@/hooks";
import { selectCartCount } from "@/store/features/cartSlice";

interface NavigationProps {
  variant?: "default" | "auth";
}

function Navigation({ variant = "default" }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const cartCount = useAppSelector(selectCartCount);
  const { isAuthenticated } = useAuth();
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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className={`flex items-center px-16 justify-between sticky top-0 bg-white z-50 ${isScrolled ? "shadow-sm" : ""}`}>
      <div>
        <a href="/">
          <h1 className="text-2xl font-bold text-gray-800">SOKO</h1>
        </a>
      </div>

      <div className="flex items-center py-4 justify-between gap-20">
        {variant === "default" && (
          <div className="flex flex-wrap items-center gap-10 flex-1">
            <ul className="text flex gap-8 nav-items">
              <li className="text-gray-600 hover:text-black active:text-black">
                <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>Shop</NavLink>
              </li>
              <li className="text-gray-600 hover:text-black active:text-black">
                <NavLink to="/men" className={({ isActive }) => isActive ? "active-link" : ""}>Homme</NavLink>
              </li>
              <li className="text-gray-600 hover:text-black active:text-black">
                <NavLink to="/womens" className={({ isActive }) => isActive ? "active-link" : ""}>Femme</NavLink>
              </li>
              <li className="text-gray-600 hover:text-black active:text-black">
                <NavLink to="/enfants" className={({ isActive }) => isActive ? "active-link" : ""}>Enfants</NavLink>
              </li>
            </ul>
          </div>
        )}

        {variant === "default" && (
          <div className="flex justify-center mr-[-16px]">
            <form onSubmit={handleSearch} className="border-2 pl-2 pr-6 py-2 border-gray-300 rounded-3xl flex overflow-hidden hover:border-pink-700 active:border-pink-700">
              <div className="flex items-center justify-between gap-1.5">
                <div className="h-6 w-6 flex items-center justify-center rounded-full bg-gray-900 hover:bg-gray-500 hover:cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="#fff" className="h-4 w-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="text-sm px-2 rounded-2xl outline-none border-none focus:outline-none focus:ring-0 w-48"
                />
              </div>
            </form>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-8">
          {variant === "default" && (
            <ul className="flex gap-4">
              <li>
                <button className="text-gray-600 hover:text-black">♡</button>
              </li>
              <li>
                <Link to={isAuthenticated ? "/profile" : "/auth/login"} className="text-gray-600 hover:text-black">👤</Link>
              </li>
              <li>
                <Link to="/cart" className="text-gray-600 hover:text-black relative">
                  🛒
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{cartCount}</span>
                  )}
                </Link>
              </li>
            </ul>
          )}
          {variant === "auth" && (
            <ul className="flex mb-4 gap-8 nav-items bg-none">
              <li className="text-gray-600 hover:text-black active:text-black">
                <NavLink to="/auth/login" className={({ isActive }) => isActive ? "active-link" : ""}>Login</NavLink>
              </li>
              <li className="text-gray-600 hover:text-black active:text-black">
                <NavLink to="/auth/register" className={({ isActive }) => isActive ? "active-link" : ""}>SignUp</NavLink>
              </li>
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
