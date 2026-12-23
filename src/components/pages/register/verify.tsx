import React, { useState, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "@/hooks";
import { getApiErrorMessage } from "@/utils/apiError";

function Verify() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { verify } = useAuth();
  const email = location.state?.email || "";
  const verificationCode = location.state?.verificationCode || "";

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      setIsSubmitting(true);
      try {
        await verify(email, code);
        navigate("/");
      } catch (err) {
        setError(getApiErrorMessage(err, "Code invalide ou expiré."));
      } finally {
        setIsSubmitting(false);
      }
    },
    [code, email, navigate, verify]
  );

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-3xl font-light text-gray-900 mb-2">
          Vérification du compte
        </h1>
        <p className="text-sm text-gray-600">
          {email ? (
            <>
              Saisissez le code de vérification à 6 chiffres pour{" "}
              <span className="font-medium text-gray-900">{email}</span>.
            </>
          ) : (
            "Saisissez le code de vérification à 6 chiffres."
          )}
        </p>
        {verificationCode && (
          <p className="text-sm text-gray-700 mt-3 p-3 rounded-lg bg-gray-100">
            Code de vérification à utiliser : <strong>{verificationCode}</strong>
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="verify-code"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Code à 6 chiffres
          </label>
          <input
            id="verify-code"
            type="text"
            inputMode="numeric"
            pattern="\d{6}"
            maxLength={6}
            placeholder="000000"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            className="w-full border border-gray-300 text-center text-xl tracking-[0.4em] rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black"
            required
          />
        </div>

        {error && (
          <p
            role="alert"
            aria-live="assertive"
            className="p-3 rounded-lg bg-red-100 text-red-700 text-sm"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 disabled:opacity-50 transition-colors"
        >
          {isSubmitting ? "Vérification..." : "Valider mon compte"}
        </button>
      </form>

      <p className="text-center text-sm text-gray-600 mt-6">
        Déjà vérifié ?{" "}
        <Link
          to="/auth/login"
          className="text-black font-medium underline hover:text-gray-700"
        >
          Se connecter
        </Link>
      </p>
      <p className="text-center mt-3">
        <Link to="/" className="text-sm text-gray-500 hover:text-black">
          ← Retour à la boutique
        </Link>
      </p>
    </div>
  );
}

export default Verify;
