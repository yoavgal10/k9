export default function Newsletter() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-amber-500">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-5xl mb-4">🐾</div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          Stay in the Loop
        </h2>
        <p className="text-amber-100 mb-8 max-w-md mx-auto">
          Subscribe for pet care tips, exclusive deals, and new product
          announcements delivered to your inbox.
        </p>

        {/* Email form */}
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-5 py-3 rounded-full bg-white text-stone-800 placeholder-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
            required
          />
          <button
            type="submit"
            className="px-7 py-3 bg-stone-900 text-white text-sm font-semibold rounded-full hover:bg-stone-800 transition-colors shrink-0"
          >
            Subscribe
          </button>
        </form>

        <p className="mt-4 text-xs text-amber-200">
          No spam, ever. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
