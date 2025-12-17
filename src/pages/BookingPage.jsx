function BookingPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 lg:px-8 lg:py-12">
      <h1 className="mb-4 text-xl font-semibold text-slate-50 sm:text-2xl">
        Booking & checkout
      </h1>
      <p className="mb-8 text-xs text-slate-400 sm:text-sm">
        Review your package, enter traveler details, select dates & rooms, and complete
        payment securely.
      </p>

      <div className="grid gap-6 lg:grid-cols-[1.5fr,1fr]">
        <section className="space-y-6">
          <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Traveler details
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="text-[11px] text-slate-300">Full name</label>
                <input
                  className="h-9 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
                  placeholder="As per government ID"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-300">Email</label>
                <input
                  className="h-9 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
                  placeholder="you@example.com"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-300">Phone</label>
                <input
                  className="h-9 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
                  placeholder="+91 ..."
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-300">No. of travelers</label>
                <input
                  type="number"
                  min="1"
                  className="h-9 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
                  placeholder="2"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Dates & rooms
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div className="space-y-1">
                <label className="text-[11px] text-slate-300">Check-in</label>
                <input
                  type="date"
                  className="h-9 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-300">Check-out</label>
                <input
                  type="date"
                  className="h-9 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-slate-300">Rooms</label>
                <select className="h-9 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60">
                  <option>1 room</option>
                  <option>2 rooms</option>
                  <option>3 rooms</option>
                </select>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Add-ons & coupon
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="text-[11px] text-slate-300">Add-ons</p>
                <div className="space-y-1.5 text-[11px] text-slate-300">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="h-3 w-3 rounded border-slate-600" />
                    Travel insurance
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="h-3 w-3 rounded border-slate-600" />
                    Airport pickup
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="h-3 w-3 rounded border-slate-600" />
                    Local guide
                  </label>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[11px] text-slate-300">Coupon code</p>
                <div className="flex gap-2">
                  <input
                    className="h-9 flex-1 rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
                    placeholder="ENTER CODE"
                  />
                  <button className="h-9 rounded-xl bg-slate-50 px-3 text-[11px] font-semibold text-slate-900">
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rounded-2xl bg-slate-900/90 p-4 text-xs ring-1 ring-white/10">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Trip summary
            </p>
            <p className="mt-2 text-slate-100">
              5N/6D Paradise Beach & City Escape · 2 adults
            </p>
            <div className="mt-3 space-y-1">
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Base package</span>
                <span>₹49,999</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>Taxes & fees</span>
                <span>₹4,999</span>
              </div>
              <div className="flex justify-between text-[11px] text-teal-300">
                <span>Coupon savings</span>
                <span>-₹2,000</span>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 text-xs">
              <span className="font-semibold text-slate-100">Total payable</span>
              <span className="text-lg font-semibold text-teal-300">₹52,998</span>
            </div>
            <button className="mt-4 w-full rounded-full bg-gradient-to-r from-sky-500 via-teal-400 to-orange-400 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/30">
              Proceed to payment
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default BookingPage



