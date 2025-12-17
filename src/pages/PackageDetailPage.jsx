import { useParams, Link, useNavigate } from 'react-router-dom'
import { packages } from '../data/mockData'

function PackageDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const pkg = packages.find((p) => p.id === id)

  if (!pkg) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-12">
        <h1 className="text-xl font-semibold text-slate-50">Package not found</h1>
        <Link to="/packages" className="mt-4 inline-block text-teal-300 hover:text-teal-200">
          ← Back to packages
        </Link>
      </div>
    )
  }

  const handleBook = () => {
    navigate(`/booking/${pkg.id}`)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-12">
      <div className="mb-4">
        <Link to="/packages" className="text-xs text-teal-300 hover:text-teal-200">
          ← Back to packages
        </Link>
      </div>
      <div className="grid gap-8 lg:grid-cols-[2fr,1.1fr]">
        <section className="space-y-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-300">
              Package overview
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-slate-50 sm:text-3xl">
              {pkg.durationLabel} {pkg.title}
            </h1>
            <p className="mt-2 text-sm text-slate-400">{pkg.description}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Itinerary (day-wise)
              </p>
              <ul className="mt-2 space-y-1 text-slate-100">
                {pkg.itinerary.map((day, idx) => (
                  <li key={idx}>{day}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-3 text-xs">
              <div className="rounded-2xl bg-slate-900/80 p-4 ring-1 ring-white/5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Inclusions
                </p>
                <ul className="mt-2 space-y-1 text-slate-100">
                  {pkg.inclusions.map((item, idx) => (
                    <li key={idx}>✓ {item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-slate-900/80 p-4 ring-1 ring-white/5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Exclusions
                </p>
                <ul className="mt-2 space-y-1 text-slate-400">
                  {pkg.exclusions.map((item, idx) => (
                    <li key={idx}>✗ {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Hotel & transport
              </p>
              <p className="mt-2 text-slate-100">
                4★ beachfront resort + central city hotel · AC coach / private cab transfers.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Cancellation policy
              </p>
              <p className="mt-2 text-slate-100">Flexible options with transparent timelines.</p>
              <p className="mt-1 text-[11px] text-slate-400">
                Example: 100% refund if cancelled 21 days before departure.
              </p>
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rounded-3xl bg-slate-900/90 p-5 shadow-xl ring-1 ring-white/10">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Pricing & offers
            </p>
            <div className="mt-3 flex items-baseline gap-2">
              <p className="text-2xl font-semibold text-slate-50">{pkg.price}</p>
              <p className="text-[11px] text-slate-400">per person · twin sharing</p>
            </div>
            <p className="mt-1 text-[11px] text-orange-300">
              Limited-time festive offer · Save up to ₹5,000
            </p>
            <button
              onClick={handleBook}
              className="mt-4 w-full rounded-full bg-gradient-to-r from-sky-500 via-teal-400 to-orange-400 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition hover:brightness-110"
            >
              Book this package
            </button>
          </div>

          <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Add-ons
            </p>
            <ul className="mt-2 space-y-1 text-slate-100">
              <li>• Candle-light dinner upgrade</li>
              <li>• Travel insurance</li>
              <li>• Local guide & experiences</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default PackageDetailPage



