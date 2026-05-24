import Link from "next/link";
import { astrologers, testimonials } from "@/lib/data";
import StarRating from "@/components/ui/StarRating";
import { Phone, Video, MessageCircle, Clock, Globe, Star, Award, CheckCircle } from "lucide-react";

export default function AstrologerProfilePage({ params }: { params: { id: string } }) {
  const astrologer = astrologers.find((a) => a.id === params.id) || astrologers[0];
  const initials = astrologer.name.split(" ").map((n) => n[0]).join("").slice(0, 2);

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
  ];

  return (
    <div className="min-h-screen bg-navy-900 pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Profile */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile card */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-purple-700 to-purple-900 flex items-center justify-center text-white text-4xl font-bold shadow-xl">
                    {initials}
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-navy-900 ${astrologer.isOnline ? "badge-online" : "badge-offline"}`} />
                </div>
                {/* Info */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h1 className="text-cream-100 text-2xl font-bold">{astrologer.name}</h1>
                      <p className="text-gold-400 font-medium mt-0.5">{astrologer.specialization}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className={`w-2.5 h-2.5 rounded-full ${astrologer.isOnline ? "badge-online" : "badge-offline"}`} />
                        <span className={`text-sm font-medium ${astrologer.isOnline ? "text-green-400" : "text-gray-400"}`}>
                          {astrologer.isOnline ? "Available Now" : "Currently Offline"}
                        </span>
                      </div>
                    </div>
                    {astrologer.badge && (
                      <span className="bg-gold-500/15 border border-gold-500/30 text-gold-400 px-3 py-1 rounded-full text-sm font-medium">
                        ⭐ {astrologer.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 mt-4">
                    <div className="flex items-center gap-1.5">
                      <StarRating rating={astrologer.rating} size="md" />
                      <span className="text-gold-400 font-bold">{astrologer.rating}</span>
                      <span className="text-cream-200/50 text-sm">({astrologer.reviewCount.toLocaleString()} reviews)</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-5">
                    {[
                      { label: "Experience", value: `${astrologer.experience} yrs`, icon: Clock },
                      { label: "Consultations", value: `${(astrologer.consultations / 1000).toFixed(1)}K`, icon: Award },
                      { label: "Languages", value: astrologer.languages.length.toString(), icon: Globe },
                    ].map(({ label, value, icon: Icon }) => (
                      <div key={label} className="bg-purple-900/40 rounded-xl p-3 text-center">
                        <Icon className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                        <div className="text-cream-100 font-bold text-base">{value}</div>
                        <div className="text-cream-200/55 text-xs">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <h2 className="text-cream-100 font-bold text-lg mb-4">About {astrologer.name}</h2>
              <p className="text-cream-200/75 leading-relaxed mb-5">{astrologer.bio}</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3">Expertise</h3>
                  <div className="flex flex-wrap gap-2">
                    {astrologer.expertise.map((e) => (
                      <span key={e} className="text-xs bg-purple-800/50 text-purple-300 px-3 py-1 rounded-full border border-purple-700/30">{e}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3">Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    {astrologer.languages.map((l) => (
                      <span key={l} className="text-xs bg-gold-500/10 text-gold-400 px-3 py-1 rounded-full border border-gold-500/20">{l}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3 pt-4 border-t border-purple-800/30">
                {["📜 Government Certified", "✅ ID Verified", "🎓 Jyotish Acharya", "🔒 Background Checked"].map((badge) => (
                  <div key={badge} className="flex items-center gap-1.5 text-cream-200/60 text-xs">
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <h2 className="text-cream-100 font-bold text-lg mb-5">
                Client Reviews
                <span className="ml-2 text-sm text-cream-200/50 font-normal">({astrologer.reviewCount.toLocaleString()})</span>
              </h2>
              <div className="space-y-5">
                {testimonials.slice(0, 3).map((t) => (
                  <div key={t.id} className="border-b border-purple-800/30 pb-5 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center text-cream-100 text-xs font-bold">
                          {t.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="text-cream-100 font-semibold text-sm">{t.name}</div>
                          <div className="text-cream-200/50 text-xs">{t.location} · {t.date}</div>
                        </div>
                      </div>
                      <StarRating rating={t.rating} />
                    </div>
                    <p className="text-cream-200/70 text-sm mt-3 leading-relaxed">{t.text}</p>
                    <span className="text-xs text-gold-400/70 mt-1 block">{t.service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking */}
          <div className="space-y-5">
            {/* Consultation types */}
            <div className="glass-card rounded-3xl p-6 sticky top-24">
              <h3 className="text-cream-100 font-bold text-base mb-4">Book a Consultation</h3>
              <div className="space-y-3 mb-5">
                {[
                  { type: "Chat", icon: MessageCircle, price: astrologer.pricePerMin, desc: "Text chat with the astrologer" },
                  { type: "Voice Call", icon: Phone, price: astrologer.pricePerMin + 5, desc: "Live phone consultation" },
                  { type: "Video Call", icon: Video, price: astrologer.pricePerMin + 10, desc: "Face-to-face video session" },
                ].map(({ type, icon: Icon, price, desc }) => (
                  <label key={type} className="flex items-center gap-3 p-3 rounded-xl border border-purple-700/30 cursor-pointer hover:border-gold-500/40 transition-colors">
                    <input type="radio" name="consultation" defaultChecked={type === "Chat"} className="accent-gold-500" />
                    <Icon className="w-4 h-4 text-gold-400 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-cream-100 text-sm font-semibold">{type}</div>
                      <div className="text-cream-200/55 text-xs">{desc}</div>
                    </div>
                    <span className="text-gold-400 font-bold text-sm">₹{price}/min</span>
                  </label>
                ))}
              </div>

              {/* Date */}
              <div className="mb-4">
                <label className="text-cream-200/70 text-xs font-semibold mb-2 block">Select Date</label>
                <input type="date" className="input-premium text-sm" defaultValue={new Date().toISOString().split("T")[0]} />
              </div>

              {/* Time slots */}
              <div className="mb-5">
                <label className="text-cream-200/70 text-xs font-semibold mb-2 block">Available Slots</label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((slot, i) => (
                    <button
                      key={slot}
                      className={`text-xs py-2 rounded-lg border transition-all ${
                        i === 2
                          ? "bg-gold-500 border-gold-500 text-navy-900 font-bold"
                          : "border-purple-700/30 text-cream-200/60 hover:border-gold-500/40 hover:text-gold-400"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <Link
                href="/booking"
                className={`block w-full text-center py-3.5 rounded-xl font-bold transition-all ${
                  astrologer.isOnline ? "btn-gold" : "bg-gray-700 text-gray-400 cursor-not-allowed"
                }`}
              >
                {astrologer.isOnline ? "Book Consultation →" : "Schedule for Later"}
              </Link>

              <div className="mt-4 space-y-1.5">
                {[
                  "₹200 in your wallet – Start chatting now!",
                  "Money deducted per minute during session",
                  "Free to end anytime",
                ].map((note) => (
                  <div key={note} className="flex items-start gap-2 text-xs text-cream-200/50">
                    <CheckCircle className="w-3.5 h-3.5 text-green-400 flex-shrink-0 mt-0.5" />
                    {note}
                  </div>
                ))}
              </div>
            </div>

            {/* Wallet add */}
            <div className="glass-card rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-cream-200/70 text-sm">Wallet Balance</span>
                <span className="text-gold-400 font-bold">₹850</span>
              </div>
              <Link href="/dashboard" className="block text-center text-xs text-gold-400 hover:text-gold-300 border border-gold-500/30 rounded-lg py-2 transition-colors">
                + Add Money to Wallet
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
