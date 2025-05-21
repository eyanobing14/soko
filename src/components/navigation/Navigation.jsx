import React, { useState, useEffect } from "react";
import "./Navigation.css";
import ShopEase from "../../assets/logo.png"; // Adjust the path if necessary
import Wishlist from "../common/Wishlist";
import Carticon from "../common/Carticon";
import Accounticon from "../common/Accounticon";
import { NavLink, Link } from "react-router";
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`flex items-center mb-4 px-16 justify-between sticky top-0 bg-white z-50 ${
        isScrolled ? "" : ""
      }`}
    >
      <div className="   ">
        {/*Logo*/}
        <a href="/">
          <img src={ShopEase} alt="" className="h-12" />
        </a>
      </div>
      <div className="flex items-center py-4  justify-between gap-20">
        <div className="flex flex-wrap items-center gap-10 flex-1 ">
          {/*NavItems*/}
          <ul className="text flex gap-8 nav-items">
            <li className="text-gray-600 hover:text-black">
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Shop
              </NavLink>
            </li>
            <li className="text-gray-600 hover:text-black">
              <NavLink
                to="/men"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Homme
              </NavLink>
            </li>
            <li className="text-gray-600 hover:text-black">
              <NavLink
                to="/womens"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Femme
              </NavLink>
            </li>
            <li className="text-gray-600 hover:text-black  active:text-black">
              <NavLink
                to="/enfants"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Enfants
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="flex justify-center mr-[-16px]">
          {/*SearchBar*/}
          <div className="border-2 pl-2 pr-6 py-2 border-gray-300 rounded-3xl flex overflow-hidden hover:border-pink-700 active:border-pink-700 ">
            <div className="flex items-center justify-between   gap-1.5 border-0.5">
              <div className="h-6 w-6 flex items-center justify-center rounded-full bg-gray-900 hover:bg-gray-500 hover:cursor-pointer ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="#fff"
                  className="h-4 w-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                  />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Rechercher..."
                className="text-sm  px-2 rounded-2xl outline-none border-none focus:outline-none focus:ring-0"
              />
            </div>
          </div>
        </div>
        <div className=" flex flex-wrap items-center gap-8">
          {/*ActionItems*/}
          <ul className="flex gap-4">
            <li>
              <button>
                <Wishlist />
              </button>
            </li>
            <li>
              <button>
                <Accounticon />
              </button>
            </li>
            <li>
              <Link href="/cart-items">
                <Carticon />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
