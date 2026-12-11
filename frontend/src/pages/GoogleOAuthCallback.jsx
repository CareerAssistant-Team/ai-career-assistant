
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { LoaderCircle, ShieldAlert } from "lucide-react";

import authService from "../services/authService";

function GoogleOAuthCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [errorMessage, setErrorMessage] = useState("");

  // Prevent duplicate exchanges when React StrictMode runs effects twice.
  const exchangeStarted = useRef(false);

  useEffect(() => {
    if (exchangeStarted.current) {
      return;
    }

    exchangeStarted.current = true;

    async function completeGoogleLogin() {
      const code = searchParams.get("code");

      if (!code) {
        setErrorMessage(
          "Google authentication code was not found. Please try again."
        );
        return;
      }

      try {
        const response =
          await authService.exchangeGoogleCode(code);

        if (!response.accessToken) {
          throw new Error(
            "The server did not return an access token."
          );
        }

        localStorage.setItem(
          "accessToken",
          response.accessToken
        );

        navigate("/dashboard", {
          replace: true,
        });
      } catch (error) {
        const message =
          error.response?.data?.message ||
          error.message ||
          "Google login failed. Please try again.";

        setErrorMessage(message);
      }
    }

    completeGoogleLogin();
  }, [navigate, searchParams]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center shadow-xl">
        {errorMessage ? (
          <>
            <ShieldAlert
              size={42}
              className="mx-auto mb-5 text-red-400"
            />

            <h1 className="text-xl font-bold">
              Google sign-in failed
            </h1>

            <p
              role="alert"
              className="mt-3 text-sm text-red-300"
            >
              {errorMessage}
            </p>

            <Link
              to="/login"
              className="mt-6 inline-block rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold transition hover:bg-violet-500"
            >
              Return to Login
            </Link>
          </>
        ) : (
          <>
            <LoaderCircle
              size={42}
              className="mx-auto mb-5 animate-spin text-violet-400"
            />

            <h1 className="text-xl font-bold">
              Completing Google sign-in
            </h1>

            <p className="mt-3 text-sm text-slate-400">
              Securely connecting your account. Please wait...
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default GoogleOAuthCallback;
