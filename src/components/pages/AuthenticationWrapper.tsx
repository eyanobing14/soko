import React from "react";
import { Link, Outlet } from "react-router";
import Spinner from "@/components/Spinner/Spinner";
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
      <div className="bg-black text-white px-6 py-8 sm:px-10 lg:w-[45%] lg:flex lg:flex-col lg:justify-between lg:px-14 lg:py-10">
        <Link
          to="/"
          aria-label="SOKO, retour à l'accueil"
          className="inline-block text-2xl font-bold tracking-tight text-white"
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
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md relative">
          <Outlet />
          {isLoading && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
              <Spinner />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthenticationWrapper;
