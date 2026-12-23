import React, { useState, useCallback } from "react";
import CtaBtn from "@/components/Boutons/ctabtn/CtaBtn";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "@/hooks";
import { getApiErrorMessage } from "@/utils/apiError";

function Verify() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const { verify } = useAuth();
  const email = location.state?.email || "";

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      try {
        await verify(email, code);
        navigate("/");
      } catch (err) {
        setError(getApiErrorMessage(err, "Code invalide ou expiré."));
      }
    },
    [code, email, navigate, verify]
  );

  return (
    <div className="px-18 py-12">
      <h1 className="font-bold text-gray-700 text-center text-3xl tracking-[0.1px] mb-4">
        Vérification du compte
      </h1>
      <p className="text-center text-gray-600 mb-4">
        Un code à 6 chiffres a été envoyé à{" "}
        <span className="font-semibold">{email}</span>
      </p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 mt-4 max-w-md mx-auto"
      >
        <label htmlFor="verify-code" className="sr-only">
          Code à 6 chiffres
        </label>
        <input
          id="verify-code"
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
      {error && (
        <p role="alert" className="text-red-600 mt-2 text-center">
          {error}
        </p>
      )}
    </div>
  );
}

export default Verify;
