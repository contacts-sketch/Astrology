"use client";
import { useState } from "react";
import Link from "next/link";
import { Sparkles, Users, Shield } from "lucide-react";

const stars = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 3,
}));

export default function Hero() {
  const [form, setForm] = useState({ name: "", dob: "", time: "", place: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy-900">
      {/* Starfield */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDelay: `${star.delay}s`,
              opacity: 0.4,
            }}
          />
        ))}
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #6B21A8 0%, transparent 70%)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, #D4AF37 0%, transparent 70%)" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/30 rounded-full px-4 py-1.5 mb-6">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span className="text-gold-400 text-sm font-medium">India's #1 AI Astrology Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-cream-100 leading-tight mb-4">
              Get Your{" "}
              <span className="gradient-text">AI Kundli</span>{" "}
              in{" "}
              <span className="text-gold-400">30 Seconds</span>
            </h1>
            <p className="text-cream-200/70 text-lg mb-4 leading-relaxed max-w-xl">
              100% AI-generated Vedic Kundli — no human needed. Enter your birth details, pay ₹99, and receive a complete 50-page personalised report instantly.
            </p>
            {/* Price pill */}
            <div className="inline-flex items-center gap-3 mb-6 bg-gold-500/10 border border-gold-500/30 rounded-full px-5 py-2">
              <span className="text-cream-200/50 text-sm line-through">₹499</span>
              <span className="text-gold-400 font-bold text-xl">₹99</span>
              <span className="text-green-400 text-xs font-semibold bg-green-500/10 px-2 py-0.5 rounded-full">80% OFF · Limited Time</span>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mb-8">
              {[
                { icon: "⭐", value: "2M+", label: "Happy Users" },
                { icon: "🔮", value: "2000+", label: "Verified Astrologers" },
                { icon: "📊", value: "10M+", label: "Reports Generated" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <span className="text-2xl">{stat.icon}</span>
                  <div>
                    <div className="text-gold-400 font-bold text-lg leading-none">{stat.value}</div>
                    <div className="text-cream-200/60 text-xs">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4">
              <Link href="/kundli" className="btn-gold px-7 py-3.5 rounded-xl text-base inline-flex items-center gap-2">
                <span>🔯</span> Get AI Kundli — ₹99
              </Link>
              <Link href="/astrologers" className="btn-purple px-7 py-3.5 rounded-xl text-base inline-flex items-center gap-2">
                <Users className="w-5 h-5" /> Talk to Astrologer
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mt-6">
              {[
                { icon: Sparkles, label: "100% AI Generated" },
                { icon: Shield, label: "Razorpay Secured" },
                { icon: Shield, label: "Instant Delivery" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5 text-cream-200/60 text-xs">
                  <Icon className="w-3.5 h-3.5 text-gold-500" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Birth form card */}
          <div className="relative">
            {/* Decorative ring */}
            <div className="absolute -inset-4 rounded-3xl opacity-20 blur-2xl"
              style={{ background: "linear-gradient(135deg, #6B21A8, #D4AF37)" }} />
            <div className="relative glass-card rounded-3xl p-6 md:p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-400 flex items-center justify-center text-navy-900 text-lg font-bold">
                  ✦
                </div>
                <div>
                  <h2 className="text-cream-100 font-bold text-lg">AI Kundli — ₹99</h2>
                  <p className="text-cream-200/60 text-xs">Enter birth details · Pay ₹99 · Get full report</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Full Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Arjun Kumar"
                    className="input-premium"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Date of Birth *</label>
                    <input type="date" name="dob" value={form.dob} onChange={handleChange} className="input-premium" />
                  </div>
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Birth Time *</label>
                    <input type="time" name="time" value={form.time} onChange={handleChange} className="input-premium" />
                  </div>
                </div>
                <div>
                  <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Birth Place *</label>
                  <input
                    name="place"
                    value={form.place}
                    onChange={handleChange}
                    placeholder="e.g. Mumbai, Maharashtra"
                    className="input-premium"
                  />
                </div>

                <Link href="/kundli" className="block w-full text-center btn-gold py-3.5 rounded-xl text-base font-bold mt-2">
                  🔯 Get My AI Kundli — ₹99
                </Link>
                <p className="text-center text-cream-200/40 text-xs">
                  AI-generated • 50-page report • Instant delivery • 100% private
                </p>
              </div>
            </div>

            {/* Floating notification */}
            <div className="absolute -bottom-4 -left-4 glass-card rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
              </div>
              <div>
                <p className="text-cream-200 text-xs font-semibold">Priya just got her Kundli ✨</p>
                <p className="text-cream-200/50 text-xs">2 minutes ago · Mumbai</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
