import React, { useCallback, useState } from "react";
import GoogleSignin from "@/components/Boutons/GoogleSignIn";
import { useAppDispatch, useAuth } from "@/hooks";
import { setLoading } from "@/store/features/commonSlice";
import { getApiErrorMessage } from "@/utils/apiError";
import { useNavigate, Link } from "react-router";
import { IconEye, IconEyeOff } from "@/components/ui/Icons";

function Register() {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    password: "",
    email: "",
    phoneNumber: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useAppDispatch();
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      setIsSubmitting(true);
      dispatch(setLoading(true));
      try {
        const res = await register(values);
        if (res?.id || res?.success) {
          navigate("/auth/verify", {
            state: {
              email: values.email,
              verificationCode: res.verificationCode,
            },
          });
        } else {
          setError("Erreur lors de l'inscription.");
        }
      } catch (err) {
        setError(getApiErrorMessage(err, "Erreur lors de l'inscription."));
      } finally {
        dispatch(setLoading(false));
        setIsSubmitting(false);
      }
    },
    [dispatch, values, navigate, register]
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
    "w-full border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-500  focus:border-black focus:ring-1 focus:ring-black";

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-3xl font-light text-gray-900 mb-2">
          Créer un compte
        </h1>
        <p className="text-sm text-gray-600">
          Renseignez vos informations pour commander plus vite.
        </p>
      </div>

      <GoogleSignin />

      <div className="flex items-center gap-3 my-6">
        <span className="h-px flex-1 bg-gray-200" />
        <span className="text-xs uppercase tracking-wide text-gray-500">ou</span>
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="register-firstName"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Prénom
            </label>
            <input
              id="register-firstName"
              type="text"
              name="firstName"
              placeholder="Jean"
              autoComplete="given-name"
              value={values.firstName}
              required
              onChange={handleOnChange}
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="register-lastName"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Nom
            </label>
            <input
              id="register-lastName"
              type="text"
              name="lastName"
              placeholder="Kabila"
              autoComplete="family-name"
              value={values.lastName}
              required
              onChange={handleOnChange}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Email
          </label>
          <input
            id="register-email"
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
            htmlFor="register-phone"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Téléphone
          </label>
          <input
            id="register-phone"
            type="tel"
            name="phoneNumber"
            placeholder="+243 900 000 000"
            autoComplete="tel"
            value={values.phoneNumber}
            required
            onChange={handleOnChange}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="register-password"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Mot de passe
          </label>
          <div className="relative">
            <input
              id="register-password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Choisissez un mot de passe"
              autoComplete="new-password"
              value={values.password}
              required
              onChange={handleOnChange}
              className={`${inputClass} pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={
                showPassword
                  ? "Masquer le mot de passe"
                  : "Afficher le mot de passe"
              }
              className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center text-gray-500 hover:text-black rounded-lg"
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
          aria-busy={isSubmitting}
          className="btn-pill btn-pill-primary min-h-11 w-full py-3 disabled:opacity-50"
        >
          {isSubmitting ? "Création..." : "Créer mon compte"}
        </button>
      </form>

      <p className="text-center text-sm text-gray-600 mt-6">
        Déjà un compte ?{" "}
        <Link
          to="/auth/login"
          className="text-black font-medium underline hover:text-gray-700"
        >
          Se connecter
        </Link>
      </p>
      <p className="text-center mt-3">
        <Link to="/" className="inline-flex min-h-11 items-center text-sm text-gray-500 hover:text-black">
          ← Retour à la boutique
        </Link>
      </p>
    </div>
  );
}

export default Register;
