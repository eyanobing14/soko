import React, { useCallback, useState } from "react";
import CtaBtn from "@/components/Boutons/ctabtn/CtaBtn";
import GoogleSignin from "@/components/Boutons/GoogleSignIn";
import { useAppDispatch, useAuth } from "@/hooks";
import { setLoading } from "@/store/features/commonSlice";
import { getApiErrorMessage } from "@/utils/apiError";
import { useNavigate, Link } from "react-router";

function Register() {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    password: "",
    email: "",
    phoneNumber: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const dispatch = useAppDispatch();
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      dispatch(setLoading(true));
      try {
        const res = await register(values);
        if (res?.id || res?.success) {
          setSuccess(true);
          setTimeout(() => {
            navigate("/auth/verify", { state: { email: values.email } });
          }, 2000);
        } else {
          setError("Erreur lors de l'inscription.");
        }
      } catch (err) {
        setError(getApiErrorMessage(err, "Erreur lors de l'inscription."));
      } finally {
        dispatch(setLoading(false));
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

  return (
    <div className="px-18 py-12">
      <h1 className="font-bold text-gray-700 text-center text-3xl tracking-[0.1px] mb-4">
        Créer un compte
      </h1>
      <GoogleSignin />
      <p className="text-center text-gray-500 mt-4"> Ou</p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 mt-4 max-w-md mx-auto"
      >
        <div>
          <label htmlFor="register-firstName" className="sr-only">
            Prénom
          </label>
          <input
            id="register-firstName"
            type="text"
            name="firstName"
            placeholder="Prénom"
            autoComplete="given-name"
            value={values.firstName}
            required
            onChange={handleOnChange}
            className="w-full border border-gray-300 text-sm rounded-3xl px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
          />
        </div>
        <div>
          <label htmlFor="register-lastName" className="sr-only">
            Nom
          </label>
          <input
            id="register-lastName"
            type="text"
            name="lastName"
            placeholder="Nom"
            autoComplete="family-name"
            value={values.lastName}
            required
            onChange={handleOnChange}
            className="w-full border border-gray-300 text-sm rounded-3xl px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
          />
        </div>
        <div>
          <label htmlFor="register-email" className="sr-only">
            Email
          </label>
          <input
            id="register-email"
            type="email"
            name="email"
            placeholder="Email"
            autoComplete="email"
            value={values.email}
            required
            onChange={handleOnChange}
            className="w-full border border-gray-300 text-sm rounded-3xl px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
          />
        </div>
        <div>
          <label htmlFor="register-phone" className="sr-only">
            Numéro de téléphone
          </label>
          <input
            id="register-phone"
            type="tel"
            name="phoneNumber"
            placeholder="Numéro de téléphone"
            autoComplete="tel"
            value={values.phoneNumber}
            required
            onChange={handleOnChange}
            className="w-full border border-gray-300 text-sm rounded-3xl px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
          />
        </div>
        <div>
          <label htmlFor="register-password" className="sr-only">
            Mot de passe
          </label>
          <input
            id="register-password"
            type="password"
            name="password"
            placeholder="Mot de passe"
            autoComplete="new-password"
            value={values.password}
            required
            onChange={handleOnChange}
            className="w-full border border-gray-300 text-sm rounded-3xl px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
          />
        </div>
        <CtaBtn ctaText="Créer mon compte" />
      </form>
      {error && (
        <p role="alert" className="text-red-600 mt-2 text-center">
          {error}
        </p>
      )}
      {success && (
        <div className="text-green-700 text-center mt-4" role="status" aria-live="polite">
          Compte créé ! Un code de vérification a été envoyé à votre email.
          <br />
          <Link
            to="/auth/verify"
            state={{ email: values.email }}
            className="text-blue-600 underline"
          >
            Vérifier mon compte
          </Link>
        </div>
      )}
    </div>
  );
}

export default Register;
