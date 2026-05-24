"use client";
import { useState } from "react";
import Link from "next/link";
import { planets } from "@/lib/data";
import { Download, Share2, Lock, CheckCircle, Loader2 } from "lucide-react";

const steps = ["Birth Details", "Generating", "Your Report"];

const dashas = [
  { planet: "Sun", start: "1990", end: "1996", years: 6, active: false },
  { planet: "Moon", start: "1996", end: "2006", years: 10, active: false },
  { planet: "Mars", start: "2006", end: "2013", years: 7, active: false },
  { planet: "Rahu", start: "2013", end: "2031", years: 18, active: true },
  { planet: "Jupiter", start: "2031", end: "2047", years: 16, active: false },
  { planet: "Saturn", start: "2047", end: "2066", years: 19, active: false },
];

export default function KundliPage() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", dob: "", time: "", place: "", gender: "male" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleGenerate = () => {
    setLoading(true);
    setStep(1);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-navy-900 pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-b from-purple-950 to-navy-900 py-12 px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-4">
          <span className="text-gold-400 text-sm">🔯 Free AI Kundli Generator</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-cream-100 mb-3">
          Your Complete <span className="gradient-text">Vedic Birth Chart</span>
        </h1>
        <p className="text-cream-200/65 max-w-xl mx-auto">
          Get your AI-generated Kundli with planetary positions, dasha predictions, and detailed life analysis in under 30 seconds.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Step indicator */}
        <div className="flex items-center justify-center mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-bold transition-all ${
                i < step ? "bg-green-500 text-white" : i === step ? "bg-gold-500 text-navy-900" : "bg-purple-800/50 text-cream-200/40"
              }`}>
                {i < step ? <CheckCircle className="w-5 h-5" /> : i + 1}
              </div>
              <span className={`ml-2 text-sm font-medium ${i === step ? "text-gold-400" : "text-cream-200/40"}`}>{s}</span>
              {i < steps.length - 1 && (
                <div className={`w-12 sm:w-24 h-0.5 mx-3 ${i < step ? "bg-green-500" : "bg-purple-800/40"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 0: Form */}
        {step === 0 && (
          <div className="glass-card rounded-3xl p-6 md:p-10 max-w-2xl mx-auto">
            <h2 className="text-cream-100 font-bold text-xl mb-6">Enter Your Birth Details</h2>
            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Full Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Arjun Kumar" className="input-premium" />
                </div>
                <div>
                  <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Gender *</label>
                  <select name="gender" value={form.gender} onChange={handleChange} className="input-premium">
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Date of Birth *</label>
                  <input type="date" name="dob" value={form.dob} onChange={handleChange} className="input-premium" />
                </div>
                <div>
                  <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Time of Birth *</label>
                  <input type="time" name="time" value={form.time} onChange={handleChange} className="input-premium" />
                </div>
              </div>
              <div>
                <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Birth Place *</label>
                <input name="place" value={form.place} onChange={handleChange} placeholder="e.g. Mumbai, Maharashtra, India" className="input-premium" />
                <p className="text-cream-200/40 text-xs mt-1">For accurate results, enter the exact city and state</p>
              </div>
              <button
                onClick={handleGenerate}
                disabled={!form.name || !form.dob || !form.time || !form.place}
                className="w-full btn-gold py-4 rounded-xl text-base font-bold disabled:opacity-40 disabled:cursor-not-allowed"
              >
                🔯 Generate My Free Kundli
              </button>
              <p className="text-center text-cream-200/40 text-xs">
                Your data is private and never shared • 100% secure • Free forever
              </p>
            </div>
          </div>
        )}

        {/* Step 1: Loading */}
        {step === 1 && (
          <div className="text-center py-20">
            <div className="relative w-32 h-32 mx-auto mb-8">
              <div className="absolute inset-0 rounded-full border-4 border-purple-800/30" />
              <div className="absolute inset-0 rounded-full border-4 border-gold-500 border-t-transparent animate-spin" />
              <div className="absolute inset-4 rounded-full border-2 border-purple-600/40" />
              <div className="absolute inset-0 flex items-center justify-center text-3xl">🔯</div>
            </div>
            <h2 className="text-cream-100 text-2xl font-bold mb-2">Calculating Your Kundli...</h2>
            <p className="text-cream-200/60 mb-6">Our AI is analyzing planetary positions for your birth details</p>
            <div className="max-w-sm mx-auto space-y-2">
              {["Calculating planetary positions", "Analyzing house lords", "Computing Vimshottari Dasha", "Generating predictions"].map((task, i) => (
                <div key={task} className="flex items-center gap-3 text-sm glass-card rounded-lg px-4 py-2">
                  <Loader2 className="w-4 h-4 text-gold-400 animate-spin" />
                  <span className="text-cream-200/70">{task}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Report */}
        {step === 2 && (
          <div className="space-y-6">
            {/* Report header */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-green-400 text-sm font-medium">Report Generated Successfully</span>
                  </div>
                  <h2 className="text-cream-100 text-2xl font-bold">{form.name || "Arjun Kumar"}'s Kundli</h2>
                  <p className="text-cream-200/60 text-sm mt-1">
                    {form.dob || "15 Mar 1992"} • {form.time || "10:30 AM"} • {form.place || "Mumbai, India"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-4 py-2 glass-card rounded-xl text-cream-200/70 hover:text-gold-400 text-sm transition-colors">
                    <Share2 className="w-4 h-4" /> Share
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 btn-purple rounded-xl text-sm">
                    <Download className="w-4 h-4" /> Download
                  </button>
                </div>
              </div>

              {/* Score cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Life Score", value: "85/100", icon: "⭐" },
                  { label: "Rashi", value: "Karka (Cancer)", icon: "🌙" },
                  { label: "Lagna", value: "Mesha (Aries)", icon: "♈" },
                  { label: "Nakshatra", value: "Punarvasu", icon: "✨" },
                ].map((s) => (
                  <div key={s.label} className="bg-purple-900/40 rounded-2xl p-4 text-center">
                    <div className="text-2xl mb-1">{s.icon}</div>
                    <div className="text-cream-100 font-bold text-sm">{s.value}</div>
                    <div className="text-cream-200/55 text-xs mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Kundli chart */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3">Lagna Chart (D-1)</h3>
                  <div className="kundli-grid">
                    {["12", "Sa Ra", "Ke", "3", "11", "1st", "4th", "4", "10th", "2nd", "Ju", "5", "9th", "8th", "Ma", "Su Mo Me Ve"].map((cell, i) => (
                      <div key={i} className={`border border-gold-500/25 p-2 text-center text-xs flex items-center justify-center min-h-[3.5rem] ${[0, 3, 12, 15].includes(i) ? "bg-purple-900/60" : "bg-navy-800/40"} text-cream-200/70`}>
                        {cell}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3">Planet Positions</h3>
                  <div className="space-y-2">
                    {planets.slice(0, 7).map((p) => (
                      <div key={p.name} className="flex items-center justify-between py-1.5 border-b border-purple-800/30 text-xs">
                        <div className="flex items-center gap-2 w-1/3">
                          <span className="text-gold-400 text-base">{p.symbol}</span>
                          <span className="text-cream-200/80 font-medium">{p.name}</span>
                        </div>
                        <span className="text-cream-200/60">{p.position}</span>
                        <span className="text-purple-400">{p.house} House</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Dasha */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <h3 className="text-cream-100 font-bold text-lg mb-4">Vimshottari Dasha (Planetary Periods)</h3>
              <div className="space-y-3">
                {dashas.map((d) => (
                  <div key={d.planet} className={`flex items-center gap-4 p-3 rounded-xl ${d.active ? "bg-gold-500/10 border border-gold-500/30" : "bg-purple-900/20"}`}>
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${d.active ? "bg-gold-400 animate-pulse" : "bg-purple-600"}`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold text-sm ${d.active ? "text-gold-400" : "text-cream-200/75"}`}>{d.planet} Dasha</span>
                        {d.active && <span className="text-xs bg-gold-500/20 text-gold-400 px-2 py-0.5 rounded-full border border-gold-500/30">Current</span>}
                      </div>
                      <div className="text-cream-200/50 text-xs">{d.start} – {d.end} • {d.years} years</div>
                    </div>
                    <div className="text-xs text-cream-200/50">{d.years}y</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Free summary */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <h3 className="text-cream-100 font-bold text-lg mb-4">AI Analysis Summary</h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {[
                  { label: "Personality", text: "Natural leader with strong intuition. Highly creative and emotionally sensitive with great determination.", icon: "🧠" },
                  { label: "Career", text: "Best suited for management, creative arts, healthcare, or government roles. Jupiter in 9th house favors travel.", icon: "💼" },
                  { label: "Relationships", text: "Deeply loyal and caring partner. 2026-2028 is an excellent period for marriage and long-term relationships.", icon: "❤️" },
                  { label: "Finance", text: "Saturn in 10th house indicates hard work leading to financial stability after age 32. Invest wisely post-2026.", icon: "💰" },
                ].map((item) => (
                  <div key={item.label} className="bg-purple-900/30 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-gold-400 text-sm font-semibold">{item.label}</span>
                    </div>
                    <p className="text-cream-200/70 text-sm leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>

              {/* Upgrade CTA */}
              <div className="relative rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-900 to-navy-800 opacity-95" />
                <div className="relative p-6 text-center">
                  <Lock className="w-8 h-8 text-gold-400 mx-auto mb-3" />
                  <h4 className="text-cream-100 font-bold text-lg mb-2">Unlock Your Complete 50-Page Report</h4>
                  <p className="text-cream-200/65 text-sm mb-4 max-w-md mx-auto">
                    Get detailed analysis of all 12 houses, navamsha chart, yearly predictions, personalized remedies, and more.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Link href="/pricing" className="btn-gold px-6 py-2.5 rounded-xl">
                      Unlock Full Report — ₹499
                    </Link>
                    <Link href="/astrologers" className="btn-purple px-6 py-2.5 rounded-xl text-sm">
                      Talk to Astrologer
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
