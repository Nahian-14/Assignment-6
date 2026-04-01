import React from "react";

const plans = [
  {
    name: "Starter",
    tagline: "Perfect for getting started",
    price: 0,
    period: "Month",
    features: [
      "Access to 10 free tools",
      "Basic templates",
      "Community support",
      "1 project per month",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Pro",
    tagline: "Best for professionals",
    price: 29,
    period: "Month",
    features: [
      "Access to all premium tools",
      "Unlimited templates",
      "Priority support",
      "Unlimited projects",
      "Cloud sync",
      "Advanced analytics",
    ],
    cta: "Start Pro Trial",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    tagline: "For teams and businesses",
    price: 99,
    period: "Month",
    features: [
      "Everything in Pro",
      "Team collaboration",
      "Custom integrations",
      "Dedicated support",
      "SLA guarantee",
      "Custom branding",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="brand text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-500 text-sm">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 flex flex-col gap-5 ${
                plan.highlighted
                  ? "bg-purple-600 text-white shadow-2xl shadow-purple-300 scale-105"
                  : "bg-white border border-gray-200"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap">
                  {plan.badge}
                </div>
              )}

              {/* Plan Name */}
              <div>
                <h3 className={`brand text-xl font-bold ${plan.highlighted ? "text-white" : "text-gray-900"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mt-1 ${plan.highlighted ? "text-purple-200" : "text-gray-500"}`}>
                  {plan.tagline}
                </p>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1">
                <span className={`brand text-4xl font-bold ${plan.highlighted ? "text-white" : "text-gray-900"}`}>
                  ${plan.price}
                </span>
                <span className={`text-sm ${plan.highlighted ? "text-purple-200" : "text-gray-400"}`}>
                  /{plan.period}
                </span>
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-3">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <svg
                      className={`w-4 h-4 flex-shrink-0 ${plan.highlighted ? "text-teal-300" : "text-teal-500"}`}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={plan.highlighted ? "text-purple-100" : "text-gray-600"}>{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className={`mt-auto w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  plan.highlighted
                    ? "bg-white text-purple-600 hover:bg-purple-50"
                    : "bg-purple-600 text-white hover:bg-purple-700"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="mt-20 bg-gradient-to-r from-purple-600 to-purple-800 py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="brand text-3xl md:text-4xl font-bold text-white mb-4">
            Ready To Transform Your Workflow?
          </h2>
          <p className="text-purple-200 text-sm mb-8 leading-relaxed">
            Join thousands of professionals who are already using Digitools to work smarter.<br />
            Start your free trial today.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button className="bg-white text-purple-600 hover:bg-purple-50 font-semibold px-7 py-3 rounded-full transition-all">
              Explore Products
            </button>
            <button className="border border-white text-white hover:bg-white/10 font-semibold px-7 py-3 rounded-full transition-all">
              View Pricing
            </button>
          </div>
          <p className="text-purple-300 text-xs mt-6">
            14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
