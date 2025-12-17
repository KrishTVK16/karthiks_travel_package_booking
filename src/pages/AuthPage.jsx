function AuthPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl bg-slate-900/90 p-6 shadow-2xl ring-1 ring-white/10">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-300">
          Login / Register
        </p>
        <h1 className="mt-1 text-xl font-semibold text-slate-50">Welcome back, traveler</h1>
        <p className="mt-1 text-xs text-slate-400">
          Sign in to manage bookings, save trips, and access exclusive deals.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
          <button className="rounded-full bg-slate-50 py-2 font-semibold text-slate-900">
            Login
          </button>
          <button className="rounded-full bg-slate-900 py-2 font-semibold text-slate-200 ring-1 ring-white/10">
            Register
          </button>
        </div>

        <div className="mt-4 space-y-2 text-xs">
          <div>
            <label className="text-[11px] text-slate-300">Email</label>
            <input
              className="mt-1 h-9 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-300">Password / OTP</label>
            <input
              type="password"
              className="mt-1 h-9 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
              placeholder="••••••••"
            />
          </div>
          <button className="mt-3 w-full rounded-full bg-gradient-to-r from-sky-500 via-teal-400 to-orange-400 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/30">
            Continue
          </button>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-px flex-1 bg-slate-700" />
            <span className="text-[10px] text-slate-500">or continue with</span>
            <span className="h-px flex-1 bg-slate-700" />
          </div>
          <button className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 py-2 text-xs font-semibold text-slate-100 ring-1 ring-white/10">
            <span className="h-4 w-4 rounded-full bg-white" />
            Google
          </button>
        </div>
      </div>
    </div>
  )
}

export default AuthPage



