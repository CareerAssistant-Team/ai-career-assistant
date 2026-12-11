
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  Mail,
  LockKeyhole,
  User,
  ArrowRight,
} from "lucide-react";

import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/ui/AuthInput";
import AuthButton from "../components/ui/AuthButton";
import authService from "../services/authService";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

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
    setSuccessMessage("");
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    } else if (formData.fullName.trim().length > 100) {
      newErrors.fullName = "Maximum 100 characters allowed.";
    }

    if (!formData.username.trim()) {
      newErrors.username = "Username is required.";
    } else if (!/^[a-zA-Z0-9_]{3,50}$/.test(formData.username.trim())) {
      newErrors.username =
        "Use 3–50 letters, numbers or underscores.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password =
        "Password must contain at least 8 characters.";
    } else if (formData.password.length > 72) {
      newErrors.password = "Password cannot exceed 72 characters.";
    }

    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setServerError("");
    setSuccessMessage("");

    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      setIsSubmitting(true);

      const registrationData = {
        fullName: formData.fullName.trim(),
        username: formData.username.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      };

      const response = await authService.register(registrationData);

      setSuccessMessage(
        response.message ||
          "Registration successful! Please check your email to verify your account."
      );

      setFormData({
        fullName: "",
        username: "",
        email: "",
        password: "",
      });
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        error.message ||
        "Registration failed. Please try again.";

      setServerError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start building your future with intelligent career guidance."
    >
      <form onSubmit={handleSubmit} className="space-y-4">

        {serverError && (
          <div
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          >
            {serverError}
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
          >
            {successMessage}
          </div>
        )}

        <AuthInput
          label="Full Name"
          name="fullName"
          placeholder="Enter your full name"
          value={formData.fullName}
          onChange={handleChange}
          icon={UserRound}
          autoComplete="name"
          error={errors.fullName}
        />

        <AuthInput
          label="Username"
          name="username"
          placeholder="Choose a username"
          value={formData.username}
          onChange={handleChange}
          icon={User}
          autoComplete="username"
          error={errors.username}
        />

        <AuthInput
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          icon={Mail}
          autoComplete="email"
          error={errors.email}
        />

        <AuthInput
          label="Password"
          name="password"
          type="password"
          placeholder="Create a strong password"
          value={formData.password}
          onChange={handleChange}
          icon={LockKeyhole}
          autoComplete="new-password"
          error={errors.password}
        />

        <div className="pt-2">
          <AuthButton loading={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Create Account"}
            {!isSubmitting && <ArrowRight size={17} />}
          </AuthButton>
        </div>

        <div className="flex items-center gap-4 py-2">
          <div className="h-px flex-1 bg-slate-700" />
          <span className="text-xs uppercase tracking-wider text-slate-500">
            Or sign up with
          </span>
          <div className="h-px flex-1 bg-slate-700" />
        </div>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-700 bg-slate-950/50 px-5 py-3.5 text-sm font-medium text-slate-200 transition hover:border-violet-500/60 hover:bg-slate-800"
          onClick={() => {
            authService.googleLogin();
          }}
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-sm font-bold text-blue-600">
            G
          </span>
          Sign up with Google
        </button>
      </form>

      <div className="mt-7 text-center text-sm text-slate-400">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-violet-400 transition hover:text-violet-300"
        >
          Sign in
        </Link>
      </div>
    </AuthLayout>
  );
}

export default Register;
