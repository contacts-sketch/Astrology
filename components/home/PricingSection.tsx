import Link from "next/link";
import { pricingPlans } from "@/lib/data";
import { Check, X } from "lucide-react";

export default function PricingSection() {
  return (
    <section className="py-16 md:py-24 section-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-gold-400 text-sm">💎 Pricing</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-cream-100 mb-3">
            Choose Your <span className="gradient-text">Cosmic Journey</span>
          </h2>
          <p className="text-cream-200/65">Start free, upgrade when you need more guidance</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl overflow-hidden card-hover ${
                plan.popular
                  ? "ring-2 ring-gold-500 shadow-2xl shadow-gold-500/20"
                  : "glass-card"
              }`}
            >
              {plan.popular && (
                <div className="bg-gold-500 text-navy-900 text-center py-2 text-xs font-bold tracking-wider">
                  ⭐ MOST POPULAR
                </div>
              )}
              <div className={`p-7 ${plan.popular ? "bg-gradient-to-b from-purple-900 to-navy-900" : ""}`}>
                <div className="mb-5">
                  <h3 className="text-cream-100 font-bold text-xl">{plan.name}</h3>
                  <p className="text-cream-200/60 text-sm mt-1">{plan.description}</p>
                </div>
                <div className="mb-6">
                  {plan.price === 0 ? (
                    <div className="text-cream-100 text-4xl font-bold">Free</div>
                  ) : (
                    <div>
                      <span className="text-cream-200/60 text-lg">₹</span>
                      <span className="text-cream-100 text-4xl font-bold">{plan.price}</span>
                      <span className="text-cream-200/60">/{plan.period}</span>
                    </div>
                  )}
                </div>

                <Link
                  href={plan.id === "free" ? "/kundli" : "/pricing"}
                  className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all mb-6 ${
                    plan.popular
                      ? "btn-gold"
                      : plan.id === "elite"
                      ? "bg-gradient-to-r from-yellow-600 to-amber-500 text-white hover:opacity-90"
                      : "border border-purple-600/50 text-cream-200 hover:border-gold-500/50 hover:text-gold-400"
                  }`}
                >
                  {plan.cta}
                </Link>

                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-cream-200/80">{f}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <X className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
                      <span className="text-cream-200/35 line-through">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-cream-200/50 text-sm mt-6">
          All plans include 7-day money-back guarantee • No hidden charges • Powered by Razorpay
        </p>
      </div>
    </section>
  );
}
