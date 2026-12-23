import React from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/navigation/Navigation";
import RouteTitle from "@/components/RouteTitle";
import Footer from "@/components/Footer/Footer";

function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <RouteTitle />
      <Navigation />
      <main id="main-content" className="flex-1 px-4 sm:px-8 lg:px-16 py-20">
        <div className="max-w-lg mx-auto text-center">
          <p className="text-6xl font-light text-gray-900 mb-4">404</p>
          <h1 className="text-2xl font-medium text-gray-900 mb-3">
            Page introuvable
          </h1>
          <p className="text-gray-500 mb-8">
            La page que vous cherchez n'existe pas ou a été déplacée.
          </p>
          <Link
            to="/"
            className="btn-pill btn-pill-primary px-6 py-3"
          >
            Retour à l'accueil
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default NotFoundPage;
