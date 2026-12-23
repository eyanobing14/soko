import React from "react";
import { Link, Outlet } from "react-router";
import Spinner from "@/components/Spinner/Spinner";
import RouteTitle from "@/components/RouteTitle";
import { useAppSelector } from "@/hooks";
import {
  IconReturn,
  IconShield,
  IconTruck,
} from "@/components/ui/Icons";

const advantages = [
  { Icon: IconShield, text: "Paiement sécurisé et données protégées" },
  { Icon: IconTruck, text: "Livraison suivie partout en RDC" },
  { Icon: IconReturn, text: "Retours gratuits sous 7 jours" },
];

function AuthenticationWrapper() {
  const isLoading = useAppSelector((state) => state.commonState.isLoading);
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-black focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Aller au contenu principal
      </a>
      <RouteTitle />
      <aside className="bg-black text-white px-6 py-8 sm:px-10 lg:w-[45%] lg:flex lg:flex-col lg:justify-between lg:px-14 lg:py-10">
        <Link
          to="/"
          aria-label="SOKO, retour à l'accueil"
          className="inline-flex min-h-11 items-center text-2xl font-bold tracking-tight text-white"
        >
          SOKO
        </Link>
        <div className="mt-8 lg:mt-0">
          <p className="text-3xl lg:text-4xl font-light leading-tight mb-4">
            La mode simple,
            <br />
            livrée chez vous.
          </p>
          <ul className="space-y-3 text-sm text-gray-300">
            {advantages.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon className="w-5 h-5 shrink-0 text-white" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="hidden lg:block text-xs text-gray-400">
          © {new Date().getFullYear()} Soko
        </p>
      </aside>

      <main
        id="main-content"
        className="flex-1 flex items-center justify-center px-4 py-10 sm:px-8"
      >
        <div className="w-full max-w-md relative">
          <Outlet />
          {isLoading && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
              <Spinner />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default AuthenticationWrapper;
