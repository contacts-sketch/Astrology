"use client";
import { useState } from "react";
import Link from "next/link";
import { astrologers } from "@/lib/data";
import { CheckCircle, Phone, Video, MessageCircle, CreditCard, Wallet, ChevronRight, Lock } from "lucide-react";

const steps = ["Choose Session", "Payment", "Confirmation"];

export default function BookingPage() {
  const [step, setStep] = useState(0);
  const [consultType, setConsultType] = useState("Chat");
  const [duration, setDuration] = useState(30);
  const [payMethod, setPayMethod] = useState("wallet");
  const astrologer = astrologers[0];

  const priceMap: Record<string, number> = { Chat: astrologer.pricePerMin, "Voice Call": astrologer.pricePerMin + 5, "Video Call": astrologer.pricePerMin + 10 };
  const totalCost = priceMap[consultType] * duration;

  return (
    <div className="min-h-screen bg-navy-900 pt-20">
      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Steps */}
        <div className="flex items-center justify-center mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-bold ${
                i < step ? "bg-green-500 text-white" : i === step ? "bg-gold-500 text-navy-900" : "bg-purple-800/50 text-cream-200/40"
              }`}>
                {i < step ? <CheckCircle className="w-5 h-5" /> : i + 1}
              </div>
              <span className={`ml-2 text-sm hidden sm:block ${i === step ? "text-gold-400 font-medium" : "text-cream-200/40"}`}>{s}</span>
              {i < steps.length - 1 && <div className={`w-8 sm:w-20 h-0.5 mx-3 ${i < step ? "bg-green-500" : "bg-purple-800/40"}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Step 0: Session details */}
            {step === 0 && (
              <div className="glass-card rounded-3xl p-6 md:p-8 space-y-6">
                <h2 className="text-cream-100 font-bold text-xl">Choose Your Session</h2>

                {/* Astrologer mini card */}
                <div className="bg-purple-900/40 rounded-2xl p-4 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 flex items-center justify-center text-white text-xl font-bold">
                    {astrologer.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="text-cream-100 font-bold">{astrologer.name}</h3>
                    <p className="text-cream-200/60 text-sm">{astrologer.specialization}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-gold-400 text-sm">⭐ {astrologer.rating}</span>
                      <span className="text-cream-200/50 text-xs">({astrologer.reviewCount.toLocaleString()})</span>
                    </div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className={`text-xs font-medium ${astrologer.isOnline ? "text-green-400" : "text-gray-500"}`}>
                      {astrologer.isOnline ? "● Online" : "○ Offline"}
                    </div>
                  </div>
                </div>

                {/* Consultation type */}
                <div>
                  <label className="text-cream-200/70 text-sm font-semibold mb-3 block">Consultation Type</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { type: "Chat", icon: MessageCircle, price: priceMap["Chat"] },
                      { type: "Voice Call", icon: Phone, price: priceMap["Voice Call"] },
                      { type: "Video Call", icon: Video, price: priceMap["Video Call"] },
                    ].map(({ type, icon: Icon, price }) => (
                      <button
                        key={type}
                        onClick={() => setConsultType(type)}
                        className={`p-4 rounded-2xl border transition-all text-center ${
                          consultType === type
                            ? "border-gold-500 bg-gold-500/10"
                            : "border-purple-700/30 hover:border-purple-500/50"
                        }`}
                      >
                        <Icon className={`w-5 h-5 mx-auto mb-2 ${consultType === type ? "text-gold-400" : "text-cream-200/50"}`} />
                        <div className={`text-xs font-semibold ${consultType === type ? "text-gold-400" : "text-cream-200/70"}`}>{type}</div>
                        <div className="text-cream-200/50 text-xs mt-1">₹{price}/min</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <label className="text-cream-200/70 text-sm font-semibold mb-3 block">Session Duration</label>
                  <div className="flex gap-3">
                    {[15, 30, 45, 60].map((d) => (
                      <button
                        key={d}
                        onClick={() => setDuration(d)}
                        className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                          duration === d
                            ? "border-gold-500 bg-gold-500/10 text-gold-400"
                            : "border-purple-700/30 text-cream-200/60 hover:border-purple-500/50"
                        }`}
                      >
                        {d} min
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date/time */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-cream-200/70 text-sm font-semibold mb-2 block">Date</label>
                    <input type="date" className="input-premium" defaultValue={new Date().toISOString().split("T")[0]} />
                  </div>
                  <div>
                    <label className="text-cream-200/70 text-sm font-semibold mb-2 block">Time</label>
                    <input type="time" className="input-premium" defaultValue="14:00" />
                  </div>
                </div>

                {/* Special note */}
                <div>
                  <label className="text-cream-200/70 text-sm font-semibold mb-2 block">Your Questions / Notes (optional)</label>
                  <textarea
                    rows={3}
                    placeholder="What would you like to discuss? Share your birth details or specific questions..."
                    className="input-premium resize-none"
                  />
                </div>

                <button onClick={() => setStep(1)} className="w-full btn-gold py-4 rounded-xl font-bold">
                  Continue to Payment →
                </button>
              </div>
            )}

            {/* Step 1: Payment */}
            {step === 1 && (
              <div className="glass-card rounded-3xl p-6 md:p-8 space-y-6">
                <h2 className="text-cream-100 font-bold text-xl">Payment Method</h2>
                <div className="space-y-3">
                  {[
                    { id: "wallet", label: "AstroVedika Wallet", desc: "Balance: ₹850 available", icon: Wallet },
                    { id: "upi", label: "UPI / PhonePe / GPay", desc: "Instant payment via UPI", icon: CreditCard },
                    { id: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard, RuPay", icon: CreditCard },
                    { id: "netbanking", label: "Net Banking", desc: "All major Indian banks", icon: CreditCard },
                  ].map(({ id, label, desc, icon: Icon }) => (
                    <label key={id} className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                      payMethod === id ? "border-gold-500 bg-gold-500/10" : "border-purple-700/30 hover:border-purple-500/50"
                    }`}>
                      <input type="radio" name="payment" value={id} checked={payMethod === id} onChange={() => setPayMethod(id)} className="accent-gold-500" />
                      <Icon className={`w-5 h-5 ${payMethod === id ? "text-gold-400" : "text-cream-200/50"}`} />
                      <div>
                        <div className={`text-sm font-semibold ${payMethod === id ? "text-gold-400" : "text-cream-200/80"}`}>{label}</div>
                        <div className="text-cream-200/50 text-xs">{desc}</div>
                      </div>
                      {id === "wallet" && totalCost <= 850 && (
                        <span className="ml-auto text-xs text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">Sufficient</span>
                      )}
                    </label>
                  ))}
                </div>

                <div className="bg-purple-900/30 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-xs text-cream-200/60 mb-2">
                    <Lock className="w-3.5 h-3.5 text-green-400" />
                    <span>Powered by Razorpay • 256-bit SSL encrypted</span>
                  </div>
                  <p className="text-cream-200/50 text-xs">Payment is held securely. Amount is only deducted per minute during the session. Any unused minutes are refunded.</p>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(0)} className="flex-1 py-3 rounded-xl border border-purple-700/30 text-cream-200/70 text-sm hover:border-purple-500/50 transition-colors">
                    Back
                  </button>
                  <button onClick={() => setStep(2)} className="flex-[2] btn-gold py-3 rounded-xl font-bold">
                    Pay ₹{totalCost} Securely →
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Confirmation */}
            {step === 2 && (
              <div className="glass-card rounded-3xl p-6 md:p-10 text-center">
                <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle className="w-10 h-10 text-green-400" />
                </div>
                <h2 className="text-cream-100 text-2xl font-bold mb-2">Booking Confirmed! 🎉</h2>
                <p className="text-cream-200/65 mb-6">Your consultation has been successfully booked. You'll receive a confirmation on WhatsApp and email.</p>

                <div className="bg-purple-900/40 rounded-2xl p-5 text-left mb-6 space-y-3">
                  {[
                    ["Astrologer", astrologer.name],
                    ["Session Type", consultType],
                    ["Duration", `${duration} minutes`],
                    ["Date & Time", "25 May 2025, 2:00 PM IST"],
                    ["Total Charged", `₹${totalCost}`],
                    ["Booking ID", `AV${Math.random().toString(36).slice(2, 10).toUpperCase()}`],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm">
                      <span className="text-cream-200/60">{k}</span>
                      <span className="text-cream-100 font-medium">{v}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/dashboard" className="flex-1 btn-gold py-3 rounded-xl text-sm text-center">
                    View in Dashboard
                  </Link>
                  <Link href="/astrologers" className="flex-1 btn-purple py-3 rounded-xl text-sm text-center">
                    Browse More Astrologers
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar: Order summary */}
          <div className="space-y-5">
            <div className="glass-card rounded-3xl p-5 sticky top-24">
              <h3 className="text-cream-100 font-bold mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {[
                  { label: "Consultation Type", value: consultType },
                  { label: "Session Duration", value: `${duration} minutes` },
                  { label: "Rate", value: `₹${priceMap[consultType]}/min` },
                  { label: "Astrologer", value: astrologer.name.split(" ")[0] },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-cream-200/55">{label}</span>
                    <span className="text-cream-100">{value}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-purple-800/30 pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="text-cream-200/70 font-semibold">Total Amount</span>
                  <span className="text-gold-400 font-bold text-xl">₹{totalCost}</span>
                </div>
                <p className="text-cream-200/40 text-xs mt-1">Charged from your wallet / payment</p>
              </div>
              <div className="mt-4 space-y-1.5">
                {["7-day satisfaction guarantee", "Free cancellation (2 hrs before)", "Session recorded for you"].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-xs text-cream-200/50">
                    <CheckCircle className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
