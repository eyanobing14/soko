import React, { useCallback, useState } from "react";
import GoogleSignin from "@/components/Boutons/GoogleSignIn";
import CtaBtn from "@/components/Boutons/ctabtn/CtaBtn";
import { useAppDispatch } from "@/hooks";
import { setLoading } from "@/store/features/commonSlice";
import { loginAPI } from "@/api/Authentication";
import { saveToken } from "@/utils/jwt";
import { useNavigate } from "react-router";

function Login() {
  const [values, setValues] = useState({
    userName: "",
    password: "",
  });
  const [error, setError] = useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      dispatch(setLoading(true));
      try {
        const payload = {
          userName: values.userName,
          password: values.password,
        };
        const res = await loginAPI(payload);
        if (res?.token) {
          saveToken(res.token);
          navigate("/", { state: { token: res.token } });
        } else {
          setError("Identifiants invalides ou erreur serveur.");
        }
      } catch {
        setError("Identifiants invalides");
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch, values, navigate]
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
      <p className="font-bold text-gray-700 text-center text-3xl tracking-[0.1px] mb-4">
        Se Connecter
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
            name="userName"
            placeholder="Nom d'utilisateur ou email"
            autoComplete="username"
            value={values.userName}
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
            autoComplete="current-password"
            value={values.password}
            required
            onChange={handleOnChange}
            className="w-full border border-gray-300 rounded-3xl px-4 py-2 text-gray-700 text-sm focus:outline-none focus:border-black"
          />
        </div>
        <div className="flex justify-end">
          <a
            href="/v1/forgot-password"
            className="text-sm text-gray-500 hover:text-black underline"
          >
            Mot de passe oublié ?
          </a>
        </div>
        <CtaBtn ctaText="Se connecter" />
      </form>
      {error && <p className="text-red-500 mt-2 text-center">{error}</p>}
    </div>
  );
}

export default Login;
