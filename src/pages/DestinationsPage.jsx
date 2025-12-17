import { Link } from 'react-router-dom'
import { destinations } from '../data/mockData'

function DestinationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-12">
      <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-50 sm:text-2xl">
            Explore destinations
          </h1>
          <p className="text-xs text-slate-400 sm:text-sm">
            Browse by country, city, and travel style to find your perfect getaway.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <button className="rounded-full bg-slate-900 px-3 py-1 text-slate-200 ring-1 ring-white/10 hover:bg-slate-800">
            All
          </button>
          <button className="rounded-full bg-slate-900 px-3 py-1 text-slate-200 ring-1 ring-white/10 hover:bg-slate-800">
            Beaches
          </button>
          <button className="rounded-full bg-slate-900 px-3 py-1 text-slate-200 ring-1 ring-white/10 hover:bg-slate-800">
            Mountains
          </button>
          <button className="rounded-full bg-slate-900 px-3 py-1 text-slate-200 ring-1 ring-white/10 hover:bg-slate-800">
            City breaks
          </button>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((destination) => (
          <Link
            key={destination.id}
            to={`/destinations/${destination.slug}`}
            className="group overflow-hidden rounded-2xl bg-slate-900/80 shadow-md ring-1 ring-white/5 transition hover:ring-white/20"
          >
            <div className="h-32 bg-gradient-to-br from-sky-500 via-teal-400 to-orange-400 transition group-hover:scale-105" />
            <div className="space-y-2 p-3 text-xs">
              <h2 className="text-sm font-semibold text-slate-100 group-hover:text-teal-300 transition">
                {destination.name}
              </h2>
              <p className="text-slate-400">{destination.description}</p>
              <p className="text-[11px] font-medium text-teal-300">
                {destination.packagesCount} available packages · Starting from{' '}
                {destination.startingFrom}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default DestinationsPage


