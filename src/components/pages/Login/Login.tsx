import React, { useCallback, useState } from "react";
import { Link, useNavigate } from "react-router";
import GoogleSignin from "@/components/Boutons/GoogleSignIn";
import { useAppDispatch, useAuth } from "@/hooks";
import { setLoading } from "@/store/features/commonSlice";
import { getApiErrorMessage } from "@/utils/apiError";
import { IconEye, IconEyeOff } from "@/components/ui/Icons";

function Login() {
  const [values, setValues] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useAppDispatch();
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      dispatch(setLoading(true));
      setIsSubmitting(true);
      try {
        await login(values.email.trim(), values.password);
        navigate("/");
      } catch (err) {
        setError(
          getApiErrorMessage(err, "Identifiants invalides ou erreur serveur.")
        );
      } finally {
        setIsSubmitting(false);
        dispatch(setLoading(false));
      }
    },
    [dispatch, values, navigate, login]
  );

  const handleOnChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
      }));
    },
    []
  );

  const inputClass =
    "w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black";

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-3xl font-light text-gray-900 mb-2">
          Se connecter
        </h1>
        <p className="text-sm text-gray-600">
          Accédez à votre compte pour suivre vos commandes et votre panier.
        </p>
      </div>

      <GoogleSignin />

      <div className="flex items-center gap-3 my-6">
        <span className="h-px flex-1 bg-gray-200" />
        <span className="text-xs uppercase tracking-wide text-gray-500">ou</span>
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="login-email"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Email
          </label>
          <input
            id="login-email"
            type="email"
            name="email"
            placeholder="vous@exemple.com"
            autoComplete="email"
            value={values.email}
            required
            onChange={handleOnChange}
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="login-password"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Mot de passe
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Votre mot de passe"
              autoComplete="current-password"
              value={values.password}
              required
              onChange={handleOnChange}
              className={`${inputClass} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={
                showPassword
                  ? "Masquer le mot de passe"
                  : "Afficher le mot de passe"
              }
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-black rounded-lg"
            >
              {showPassword ? (
                <IconEyeOff className="w-5 h-5" />
              ) : (
                <IconEye className="w-5 h-5" />
              )}
            </button>
          </div>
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
          {isSubmitting ? "Connexion..." : "Se connecter"}
        </button>
      </form>

      <p className="text-center text-sm text-gray-600 mt-6">
        Pas encore de compte ?{" "}
        <Link
          to="/auth/register"
          className="text-black font-medium underline hover:text-gray-700"
        >
          Créer un compte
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

export default Login;
