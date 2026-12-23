import React, { useCallback, useState } from "react";
import GoogleSignin from "@/components/Boutons/GoogleSignIn";
import CtaBtn from "@/components/Boutons/ctabtn/CtaBtn";
import { useAppDispatch, useAuth } from "@/hooks";
import { setLoading } from "@/store/features/commonSlice";
import { getApiErrorMessage } from "@/utils/apiError";
import { useNavigate } from "react-router";

function Login() {
  const [values, setValues] = useState({
    email: "",
    password: "",
  });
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

  return (
    <div className="px-18 py-12">
      <h1 className="font-bold text-gray-700 text-center text-3xl tracking-[0.1px] mb-4">
        Se connecter
      </h1>
      <GoogleSignin />
      <p className="text-center text-gray-500 mt-4"> Ou</p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 mt-4 max-w-md mx-auto"
      >
        <div>
          <label htmlFor="login-email" className="sr-only">
            Email
          </label>
          <input
            id="login-email"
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
          <label htmlFor="login-password" className="sr-only">
            Mot de passe
          </label>
          <input
            id="login-password"
            type="password"
            name="password"
            placeholder="Mot de passe"
            autoComplete="current-password"
            value={values.password}
            required
            onChange={handleOnChange}
            className="w-full border border-gray-300 rounded-3xl px-4 py-2 text-gray-700 text-sm focus:outline-none focus:border-black"
          />
        </div>
        <CtaBtn ctaText={isSubmitting ? "Connexion..." : "Se connecter"} />
      </form>
      {error && (
        <p role="alert" className="text-red-600 mt-2 text-center">
          {error}
        </p>
      )}
    </div>
  );
}

export default Login;
