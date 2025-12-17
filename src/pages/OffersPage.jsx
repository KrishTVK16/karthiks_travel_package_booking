import { offers } from '../data/mockData'

function OffersPage() {
  const allOffers = [
    ...offers,
    {
      id: 'offer-referral',
      title: 'Refer a friend & get ₹2,000 off',
      description: 'Share WanderWave with friends and earn credits on their first booking.',
      tag: 'Referral',
    },
    {
      id: 'offer-earlybird',
      title: 'Early bird discount up to 15%',
      description: 'Book 60+ days in advance and save on select international packages.',
      tag: 'Early Bird',
    },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-12">
      <h1 className="mb-2 text-xl font-semibold text-slate-50 sm:text-2xl">
        Offers & deals
      </h1>
      <p className="mb-6 text-xs text-slate-400 sm:text-sm">
        Discover seasonal discounts, last-minute deals, coupon codes, and referral rewards.
      </p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {allOffers.map((offer) => (
          <article
            key={offer.id}
            className="group rounded-2xl bg-slate-900/80 p-4 text-xs shadow-md ring-1 ring-white/5 transition hover:ring-orange-400/50"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-300">
              {offer.tag}
            </p>
            <h2 className="mt-1 text-sm font-semibold text-slate-100 group-hover:text-orange-300 transition">
              {offer.title}
            </h2>
            <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">{offer.description}</p>
            <button className="mt-3 w-full rounded-full bg-slate-50 px-3 py-1.5 text-[11px] font-semibold text-slate-900 transition hover:bg-teal-300">
              Apply Now
            </button>
          </article>
        ))}
      </div>
    </div>
  )
}

export default OffersPage


