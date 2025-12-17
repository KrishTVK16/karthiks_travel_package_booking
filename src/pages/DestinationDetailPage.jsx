import { useParams, Link } from 'react-router-dom'
import { destinations, packages } from '../data/mockData'

function DestinationDetailPage() {
  const { slug } = useParams()
  const destination = destinations.find((d) => d.slug === slug)
  const destinationPackages = packages.filter((p) => p.destinationId === destination?.id)

  if (!destination) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-12">
        <h1 className="text-xl font-semibold text-slate-50">Destination not found</h1>
        <Link to="/destinations" className="mt-4 inline-block text-teal-300 hover:text-teal-200">
          ← Back to destinations
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-12">
      <div className="mb-4">
        <Link to="/destinations" className="text-xs text-teal-300 hover:text-teal-200">
          ← Back to destinations
        </Link>
      </div>
      <div className="grid gap-8 lg:grid-cols-[2fr,1.2fr]">
        <section className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-300">
              Destination overview
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-slate-50 sm:text-3xl">
              {destination.name}
            </h1>
            <p className="mt-2 text-sm text-slate-400">{destination.fullDescription}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Best time to visit
              </p>
              <p className="mt-2 text-slate-100">{destination.bestTime}</p>
              <p className="mt-1 text-[11px] text-slate-400">
                Ideal weather conditions for the best travel experience.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Top attractions
              </p>
              <ul className="mt-2 space-y-1 text-slate-100">
                {destination.attractions.map((attraction, idx) => (
                  <li key={idx}>• {attraction}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Travel style
              </p>
              <p className="mt-2 text-slate-100">{destination.travelStyle}</p>
              <p className="mt-1 text-[11px] text-slate-400">
                Perfect for various travel preferences and groups.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-slate-100 sm:text-base">
              Photo gallery
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-28 rounded-2xl bg-gradient-to-br from-sky-500 via-teal-400 to-orange-400"
                />
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-5">
          <div className="rounded-3xl bg-slate-900/80 p-4 shadow-xl ring-1 ring-white/10">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Available packages
            </p>
            <div className="mt-3 space-y-3 text-xs">
              {destinationPackages.length > 0 ? (
                destinationPackages.map((pkg) => (
                  <Link
                    key={pkg.id}
                    to={`/packages/${pkg.id}`}
                    className="block rounded-2xl bg-slate-950/80 p-3 ring-1 ring-white/5 transition hover:ring-teal-400/50"
                  >
                    <p className="font-semibold text-slate-100">
                      {pkg.durationLabel} {pkg.title}
                      {pkg.travelType === 'Honeymoon' && (
                        <span className="ml-1 rounded-full bg-teal-500/10 px-2 py-0.5 text-[10px] font-medium text-teal-300">
                          Popular
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400">{pkg.highlight}</p>
                    <p className="mt-2 text-[11px] font-medium text-teal-300">
                      From {pkg.price} / person
                    </p>
                  </Link>
                ))
              ) : (
                <p className="text-slate-400">No packages available for this destination.</p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default DestinationDetailPage



