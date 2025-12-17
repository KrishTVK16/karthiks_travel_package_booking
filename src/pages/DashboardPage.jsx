function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 lg:px-8 lg:py-12">
      <h1 className="mb-2 text-xl font-semibold text-slate-50 sm:text-2xl">
        My dashboard
      </h1>
      <p className="mb-6 text-xs text-slate-400 sm:text-sm">
        View your bookings, payments, invoices, and profile details in one place.
      </p>

      <div className="grid gap-4 lg:grid-cols-[1.2fr,1.1fr]">
        <section className="space-y-4">
          <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              My bookings
            </p>
            <div className="mt-3 space-y-2">
              <div className="rounded-xl bg-slate-950/70 p-3">
                <p className="text-slate-100">
                  5N/6D Paradise Beach & City Escape ·{' '}
                  <span className="text-teal-300">Upcoming</span>
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Check-in: 12 Feb 2026 · 2 travelers · Paid
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Actions: View voucher · Download invoice · Cancel / reschedule
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Payment history
            </p>
            <p className="mt-2 text-[11px] text-slate-400">
              List of past payments with status (success, pending, refunded).
            </p>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Profile settings
            </p>
            <p className="mt-2 text-[11px] text-slate-400">
              Manage name, contact details, preferences, and saved travelers.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Invoices & documents
            </p>
            <p className="mt-2 text-[11px] text-slate-400">
              Download invoices, vouchers, and visa supporting documents.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default DashboardPage



