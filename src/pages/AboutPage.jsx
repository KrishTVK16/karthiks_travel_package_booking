function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 lg:px-8 lg:py-12">
      <h1 className="mb-2 text-xl font-semibold text-slate-50 sm:text-2xl">About us</h1>
      <p className="mb-6 text-xs text-slate-400 sm:text-sm">
        Share your story, mission, licenses, certifications, and partner network.
      </p>

      <div className="space-y-6 text-xs text-slate-300">
        <div className="rounded-2xl bg-slate-900/80 p-6 ring-1 ring-white/5">
          <h2 className="mb-3 text-sm font-semibold text-slate-100">Our Story</h2>
          <p className="leading-relaxed">
            WanderWave Travel was founded with a simple mission: to make extraordinary travel
            experiences accessible to everyone. With over 10 years of experience in the travel
            industry, we've helped more than 50,000 travelers discover their dream destinations.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-900/80 p-4 ring-1 ring-white/5">
            <p className="text-2xl font-semibold text-teal-300">50,000+</p>
            <p className="mt-1 text-[11px] text-slate-400">Happy Travelers</p>
          </div>
          <div className="rounded-2xl bg-slate-900/80 p-4 ring-1 ring-white/5">
            <p className="text-2xl font-semibold text-teal-300">100+</p>
            <p className="mt-1 text-[11px] text-slate-400">Destinations</p>
          </div>
          <div className="rounded-2xl bg-slate-900/80 p-4 ring-1 ring-white/5">
            <p className="text-2xl font-semibold text-teal-300">4.8★</p>
            <p className="mt-1 text-[11px] text-slate-400">Average Rating</p>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900/80 p-6 ring-1 ring-white/5">
          <h2 className="mb-3 text-sm font-semibold text-slate-100">Our Values</h2>
          <ul className="space-y-2 leading-relaxed">
            <li>• <strong>Transparency:</strong> No hidden fees, clear pricing, and honest recommendations</li>
            <li>• <strong>Quality:</strong> Curated experiences with verified partners and premium accommodations</li>
            <li>• <strong>Support:</strong> 24/7 assistance before, during, and after your trip</li>
            <li>• <strong>Trust:</strong> Licensed and certified travel agency with secure payment processing</li>
          </ul>
        </div>

        <div className="rounded-2xl bg-slate-900/80 p-6 ring-1 ring-white/5">
          <h2 className="mb-3 text-sm font-semibold text-slate-100">Our Team</h2>
          <p className="leading-relaxed">
            Our team of travel experts works closely with on-ground partners across the globe to
            ensure seamless experiences. From destination specialists to customer support, we're
            dedicated to making your journey memorable.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AboutPage



