import { useEffect } from "react";
import { useLocation } from "react-router";

const ROUTE_TITLES: Record<string, string> = {
  "/": "Accueil — SOKO",
  "/men": "Hommes — SOKO",
  "/womens": "Femmes — SOKO",
  "/enfants": "Enfants — SOKO",
  "/search": "Recherche — SOKO",
  "/cart": "Panier — SOKO",
  "/checkout": "Commande — SOKO",
  "/order-confirmation": "Confirmation — SOKO",
  "/profile": "Mon profil — SOKO",
  "/profile/orders": "Mes commandes — SOKO",
  "/auth/login": "Connexion — SOKO",
  "/auth/register": "Créer un compte — SOKO",
  "/auth/verify": "Vérification — SOKO",
  "/admin": "Administration — SOKO",
};

function RouteTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    let title = ROUTE_TITLES[pathname];
    if (!title) {
      if (pathname.startsWith("/product/")) {
        title = "Produit — SOKO";
      } else if (pathname.startsWith("/admin")) {
        title = "Administration — SOKO";
      } else {
        title = "Page introuvable — SOKO";
      }
    }
    document.title = title;
  }, [pathname]);

  return null;
}

export default RouteTitle;
