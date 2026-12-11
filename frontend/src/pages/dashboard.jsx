
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  LogOut,
  UserRound,
  BriefcaseBusiness,
} from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("accessToken");
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="flex items-center justify-between border-b border-slate-800 px-6 py-5">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="text-violet-400" />
          <h1 className="text-xl font-bold">
            AI Career Assistant
          </h1>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2 text-sm transition hover:bg-slate-800"
        >
          <LogOut size={17} />
          Logout
        </button>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-3xl font-bold">
          Welcome to your Dashboard!
        </h2>

        <p className="mt-3 text-slate-400">
          Your career development journey starts here.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <UserRound
              className="mb-4 text-violet-400"
              size={30}
            />

            <h3 className="text-lg font-semibold">
              My Profile
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Manage your personal and professional information.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <BriefcaseBusiness
              className="mb-4 text-violet-400"
              size={30}
            />

            <h3 className="text-lg font-semibold">
              Career Development
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Explore your skills, career opportunities and learning roadmap.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
