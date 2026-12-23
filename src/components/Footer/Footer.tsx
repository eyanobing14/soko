import React from "react";
import { Link } from "react-router";

interface FooterItem {
  title: string;
  list: { label: string; path: string }[];
}

interface FooterContent {
  items: FooterItem[];
  copyright: string;
}

interface FooterProps {
  content?: FooterContent;
}

const defaultFooterContent: FooterContent = {
  items: [
    {
      title: "Boutique",
      list: [
        { label: "Accueil", path: "/" },
        { label: "Homme", path: "/men" },
        { label: "Femme", path: "/womens" },
        { label: "Enfants", path: "/enfants" },
        { label: "Recherche", path: "/search" },
      ],
    },
    {
      title: "Mon compte",
      list: [
        { label: "Mon profil", path: "/profile" },
        { label: "Mes commandes", path: "/profile/orders" },
        { label: "Mon panier", path: "/cart" },
      ],
    },
  ],
  copyright: `Copyright © ${new Date().getFullYear()} Soko`,
};

function Footer({ content }: FooterProps) {
  const footerContent = content ?? defaultFooterContent;

  return (
    <footer className="noise-bg noise-bg--light noise-bg--footer flex flex-col bg-white px-4 pb-6 pt-24 text-gray-600 sm:px-8 lg:px-16">
      <div className="self-center mb-4">
        <Link
          to="/"
          aria-label="SOKO, retour à l'accueil"
          className="inline-flex min-h-11 items-center"
        >
          <p className="text-2xl font-bold text-ink">SOKO</p>
        </Link>
      </div>
      <div className="flex flex-col justify-between gap-6 border-b border-gray-200 p-4 text-gray-600 sm:flex-row sm:flex-wrap sm:gap-4 sm:p-6">
        {footerContent.items?.map((item, index) => (
          <div key={index} className="flex flex-col gap-1">
            <p className="mb-2 border-b border-gray-200 pb-2 text-lg font-medium text-ink">
              {item.title}
            </p>
            {item.list?.map((listitem, idx) => (
              <Link
                key={idx}
                className="box inline-flex min-h-11 items-center font-medium text-gray-600 transition-colors hover:text-ink"
                to={listitem.path}
              >
                {listitem.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <p className="mb-4 text-center text-xs text-gray-500 content-center">
        {footerContent.copyright}
      </p>
    </footer>
  );
}

export default Footer;
