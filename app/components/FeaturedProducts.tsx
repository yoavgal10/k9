const products = [
  {
    emoji: "🦴",
    name: "Premium Dog Chew Bones",
    category: "Dogs",
    price: "$12.99",
    badge: "Best Seller",
    badgeColor: "bg-amber-100 text-amber-700",
  },
  {
    emoji: "🐟",
    name: "Salmon Grain-Free Cat Food",
    category: "Cats",
    price: "$24.99",
    badge: "Vet Approved",
    badgeColor: "bg-green-100 text-green-700",
  },
  {
    emoji: "🎾",
    name: "Interactive Fetch Ball Set",
    category: "Dogs",
    price: "$18.99",
    badge: "New",
    badgeColor: "bg-sky-100 text-sky-700",
  },
  {
    emoji: "🏠",
    name: "Cosy Orthopedic Pet Bed",
    category: "Dogs & Cats",
    price: "$49.99",
    badge: "Popular",
    badgeColor: "bg-rose-100 text-rose-700",
  },
];

export default function FeaturedProducts() {
  return (
    <section id="shop" className="py-16 md:py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-2">
              Featured Products
            </h2>
            <p className="text-stone-500">Our customers' top picks this month.</p>
          </div>
          <a
            href="#shop"
            className="text-amber-600 font-semibold hover:text-amber-700 text-sm flex items-center gap-1 shrink-0"
          >
            View all products <span>→</span>
          </a>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group"
            >
              {/* Product image area */}
              <div className="flex items-center justify-center h-44 bg-stone-50 border-b border-stone-100">
                <span className="text-6xl group-hover:scale-110 transition-transform duration-200">
                  {product.emoji}
                </span>
              </div>

              {/* Product info */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-stone-400 font-medium">{product.category}</span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${product.badgeColor}`}>
                    {product.badge}
                  </span>
                </div>
                <h3 className="font-semibold text-stone-800 text-sm leading-snug mb-3">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-stone-900">{product.price}</span>
                  <button className="px-4 py-1.5 bg-amber-500 text-white text-xs font-semibold rounded-full hover:bg-amber-600 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
