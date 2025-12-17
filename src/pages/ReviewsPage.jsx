import { reviews } from '../data/mockData'

function ReviewsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 lg:px-8 lg:py-12">
      <h1 className="mb-2 text-xl font-semibold text-slate-50 sm:text-2xl">
        Reviews & testimonials
      </h1>
      <p className="mb-6 text-xs text-slate-400 sm:text-sm">
        Real stories, star ratings, and photos shared by travelers who booked with us.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl bg-slate-900/80 p-4 text-xs ring-1 ring-white/5"
          >
            <div className="mb-2 flex items-center justify-between">
              <div>
                <p className="text-slate-100 font-semibold">{review.name}</p>
                <p className="text-[11px] text-slate-400">{review.trip}</p>
                {review.date && (
                  <p className="text-[10px] text-slate-500 mt-0.5">{review.date}</p>
                )}
              </div>
              <div className="rounded-full bg-slate-950/70 px-2 py-1 text-[11px] text-yellow-300 font-semibold">
                ★ {review.rating.toFixed(1)}
              </div>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">{review.content}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

export default ReviewsPage


