import { Link } from 'react-router-dom'
import { packages } from '../data/mockData'

function PackagesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-12">
      <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-50 sm:text-2xl">
            Tour packages
          </h1>
          <p className="text-xs text-slate-400 sm:text-sm">
            Filter by budget, duration, and travel type to find your ideal package.
          </p>
        </div>

        <div className="grid gap-2 text-xs sm:grid-cols-3">
          <select className="h-9 rounded-xl border border-white/10 bg-slate-950/60 px-3 text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60">
            <option>Any budget</option>
            <option>Under ₹25,000</option>
            <option>₹25,000 – ₹75,000</option>
            <option>₹75,000+</option>
          </select>
          <select className="h-9 rounded-xl border border-white/10 bg-slate-950/60 px-3 text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60">
            <option>Any duration</option>
            <option>1–3 days</option>
            <option>4–7 days</option>
            <option>8+ days</option>
          </select>
          <select className="h-9 rounded-xl border border-white/10 bg-slate-950/60 px-3 text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60">
            <option>All travel types</option>
            <option>Family</option>
            <option>Honeymoon</option>
            <option>Adventure</option>
            <option>Corporate</option>
          </select>
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        {packages.map((pkg) => (
          <Link
            key={pkg.id}
            to={`/packages/${pkg.id}`}
            className="group flex flex-col rounded-2xl bg-slate-900/80 p-4 text-xs shadow-md ring-1 ring-white/5 transition hover:ring-white/20"
          >
            <div className="mb-3 h-28 rounded-2xl bg-gradient-to-br from-sky-500 via-teal-400 to-orange-400 transition group-hover:scale-105" />
            <h2 className="text-sm font-semibold text-slate-100 group-hover:text-teal-300 transition">
              {pkg.durationLabel} {pkg.title}
            </h2>
            <p className="mt-1 text-slate-400">{pkg.highlight}</p>
            <div className="mt-3 flex items-center justify-between">
              <p className="text-[11px] font-medium text-teal-300">
                From {pkg.price} <span className="text-slate-400">/ person</span>
              </p>
              <span className="rounded-full bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-900 group-hover:bg-teal-300 transition">
                View details
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default PackagesPage


