import { useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { destinations, packages, reviews } from '../data/mockData'

const heroBg =
  'bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),transparent_55%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.18),transparent_55%)]'

function HomePage() {
  const navigate = useNavigate()
  const popularDestinations = useMemo(() => destinations.slice(0, 4), [])
  const featuredPackage = packages[0]
  const featuredReview = reviews[0]

  const handleSearch = () => {
    navigate('/packages')
  }

  return (
    <div className={`relative overflow-hidden pb-16 ${heroBg}`}>
      <section className="mx-auto flex max-w-7xl flex-col gap-10 px-4 pt-10 lg:flex-row lg:items-center lg:gap-16 lg:px-8 lg:pt-16">
        <div className="relative z-10 max-w-xl space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/60 px-3 py-1 text-xs font-medium text-teal-200 ring-1 ring-teal-400/40">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
            50,000+ happy travelers · 4.8★ rated
          </span>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            Discover handpicked{' '}
            <span className="bg-gradient-to-r from-sky-400 via-teal-300 to-orange-300 bg-clip-text text-transparent">
              travel packages
            </span>
            {' '}in one place.
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Compare curated itineraries, exclusive deals, and verified reviews. From quick
            weekend getaways to luxury honeymoons, design your next escape in a few clicks.
          </p>

          <div className="rounded-3xl bg-slate-900/70 p-3 shadow-[0_18px_60px_rgba(15,23,42,0.9)] ring-1 ring-white/10 backdrop-blur">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Destination
                </label>
                <input
                  type="text"
                  placeholder="Where to?"
                  className="h-10 rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 placeholder:text-slate-500 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Dates
                </label>
                <input
                  type="text"
                  placeholder="Select dates"
                  className="h-10 rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 placeholder:text-slate-500 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Budget
                </label>
                <select className="h-10 rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60">
                  <option value="">Any</option>
                  <option value="budget">Budget</option>
                  <option value="premium">Premium</option>
                  <option value="luxury">Luxury</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Duration
                </label>
                <select className="h-10 rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60">
                  <option value="">Any</option>
                  <option value="weekend">1-3 days</option>
                  <option value="week">4-7 days</option>
                  <option value="long">8+ days</option>
                </select>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <button 
                onClick={handleSearch}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-500 via-teal-400 to-orange-400 px-6 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition hover:brightness-110 hover:scale-105 active:scale-95">
                Search Packages
              </button>
              <p className="text-[11px] text-slate-400">
                Or explore{' '}
                <span className="font-semibold text-teal-300">curated experiences</span> by
                travel style.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-2">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-500/10 text-xs font-semibold text-teal-300 ring-1 ring-teal-500/40">
                4.8
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-slate-100">Trusted by travelers</p>
                <p className="text-[11px] text-slate-400">Verified reviews & safe payments</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-sky-500" />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-slate-100">Best price guarantee</p>
                <p className="text-[11px] text-slate-400">Transparent pricing & no hidden fees</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex-1">
          <div className="mx-auto grid max-w-md gap-4 sm:max-w-lg sm:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl bg-card-gradient p-4 shadow-2xl ring-1 ring-white/10">
              <div className="mb-8 flex items-center justify-between text-xs text-slate-300">
                <span className="rounded-full bg-slate-900/60 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-teal-300">
                  Popular this month
                </span>
                <span>{featuredPackage?.durationLabel}</span>
              </div>
              <p className="text-sm font-semibold text-slate-50">
                {featuredPackage?.title}
              </p>
              <p className="mt-1 text-[11px] text-slate-300">
                {featuredPackage?.highlight}
              </p>
              <div className="mt-4 flex items-center justify-between text-xs">
                <p className="font-semibold text-teal-300">
                  {featuredPackage?.price}{' '}
                  <span className="text-[11px] text-slate-400">/ person</span>
                </p>
                <p className="text-[11px] text-orange-300">Limited festive offer</p>
              </div>
            </div>
            <div className="space-y-4 sm:mt-8">
              <div className="rounded-3xl bg-slate-900/80 p-4 text-xs shadow-xl ring-1 ring-white/5">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Why choose us
                </p>
                <ul className="space-y-1.5 text-slate-300">
                  <li>✓ Curated itineraries by destination experts</li>
                  <li>✓ Partnered with top hotels & airlines</li>
                  <li>✓ 24x7 trip assistance & local support</li>
                </ul>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-4 text-xs shadow-xl ring-1 ring-white/5">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Recent reviews
                </p>
                <p className="text-[11px] text-slate-300">“{featuredReview?.content}”</p>
                <p className="mt-2 text-[11px] font-medium text-slate-100">
                  — {featuredReview?.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-7xl space-y-6 px-4 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-100 sm:text-base">
              Popular destinations
            </h2>
            <p className="text-[11px] text-slate-400 sm:text-xs">
              Discover what travelers are booking right now.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popularDestinations.map((destination) => (
            <Link
              key={destination.id}
              to={`/destinations/${destination.slug}`}
              className="group overflow-hidden rounded-2xl bg-slate-900/80 shadow-lg ring-1 ring-white/5 transition hover:ring-white/20"
            >
              <div className="relative h-32 overflow-hidden bg-gradient-to-br from-sky-500 via-teal-400 to-orange-400 transition group-hover:scale-105">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(15,23,42,0.2),transparent_60%)]" />
                <div className="absolute bottom-2 left-3 rounded-full bg-slate-950/70 px-2 py-1 text-[10px] font-medium text-slate-100 shadow-sm ring-1 ring-white/20">
                  View packages
                </div>
              </div>
              <div className="space-y-2 p-3">
                <h3 className="text-xs font-semibold text-slate-100 group-hover:text-teal-300 transition">
                  {destination.name}
                </h3>
                <p className="text-[11px] text-slate-400">{destination.description}</p>
                <p className="text-[11px] font-medium text-teal-300">
                  Starting from {destination.startingFrom} / person
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage


