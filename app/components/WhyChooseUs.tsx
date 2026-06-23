const features = [
  {
    emoji: "🚚",
    title: "Free Shipping",
    description:
      "Free delivery on all orders over $50. We ship to all 50 states, with most orders arriving in 2–3 business days.",
  },
  {
    emoji: "👩‍⚕️",
    title: "Vet Approved",
    description:
      "Every product in our store is reviewed by licensed veterinarians to ensure it's safe and beneficial for your pet.",
  },
  {
    emoji: "🔄",
    title: "Easy Returns",
    description:
      "Not satisfied? Return any item within 30 days for a full refund — no questions asked.",
  },
  {
    emoji: "💬",
    title: "Expert Support",
    description:
      "Our pet care specialists are available 7 days a week to answer questions and help you pick the right products.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-3">
            Why Pet Owners Choose K9
          </h2>
          <p className="text-stone-500 max-w-md mx-auto">
            We're passionate about pets. Here's what sets us apart.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-start p-6 rounded-2xl bg-stone-50 border border-stone-100 hover:border-amber-200 hover:bg-amber-50 transition-colors"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm text-2xl mb-4 border border-stone-100">
                {feature.emoji}
              </div>
              <h3 className="font-bold text-stone-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-stone-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
