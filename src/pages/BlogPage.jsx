function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      category: 'Travel Tips',
      title: '10 Essential Tips for First-Time International Travelers',
      summary: 'Everything you need to know before your first trip abroad, from visas to currency exchange.',
    },
    {
      id: 2,
      category: 'Destination Guide',
      title: 'Complete Guide to Bali: Best Time to Visit & Must-See Places',
      summary: 'Discover the best beaches, temples, and cultural experiences in the Island of Gods.',
    },
    {
      id: 3,
      category: 'Budget Travel',
      title: 'How to Travel on a Budget: Smart Money-Saving Strategies',
      summary: 'Practical tips to make your travel dreams affordable without compromising on experiences.',
    },
    {
      id: 4,
      category: 'Travel Tips',
      title: 'Packing Like a Pro: Ultimate Travel Packing Checklist',
      summary: 'Never forget essentials again with our comprehensive packing guide for every type of trip.',
    },
    {
      id: 5,
      category: 'Destination Guide',
      title: 'Paris in 3 Days: Perfect Itinerary for First-Time Visitors',
      summary: 'Make the most of your short trip with this carefully crafted 3-day Paris itinerary.',
    },
    {
      id: 6,
      category: 'Travel Tips',
      title: 'Travel Insurance: Why You Need It and How to Choose',
      summary: 'Protect your investment and peace of mind with the right travel insurance coverage.',
    },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-12">
      <h1 className="mb-2 text-xl font-semibold text-slate-50 sm:text-2xl">
        Travel blog & guides
      </h1>
      <p className="mb-6 text-xs text-slate-400 sm:text-sm">
        SEO-focused content around travel tips, destination guides, and budget travel ideas.
      </p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <article
            key={post.id}
            className="group rounded-2xl bg-slate-900/80 p-4 text-xs shadow-md ring-1 ring-white/5 transition hover:ring-white/20"
          >
            <div className="mb-3 h-24 rounded-xl bg-gradient-to-br from-sky-500/20 via-teal-400/20 to-orange-400/20" />
            <p className="text-[11px] font-semibold uppercase tracking-wide text-sky-300">
              {post.category}
            </p>
            <h2 className="mt-1 text-sm font-semibold text-slate-100 group-hover:text-teal-300 transition">
              {post.title}
            </h2>
            <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">{post.summary}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

export default BlogPage



