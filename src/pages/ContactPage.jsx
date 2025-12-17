function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 lg:px-8 lg:py-12">
      <h1 className="mb-2 text-xl font-semibold text-slate-50 sm:text-2xl">Contact us</h1>
      <p className="mb-6 text-xs text-slate-400 sm:text-sm">
        Reach us via inquiry form, WhatsApp, phone, email, or visit our office.
      </p>

      <div className="grid gap-6 lg:grid-cols-[1.3fr,1fr]">
        <form className="space-y-3 text-xs">
          <div>
            <label className="text-[11px] text-slate-300">Full name</label>
            <input
              className="mt-1 h-9 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
              placeholder="Your name"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-[11px] text-slate-300">Email</label>
              <input
                className="mt-1 h-9 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-300">Phone / WhatsApp</label>
              <input
                className="mt-1 h-9 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
                placeholder="+91 ..."
              />
            </div>
          </div>
          <div>
            <label className="text-[11px] text-slate-300">Message</label>
            <textarea
              rows={4}
              className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-xs text-slate-100 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/60"
              placeholder="Share your travel dates, destination, and preferences."
            />
          </div>
          <button className="mt-2 w-full rounded-full bg-gradient-to-r from-sky-500 via-teal-400 to-orange-400 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/30">
            Submit inquiry
          </button>
        </form>

        <aside className="space-y-4 text-xs text-slate-300">
          <div className="rounded-2xl bg-slate-900/80 p-4 ring-1 ring-white/5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Contact details
            </p>
            <p className="mt-2">Phone: +91-XXXXXXXXXX</p>
            <p>Email: support@wanderwave.com</p>
            <p className="mt-2 text-[11px] text-teal-300">
              WhatsApp: Click-to-chat integration placeholder
            </p>
          </div>
          <div className="rounded-2xl bg-slate-900/80 p-4 ring-1 ring-white/5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Office location
            </p>
            <p className="mt-2 text-[11px] text-slate-400">
              Embed Google Maps here with office address.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default ContactPage



