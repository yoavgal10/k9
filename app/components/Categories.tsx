const categories = [
  { emoji: "🐕", name: "Dogs", description: "Food, toys & accessories", color: "bg-amber-50 hover:bg-amber-100 border-amber-100" },
  { emoji: "🐈", name: "Cats", description: "Treats, beds & scratchers", color: "bg-orange-50 hover:bg-orange-100 border-orange-100" },
  { emoji: "🐦", name: "Birds", description: "Cages, seeds & perches", color: "bg-sky-50 hover:bg-sky-100 border-sky-100" },
  { emoji: "🐟", name: "Fish", description: "Tanks, filters & food", color: "bg-blue-50 hover:bg-blue-100 border-blue-100" },
  { emoji: "🐹", name: "Small Pets", description: "Hamsters, rabbits & more", color: "bg-rose-50 hover:bg-rose-100 border-rose-100" },
  { emoji: "🦎", name: "Reptiles", description: "Enclosures & supplements", color: "bg-green-50 hover:bg-green-100 border-green-100" },
];

export default function Categories() {
  return (
    <section id="categories" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-3">
            Shop by Category
          </h2>
          <p className="text-stone-500 max-w-md mx-auto">
            Find everything your pet needs, organised by animal type.
          </p>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href="#shop"
              className={`flex flex-col items-center text-center p-5 rounded-2xl border transition-colors cursor-pointer group ${cat.color}`}
            >
              <span className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200 inline-block">
                {cat.emoji}
              </span>
              <span className="font-semibold text-stone-800 text-sm mb-1">{cat.name}</span>
              <span className="text-xs text-stone-500 leading-tight">{cat.description}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
