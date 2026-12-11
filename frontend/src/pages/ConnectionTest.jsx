
import { useState } from "react";
import api from "../services/api";

function ConnectionTest() {
  const [result, setResult] = useState("Not tested");
  const [loading, setLoading] = useState(false);

  async function testConnection() {
    setLoading(true);
    setResult("Connecting...");

    try {
      const response = await api.get("/api/health");

      setResult(response.data);

    } catch (error) {
      setResult(
        error.response?.data?.message ||
        error.message ||
        "Connection failed"
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080b16] p-5">
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8">

        <h1 className="text-2xl font-bold text-white">
          Backend Connection
        </h1>

        <p className="mt-3 text-sm text-slate-400">
          Test communication between React and Spring Boot.
        </p>

        <button
          onClick={testConnection}
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-500 disabled:opacity-50"
        >
          {loading ? "Connecting..." : "Test Connection"}
        </button>

        <div className="mt-5 wrap-break-word rounded-xl bg-slate-950 p-4 text-sm text-slate-300">
          {result}
        </div>

      </div>
    </div>
  );
}

export default ConnectionTest;
