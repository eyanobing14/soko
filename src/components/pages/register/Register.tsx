import React, { useCallback, useState } from "react";
import CtaBtn from "@/components/Boutons/ctabtn/CtaBtn";
import GoogleSignin from "@/components/Boutons/GoogleSignIn";
import { useAppDispatch } from "@/hooks";
import { setLoading } from "@/store/features/commonSlice";
import { registerAPI } from "@/api/Authentication";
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
  const navigate = useNavigate();

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      dispatch(setLoading(true));
      try {
        const res = await registerAPI(values);
        if (res?.id || res?.success || (res as any)?.code === 200) {
          setSuccess(true);
          setTimeout(() => {
            navigate("/auth/verify", { state: { email: values.email } });
          }, 2000);
        } else {
          setError("Erreur lors de l'inscription.");
        }
      } catch {
        setError("Erreur lors de l'inscription.");
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch, values, navigate]
  );

  const handleOnChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }, []);

  return (
    <div className="px-18 py-12">
      <p className="font-bold text-gray-700 text-center text-3xl tracking-[0.1px] mb-4">
        Créer un compte
      </p>
      <GoogleSignin />
      <p className="text-center text-gray-400 mt-4"> Ou</p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 mt-4 max-w-md mx-auto"
      >
        <div>
          <input
            type="text"
            name="firstName"
            placeholder="Prénom"
            value={values.firstName}
            required
            onChange={handleOnChange}
            className="w-full border border-gray-300 text-sm rounded-3xl px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
          />
        </div>
        <div>
          <input
            type="text"
            name="lastName"
            placeholder="Nom"
            value={values.lastName}
            required
            onChange={handleOnChange}
            className="w-full border border-gray-300 text-sm rounded-3xl px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
          />
        </div>
        <div>
          <input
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
          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            autoComplete="new-password"
            value={values.password}
            required
            onChange={handleOnChange}
            className="w-full border border-gray-300 rounded-3xl px-4 py-2 text-gray-700 text-sm focus:outline-none focus:border-black"
          />
        </div>
        <div>
          <input
            type="tel"
            name="phoneNumber"
            placeholder="Numéro de téléphone"
            value={values.phoneNumber}
            required
            onChange={handleOnChange}
            className="w-full border border-gray-300 text-sm rounded-3xl px-4 py-2 text-gray-700 focus:outline-none focus:border-black"
          />
        </div>
        <CtaBtn ctaText="Créer mon compte" />
      </form>
      {error && <p className="text-red-500 mt-2 text-center">{error}</p>}
      {success && (
        <div className="text-green-600 text-center mt-4">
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
