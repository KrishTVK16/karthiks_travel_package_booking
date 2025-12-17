function AdminPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-12">
      <h1 className="mb-2 text-xl font-semibold text-slate-50 sm:text-2xl">Admin panel</h1>
      <p className="mb-6 text-xs text-slate-400 sm:text-sm">
        Internal tools to manage packages, pricing & availability, bookings, coupons, and
        analytics.
      </p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          'Manage packages',
          'Pricing & availability',
          'Booking management',
          'User management',
          'Coupon management',
          'Reports & analytics',
        ].map((label) => (
          <article
            key={label}
            className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5"
          >
            <h2 className="text-sm font-semibold text-slate-100">{label}</h2>
            <p className="mt-1 text-[11px] text-slate-400">
              Placeholder UI for tables, filters, and actions to manage {label.toLowerCase()}.
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}

export default AdminPage



