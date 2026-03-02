const plans = [
  {
    name: "Starter",
    description: "Perfect for a single visa application",
    price: "€499",
    features: [
      "One visa type application",
      "Document checklist & review",
      "Application submission support",
      "Email support",
      "Processing status updates",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Complete",
    description: "Full-service visa support",
    price: "€899",
    features: [
      "Everything in Starter",
      "Personalized document preparation",
      "Apostille & translation guidance",
      "Priority email & chat support",
      "Post-arrival NIE/TIE assistance",
      "Family member add-on available",
    ],
    cta: "Most Popular",
    featured: true,
  },
  {
    name: "Premium",
    description: "End-to-end relocation support",
    price: "€1,499",
    features: [
      "Everything in Complete",
      "Dedicated case manager",
      "Housing search assistance",
      "Bank account setup guidance",
      "Healthcare enrollment support",
      "1-year post-arrival support",
    ],
    cta: "Go Premium",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-gray-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-600">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Transparent, Simple Pricing
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            No hidden fees. Choose the plan that fits your needs.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 ${
                plan.featured
                  ? "border-2 border-red-600 bg-white shadow-xl shadow-red-100"
                  : "border border-gray-200 bg-white"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-red-600 px-4 py-1 text-xs font-semibold text-white">
                  Most Popular
                </span>
              )}
              <h3 className="text-lg font-bold">{plan.name}</h3>
              <p className="mt-1 text-sm text-gray-500">{plan.description}</p>
              <p className="mt-6">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className="text-sm text-gray-500"> / application</span>
              </p>
              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-gray-700">
                    <svg className="mt-0.5 h-5 w-5 shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-8 block w-full rounded-full py-3 text-center text-sm font-semibold transition-colors ${
                  plan.featured
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "border border-red-200 bg-red-50 text-red-700 hover:bg-red-600 hover:text-white"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
