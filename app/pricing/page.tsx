import Link from "next/link";
import { pricingPlans, faqItems } from "@/lib/data";
import { Check, X } from "lucide-react";

const allFeatures = [
  "AI Kundli Reports",
  "Detailed Analysis Pages",
  "Marriage Compatibility",
  "Career & Finance Report",
  "Human Consultations/month",
  "Priority Support",
  "Yearly Predictions",
  "Remedies & Gemstones",
  "Dedicated Astrologer",
  "Unlimited Consultations",
  "WhatsApp Direct Access",
  "Monthly Vedic Forecast",
];

const featureMatrix: Record<string, Record<string, string | boolean>> = {
  "AI Kundli Reports": { free: "1 report", premium: "Unlimited", elite: "Unlimited" },
  "Detailed Analysis Pages": { free: "5 pages", premium: "50 pages", elite: "100+ pages" },
  "Marriage Compatibility": { free: false, premium: true, elite: true },
  "Career & Finance Report": { free: false, premium: true, elite: true },
  "Human Consultations/month": { free: "0", premium: "5 sessions", elite: "Unlimited" },
  "Priority Support": { free: false, premium: true, elite: true },
  "Yearly Predictions": { free: false, premium: true, elite: true },
  "Remedies & Gemstones": { free: false, premium: true, elite: true },
  "Dedicated Astrologer": { free: false, premium: false, elite: true },
  "Unlimited Consultations": { free: false, premium: false, elite: true },
  "WhatsApp Direct Access": { free: false, premium: false, elite: true },
  "Monthly Vedic Forecast": { free: false, premium: false, elite: true },
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-navy-900 pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-b from-purple-950 to-navy-900 py-14 px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-4">
          <span className="text-gold-400 text-sm">💎 Transparent Pricing</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-cream-100 mb-3">
          Choose Your <span className="gradient-text">Cosmic Plan</span>
        </h1>
        <p className="text-cream-200/65 max-w-xl mx-auto mb-6">
          Start free, upgrade when you're ready. All plans include our AI Kundli generator and 7-day money-back guarantee.
        </p>
        <div className="inline-flex items-center gap-3 bg-purple-800/30 border border-purple-700/30 rounded-full px-5 py-2">
          <span className="text-cream-200/70 text-sm">Monthly</span>
          <div className="w-10 h-5 rounded-full bg-gold-500 relative cursor-pointer">
            <div className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-white shadow" />
          </div>
          <span className="text-gold-400 text-sm font-medium">Annual <span className="text-green-400 text-xs">(Save 30%)</span></span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl overflow-hidden card-hover ${
                plan.popular ? "ring-2 ring-gold-500 shadow-2xl shadow-gold-500/20" : "glass-card"
              }`}
            >
              {plan.popular && (
                <div className="bg-gold-500 text-navy-900 text-center py-2.5 text-xs font-bold tracking-wider">
                  ⭐ MOST POPULAR CHOICE
                </div>
              )}
              <div className={`p-7 ${plan.popular ? "bg-gradient-to-b from-purple-900 to-navy-900" : ""}`}>
                <div className={`inline-flex items-center gap-2 bg-gradient-to-br ${plan.color} w-12 h-12 rounded-2xl mb-4 justify-center text-xl`}>
                  {plan.id === "free" ? "🌙" : plan.id === "premium" ? "⭐" : "👑"}
                </div>
                <h3 className="text-cream-100 font-bold text-2xl">{plan.name}</h3>
                <p className="text-cream-200/60 text-sm mt-1 mb-5">{plan.description}</p>

                <div className="mb-6">
                  {plan.price === 0 ? (
                    <div>
                      <span className="text-cream-100 text-5xl font-bold">Free</span>
                      <div className="text-cream-200/50 text-sm mt-1">Forever, no card needed</div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-end gap-1">
                        <span className="text-cream-200/60 text-lg self-start mt-2">₹</span>
                        <span className="text-cream-100 text-5xl font-bold">{plan.price}</span>
                        <span className="text-cream-200/60 pb-1">/{plan.period}</span>
                      </div>
                      {plan.id === "premium" && <div className="text-green-400 text-xs mt-1">Save ₹1,990/year with annual plan</div>}
                      {plan.id === "elite" && <div className="text-green-400 text-xs mt-1">Save ₹5,990/year with annual plan</div>}
                    </div>
                  )}
                </div>

                <Link
                  href={plan.id === "free" ? "/kundli" : "/auth"}
                  className={`block w-full text-center py-3.5 rounded-xl font-bold text-sm transition-all mb-6 ${
                    plan.popular
                      ? "btn-gold"
                      : plan.id === "elite"
                      ? "bg-gradient-to-r from-yellow-600 to-amber-500 text-white"
                      : "border border-purple-600/50 text-cream-200 hover:border-gold-500/50 hover:text-gold-400"
                  }`}
                >
                  {plan.cta}
                </Link>

                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-cream-200/80">{f}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <X className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
                      <span className="text-cream-200/30 line-through">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Feature comparison */}
        <div className="glass-card rounded-3xl p-6 md:p-8 mb-12">
          <h2 className="text-cream-100 font-bold text-2xl mb-6 text-center">Full Feature Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left text-cream-200/60 text-sm pb-4 w-1/2">Feature</th>
                  {["Free", "Premium", "Elite"].map((plan) => (
                    <th key={plan} className="text-center text-cream-100 text-sm pb-4 font-bold">{plan}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allFeatures.map((feature, i) => (
                  <tr key={feature} className={i % 2 === 0 ? "bg-purple-900/20" : ""}>
                    <td className="py-3 pl-3 text-sm text-cream-200/75">{feature}</td>
                    {["free", "premium", "elite"].map((plan) => {
                      const value = featureMatrix[feature]?.[plan];
                      return (
                        <td key={plan} className="py-3 text-center text-sm">
                          {typeof value === "boolean" ? (
                            value ? (
                              <Check className="w-4 h-4 text-green-400 mx-auto" />
                            ) : (
                              <X className="w-4 h-4 text-gray-600 mx-auto" />
                            )
                          ) : (
                            <span className="text-cream-200/70">{value as string}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Wallet plans */}
        <div className="mb-12">
          <h2 className="text-cream-100 font-bold text-2xl text-center mb-6">
            Or Recharge Your <span className="gradient-text">Wallet</span>
          </h2>
          <p className="text-cream-200/60 text-center text-sm mb-8">Pay-per-minute for human astrologer consultations. No subscription needed.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { amount: 200, bonus: 0, label: "Starter" },
              { amount: 500, bonus: 50, label: "Popular" },
              { amount: 1000, bonus: 150, label: "Best Value" },
              { amount: 2000, bonus: 400, label: "Premium" },
            ].map((pack) => (
              <div key={pack.amount} className={`glass-card rounded-2xl p-5 text-center card-hover cursor-pointer ${pack.label === "Best Value" ? "ring-1 ring-gold-500" : ""}`}>
                {pack.label === "Best Value" && (
                  <div className="text-xs text-gold-400 font-bold mb-2">🏆 BEST VALUE</div>
                )}
                <div className="text-cream-100 text-2xl font-bold">₹{pack.amount}</div>
                {pack.bonus > 0 && (
                  <div className="text-green-400 text-xs mt-1">+ ₹{pack.bonus} bonus</div>
                )}
                <div className="text-cream-200/50 text-xs mt-1">{pack.label}</div>
                <Link href="/auth" className={`block mt-4 py-2 rounded-xl text-sm font-medium transition-all ${pack.label === "Best Value" ? "btn-gold" : "border border-purple-600/50 text-cream-200/70 hover:border-gold-500/40"}`}>
                  Recharge
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantees */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {[
            { icon: "🔒", title: "Money-Back Guarantee", desc: "Not satisfied? Full refund within 7 days, no questions asked." },
            { icon: "⚡", title: "Instant Activation", desc: "Your plan activates immediately after payment. No waiting." },
            { icon: "🔄", title: "Cancel Anytime", desc: "No long-term contracts. Cancel your subscription anytime." },
          ].map((item) => (
            <div key={item.title} className="glass-card rounded-2xl p-5 text-center">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="text-cream-100 font-bold text-sm mb-2">{item.title}</h3>
              <p className="text-cream-200/60 text-xs">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
