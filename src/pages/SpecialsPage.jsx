function SpecialsPage() {
  const specials = [
    {
      id: 'honeymoon',
      title: 'Honeymoon Escapes',
      description: 'Romantic getaways designed for couples. Private villas, candle-light dinners, and exclusive experiences.',
      icon: '💑',
    },
    {
      id: 'group',
      title: 'Group Tours',
      description: 'Perfect for families and friends. Customized itineraries with group discounts and dedicated coordinators.',
      icon: '👨‍👩‍👧‍👦',
    },
    {
      id: 'weekend',
      title: 'Weekend Getaways',
      description: 'Quick escapes for busy professionals. 2-3 day packages to nearby destinations with hassle-free planning.',
      icon: '🏖️',
    },
    {
      id: 'corporate',
      title: 'Corporate Retreats',
      description: 'Team building and business trips. Conference facilities, group activities, and professional arrangements.',
      icon: '💼',
    },
    {
      id: 'custom',
      title: 'Custom Tours',
      description: 'Fully personalized itineraries tailored to your preferences, budget, and travel style.',
      icon: '✨',
    },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-12">
      <h1 className="mb-2 text-xl font-semibold text-slate-50 sm:text-2xl">
        Special packages
      </h1>
      <p className="mb-6 text-xs text-slate-400 sm:text-sm">
        Handpicked itineraries for honeymoons, group tours, weekend getaways, corporate
        trips, and fully customized tours.
      </p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {specials.map((special) => (
          <article
            key={special.id}
            className="group rounded-2xl bg-slate-900/80 p-4 text-xs shadow-md ring-1 ring-white/5 transition hover:ring-white/20"
          >
            <div className="mb-3 flex h-24 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 via-teal-400/20 to-orange-400/20 text-4xl transition group-hover:scale-105">
              {special.icon}
            </div>
            <h2 className="text-sm font-semibold text-slate-100 group-hover:text-teal-300 transition">
              {special.title}
            </h2>
            <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">
              {special.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}

export default SpecialsPage



