import React, { useState, useCallback } from "react";
import CtaBtn from "@/components/Boutons/ctabtn/CtaBtn";
import { useLocation, useNavigate } from "react-router";
import { verifyAPI } from "@/api/Authentication";

function Verify() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "";

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      try {
        await verifyAPI({ email, code });
        navigate("/auth/login");
      } catch {
        setError("Code invalide ou expiré.");
      }
    },
    [code, email, navigate]
  );

  return (
    <div className="px-18 py-12">
      <p className="font-bold text-gray-500 text-center text-3xl tracking-[0.1px] mb-4">
        Vérification du compte
      </p>
      <p className="text-center text-gray-600 mb-4">
        Un code à 6 chiffres a été envoyé à{" "}
        <span className="font-semibold">{email}</span>
      </p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 mt-4 max-w-md mx-auto"
      >
        <input
          type="text"
          inputMode="numeric"
          pattern="\d{6}"
          maxLength={6}
          placeholder="Code à 6 chiffres"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
          className="w-full border border-gray-300 text-center text-lg tracking-widest rounded-3xl px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
          required
        />
        <CtaBtn ctaText="Valider" />
      </form>
      {error && <p className="text-red-500 mt-2 text-center">{error}</p>}
    </div>
  );
}

export default Verify;
