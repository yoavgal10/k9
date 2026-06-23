import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-amber-50 overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute -top-16 -right-16 w-72 h-72 bg-amber-200 rounded-full opacity-30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-96 h-96 bg-orange-200 rounded-full opacity-20 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <span>🐶</span>
            <span>Loved by 10,000+ happy pets</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 leading-tight mb-6">
            Everything{" "}
            <span className="text-amber-500">Your Pet</span>{" "}
            Needs
          </h1>

          {/* Subtext */}
          <p className="text-lg text-stone-600 mb-10 max-w-xl leading-relaxed">
            Premium food, toys, accessories, and expert care products — all in
            one place. Because your furry family deserves the best.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="#shop"
              className="px-8 py-3.5 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-600 transition-colors shadow-md hover:shadow-lg"
            >
              Shop Now
            </Link>
            <Link
              href="#categories"
              className="px-8 py-3.5 bg-white text-stone-700 font-semibold rounded-full border border-stone-200 hover:border-amber-400 hover:text-amber-600 transition-colors shadow-sm"
            >
              Browse Categories
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-stone-500">
            <span className="flex items-center gap-1.5">
              <span className="text-green-500">✓</span> Free shipping over $50
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-green-500">✓</span> 30-day returns
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-green-500">✓</span> Vet-approved products
            </span>
          </div>
        </div>

        {/* Hero illustration area */}
        <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 items-center justify-center w-80 h-80 bg-white rounded-3xl shadow-xl">
          <div className="text-center">
            <div className="text-8xl mb-4">🐕</div>
            <div className="flex justify-center gap-3 text-4xl">
              <span>🐈</span>
              <span>🐦</span>
              <span>🐟</span>
            </div>
            <p className="mt-4 text-sm text-stone-400 font-medium">All pets welcome</p>
          </div>
        </div>
      </div>
    </section>
  );
}
