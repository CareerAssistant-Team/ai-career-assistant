
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  LockKeyhole,
  ArrowRight,
} from "lucide-react";

import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/ui/AuthInput";
import AuthButton from "../components/ui/AuthButton";
import authService from "../services/authService";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setServerError("");
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.identifier.trim()) {
      newErrors.identifier =
        "Email or username is required.";
    }

    if (!formData.password) {
      newErrors.password =
        "Password is required.";
    }

    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setServerError("");

    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      setIsSubmitting(true);

      const credentials = {
        identifier: formData.identifier.trim(),
        password: formData.password,
      };

      const response =
        await authService.login(credentials);

      if (!response.accessToken) {
        throw new Error(
          "Login succeeded but no access token was returned."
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
        error.response?.data?.detail ||
        error.message ||
        "Login failed. Please try again.";

      setServerError(message);

    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue your career journey."
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {serverError && (
          <div
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          >
            {serverError}
          </div>
        )}

        <AuthInput
          label="Email or Username"
          name="identifier"
          type="text"
          placeholder="Enter your email or username"
          value={formData.identifier}
          onChange={handleChange}
          icon={UserRound}
          autoComplete="username"
          error={errors.identifier}
        />

        <AuthInput
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          icon={LockKeyhole}
          autoComplete="current-password"
          error={errors.password}
        />

        <div className="flex justify-end">
          <button
            type="button"
            className="text-sm font-medium text-violet-400 transition hover:text-violet-300"
            onClick={() => {
              setServerError(
                "Forgot password functionality is not implemented yet."
              );
            }}
          >
            Forgot password?
          </button>
        </div>

        <AuthButton loading={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign In"}

          {!isSubmitting && (
            <ArrowRight size={17} />
          )}
        </AuthButton>

        <div className="flex items-center gap-4 py-2">
          <div className="h-px flex-1 bg-slate-700" />

          <span className="text-xs uppercase tracking-wider text-slate-500">
            Or continue with
          </span>

          <div className="h-px flex-1 bg-slate-700" />
        </div>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-700 bg-slate-950/50 px-5 py-3.5 text-sm font-medium text-slate-200 transition hover:border-violet-500/60 hover:bg-slate-800"
          onClick={() => authService.googleLogin()}
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-sm font-bold text-blue-600">
            G
          </span>

          Continue with Google
        </button>
      </form>

      <div className="mt-8 text-center text-sm text-slate-400">
        Don't have an account?{" "}

        <Link
          to="/register"
          className="font-semibold text-violet-400 transition hover:text-violet-300"
        >
          Create account
        </Link>
      </div>
    </AuthLayout>
  );
}

export default Login;
