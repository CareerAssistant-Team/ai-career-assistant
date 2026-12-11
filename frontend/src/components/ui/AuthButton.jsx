
function AuthButton({
  children,
  type = "submit",
  loading = false,
  disabled = false,
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition duration-200 hover:from-violet-500 hover:to-indigo-500 hover:shadow-violet-900/40 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}

export default AuthButton;
