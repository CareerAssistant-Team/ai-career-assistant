
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function AuthInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  icon: Icon,
  name,
  error,
  autoComplete,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className="w-full space-y-2">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-slate-300"
      >
        {label}
      </label>

      <div
        className={`flex items-center gap-3 rounded-xl border bg-slate-950/70 px-4 transition ${
          error
            ? "border-red-500"
            : "border-slate-700 focus-within:border-violet-500"
        }`}
      >
        {Icon && (
          <Icon size={18} className="shrink-0 text-slate-500" />
        )}

        <input
          id={name}
          name={name}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          className="min-w-0 flex-1 bg-transparent py-3.5 text-sm text-white scheme-dark outline-none placeholder:text-slate-600"
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((previous) => !previous)}
            className="text-slate-500 transition hover:text-white"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}
    </div>
  );
}

export default AuthInput;
