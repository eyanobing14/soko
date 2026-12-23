import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import Navigation from "@/components/navigation/Navigation";
import RouteTitle from "@/components/RouteTitle";
import Footer from "@/components/Footer/Footer";

interface AdminTab {
  to: string;
  label: string;
  end?: boolean;
}

const tabs: AdminTab[] = [
  { to: "/admin", label: "Vue d'ensemble", end: true },
  { to: "/admin/products", label: "Produits" },
  { to: "/admin/categories", label: "Catégories" },
  { to: "/admin/orders", label: "Commandes" },
  { to: "/admin/users", label: "Utilisateurs" },
];

function AdminLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <RouteTitle />
      <Navigation />
      <main id="main-content" className="flex-1 px-4 sm:px-8 lg:px-16 py-10">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-light text-gray-900 mb-2">Administration</h1>
          <p className="text-gray-600 mb-6">
            Gérez les produits, les catégories, les commandes et les utilisateurs.
          </p>
          <nav className="flex flex-wrap gap-2 border-b border-gray-200 mb-8" aria-label="Sections d'administration">
            {tabs.map((tab) => (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  `px-4 py-2 text-sm rounded-t-lg ${
                    isActive
                      ? "bg-black text-white"
                      : "text-gray-600 hover:text-black hover:bg-gray-100"
                  }`
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default AdminLayout;
