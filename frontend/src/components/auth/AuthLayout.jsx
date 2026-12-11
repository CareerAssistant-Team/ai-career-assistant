
import { Sparkles } from "lucide-react";

function AuthLayout({ children, title, subtitle }) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080b16] px-4 py-10 sm:px-6">

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-violet-700/20 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-2xl shadow-black/40 backdrop-blur-xl lg:grid-cols-2">

        {/* Branding section */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-violet-950 via-slate-900 to-indigo-950 p-12 lg:flex">

          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
                <Sparkles size={22} />
              </div>

              <span className="text-lg font-bold tracking-wide text-white">
                Career<span className="text-violet-400">AI</span>
              </span>
            </div>

            <div className="mt-24">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-300">
                Your future starts here
              </p>

              <h1 className="mt-5 text-4xl font-bold leading-tight text-white xl:text-5xl">
                Turn your ambitions into
                <span className="block text-violet-400">
                  achievements.
                </span>
              </h1>

              <p className="mt-6 max-w-sm text-base leading-7 text-slate-400">
                Your intelligent career companion. Discover your strengths,
                improve your skills and move confidently toward your goals.
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            Intelligent guidance. Meaningful growth.
          </p>
        </section>

        {/* Form section */}
        <section className="flex min-w-0 flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">

          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-2 text-lg font-bold text-white">
              <Sparkles className="text-violet-400" size={22} />
              Career<span className="text-violet-400">AI</span>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              {title}
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              {subtitle}
            </p>
          </div>

          {children}

          <p className="mt-8 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} CareerAI. All rights reserved.
          </p>
        </section>
      </div>
    </main>
  );
}

export default AuthLayout;
