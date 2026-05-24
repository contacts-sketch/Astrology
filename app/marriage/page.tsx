"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle, Loader2, Shield, CreditCard, Smartphone, Wallet, Download, Share2, Heart } from "lucide-react";

const STEPS = ["Partner Details", "Pay ₹99", "AI Analysing", "Compatibility Report"];

const generatingSteps = [
  { label: "Reading both birth charts (D-1 & D-9)" },
  { label: "Computing Ashtakoot Guna Milan (36 points)" },
  { label: "Checking Mangal Dosha for both partners" },
  { label: "Analysing planetary compatibility & aspects" },
  { label: "Generating detailed compatibility report" },
];

const gunas = [
  { name: "Varna", max: 1, score: 1, description: "Spiritual compatibility & mental outlook", detail: "Both charts show similar spiritual temperament. Excellent alignment in values and life philosophy." },
  { name: "Vashya", max: 2, score: 2, description: "Mutual attraction & dominance", detail: "Strong magnetic attraction indicated. The couple will naturally complement each other's energy." },
  { name: "Tara", max: 3, score: 3, description: "Birth star compatibility & health", detail: "Nakshatra match is highly favourable. Both partners will enjoy good health and longevity together." },
  { name: "Yoni", max: 4, score: 3, description: "Physical & sexual compatibility", detail: "Good physical compatibility. Minor adjustments needed but overall harmony is strong." },
  { name: "Graha Maitri", max: 5, score: 4, description: "Planetary friendship & mental bond", detail: "Moon sign lords are friendly — strong emotional and intellectual connection between the couple." },
  { name: "Gana", max: 6, score: 6, description: "Nature & temperament match", detail: "Both belong to compatible Gana (Dev-Dev). Excellent temperament alignment — conflicts will be rare." },
  { name: "Bhakoot", max: 7, score: 7, description: "Love, health & financial prosperity", detail: "Bhakoot is highly favourable. The marriage will bring prosperity, good health, and emotional stability." },
  { name: "Nadi", max: 8, score: 8, description: "Health of progeny & constitution", detail: "Nadi dosha is absent. Healthy progeny and excellent physical compatibility confirmed." },
];

const totalScore = gunas.reduce((s, g) => s + g.score, 0);
const maxScore = 36;

const compatibilityAreas = [
  { icon: "💞", title: "Emotional Compatibility", score: 92, verdict: "Excellent", color: "text-green-400", description: "Your Moon signs create deep emotional resonance. Both partners are nurturing and empathetic, creating a safe, secure home environment. Emotional communication flows naturally." },
  { icon: "🧠", title: "Mental Compatibility", score: 85, verdict: "Very Good", color: "text-green-400", description: "Mercury alignment suggests excellent intellectual synergy. Conversations will be stimulating and growth-oriented. Both partners enjoy learning and sharing ideas." },
  { icon: "💑", title: "Physical Compatibility", score: 78, verdict: "Good", color: "text-blue-400", description: "Venus placement ensures physical attraction and sensual harmony. The couple will maintain mutual admiration and physical closeness throughout the relationship." },
  { icon: "💰", title: "Financial Compatibility", score: 88, verdict: "Very Good", color: "text-green-400", description: "Jupiter's influence on both charts indicates shared financial values. The couple will build wealth systematically. Avoid impulsive investments in 2025–2026." },
  { icon: "🌱", title: "Growth & Goals", score: 90, verdict: "Excellent", color: "text-green-400", description: "Both partners have aligned life goals and ambitions. Saturn's mutual support creates a power couple dynamic — each person's success amplifies the other's." },
  { icon: "🙏", title: "Spiritual Compatibility", score: 95, verdict: "Exceptional", color: "text-gold-400", description: "Strong Jupiter influence in both charts. The couple shares spiritual values and will support each other's inner growth. Pilgrimage and religious practices will strengthen the bond." },
];

const remedies = [
  { icon: "🙏", title: "Navgraha Pooja", desc: "Perform a joint Navgraha Pooja before the wedding on an auspicious Thursday. This neutralises minor planetary doshas." },
  { icon: "💍", title: "Gemstone Recommendation", desc: "Bride: Wear Yellow Sapphire in gold on right index finger. Groom: Wear Hessonite Garnet in silver on middle finger." },
  { icon: "🪔", title: "Mangal Dosha Remedy", desc: "Groom should perform Kumbh Vivah or Ashwatha Vivah before marriage. Visit a Mangal temple on 4 consecutive Tuesdays." },
  { icon: "📿", title: "Daily Mantra", desc: "Both partners chant 'Om Namah Shivaya' 108 times together every morning for 40 days before the wedding." },
];

const auspiciousDates = [
  { date: "15 June 2025", day: "Sunday", tithi: "Shashti", nakshatra: "Rohini", quality: "Excellent" },
  { date: "22 June 2025", day: "Sunday", tithi: "Trayodashi", nakshatra: "Uttara Phalguni", quality: "Very Good" },
  { date: "8 July 2025", day: "Tuesday", tithi: "Dwadashi", nakshatra: "Hasta", quality: "Good" },
  { date: "20 November 2025", day: "Thursday", tithi: "Panchami", nakshatra: "Anuradha", quality: "Excellent" },
];

type PersonForm = { name: string; dob: string; time: string; place: string; gender: string };
const emptyForm = (): PersonForm => ({ name: "", dob: "", time: "", place: "", gender: "male" });

export default function MarriagePage() {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [payMethod, setPayMethod] = useState<"upi" | "card" | "wallet">("upi");
  const [upiId, setUpiId] = useState("");
  const [person1, setPerson1] = useState<PersonForm>(emptyForm());
  const [person2, setPerson2] = useState<PersonForm>(emptyForm());

  const update1 = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setPerson1((p) => ({ ...p, [e.target.name]: e.target.value }));
  const update2 = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setPerson2((p) => ({ ...p, [e.target.name]: e.target.value }));

  const isValid = person1.name && person1.dob && person1.time && person1.place &&
                  person2.name && person2.dob && person2.time && person2.place;

  const handlePay = () => {
    setStep(2);
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setProgress(i);
      if (i >= generatingSteps.length) {
        clearInterval(iv);
        setTimeout(() => setStep(3), 700);
      }
    }, 700);
  };

  const scorePercent = Math.round((totalScore / maxScore) * 100);
  const verdictColor = scorePercent >= 80 ? "text-green-400" : scorePercent >= 60 ? "text-gold-400" : "text-red-400";
  const verdictLabel = scorePercent >= 80 ? "Highly Compatible ✨" : scorePercent >= 60 ? "Good Match" : "Needs Attention";

  return (
    <div className="min-h-screen bg-navy-900 pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-b from-purple-950 to-navy-900 py-10 px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-pink-500/10 border border-pink-500/20 rounded-full px-4 py-1.5 mb-3">
          <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
          <span className="text-pink-400 text-sm">100% AI-Generated · No Human Needed</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-cream-100 mb-2">
          AI <span className="gradient-text">Marriage Matching</span>
        </h1>
        <p className="text-cream-200/65 max-w-lg mx-auto">
          Enter both partners' birth details → Pay ₹99 → Get a complete Ashtakoot compatibility report with Guna Milan, Mangal Dosha check, and auspicious wedding dates — all AI-generated in 30 seconds.
        </p>
        <div className="inline-flex items-center gap-3 mt-4 bg-gold-500/10 border border-gold-500/30 rounded-full px-5 py-2">
          <span className="text-cream-200/50 text-sm line-through">₹499</span>
          <span className="text-gold-400 font-bold text-xl">₹99</span>
          <span className="text-green-400 text-xs font-semibold bg-green-500/10 px-2 py-0.5 rounded-full">80% OFF</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Step indicator */}
        <div className="flex items-center justify-center mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-bold transition-all ${
                i < step ? "bg-green-500 text-white" : i === step ? "bg-gold-500 text-navy-900" : "bg-purple-800/40 text-cream-200/30"
              }`}>
                {i < step ? <CheckCircle className="w-5 h-5" /> : i + 1}
              </div>
              <span className={`ml-2 text-xs hidden sm:block font-medium ${i === step ? "text-gold-400" : i < step ? "text-green-400" : "text-cream-200/30"}`}>{s}</span>
              {i < STEPS.length - 1 && (
                <div className={`w-5 sm:w-12 h-0.5 mx-2 transition-colors ${i < step ? "bg-green-500" : "bg-purple-800/40"}`} />
              )}
            </div>
          ))}
        </div>

        {/* ── STEP 0: Both partner details ── */}
        {step === 0 && (
          <div className="space-y-5">
            {/* What's included */}
            <div className="glass-card rounded-2xl p-4">
              <p className="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3">What you get for ₹99</p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                {[
                  "Ashtakoot Guna Milan (36 points)", "Mangal Dosha check both partners",
                  "8-parameter breakdown", "Emotional & physical compatibility",
                  "Financial & spiritual match", "Navamsha (D-9) chart analysis",
                  "4 auspicious wedding dates", "Personalised Vedic remedies",
                  "PDF report download", "Instant AI delivery",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-xs text-cream-200/70">
                    <CheckCircle className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>

            {/* Partner 1 */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-600 to-pink-800 flex items-center justify-center text-xl">👩</div>
                <div>
                  <h2 className="text-cream-100 font-bold text-lg">Partner 1 — Bride / Person A</h2>
                  <p className="text-cream-200/50 text-xs">Exact birth time improves accuracy</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Full Name *</label>
                    <input name="name" value={person1.name} onChange={update1} placeholder="e.g. Priya Sharma" className="input-premium" />
                  </div>
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Gender *</label>
                    <select name="gender" value={person1.gender} onChange={update1} className="input-premium">
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Date of Birth *</label>
                    <input type="date" name="dob" value={person1.dob} onChange={update1} className="input-premium" />
                  </div>
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Exact Birth Time *</label>
                    <input type="time" name="time" value={person1.time} onChange={update1} className="input-premium" />
                  </div>
                </div>
                <div>
                  <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Birth Place *</label>
                  <input name="place" value={person1.place} onChange={update1} placeholder="e.g. Delhi, India" className="input-premium" />
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-purple-800/40" />
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-500 to-gold-400 flex items-center justify-center text-navy-900 text-lg font-bold shadow-lg">💍</div>
              <div className="flex-1 h-px bg-purple-800/40" />
            </div>

            {/* Partner 2 */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-xl">👨</div>
                <div>
                  <h2 className="text-cream-100 font-bold text-lg">Partner 2 — Groom / Person B</h2>
                  <p className="text-cream-200/50 text-xs">Exact birth time improves accuracy</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Full Name *</label>
                    <input name="name" value={person2.name} onChange={update2} placeholder="e.g. Rahul Verma" className="input-premium" />
                  </div>
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Gender *</label>
                    <select name="gender" value={person2.gender} onChange={update2} className="input-premium">
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Date of Birth *</label>
                    <input type="date" name="dob" value={person2.dob} onChange={update2} className="input-premium" />
                  </div>
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Exact Birth Time *</label>
                    <input type="time" name="time" value={person2.time} onChange={update2} className="input-premium" />
                  </div>
                </div>
                <div>
                  <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Birth Place *</label>
                  <input name="place" value={person2.place} onChange={update2} placeholder="e.g. Mumbai, India" className="input-premium" />
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep(1)}
              disabled={!isValid}
              className="w-full btn-gold py-4 rounded-xl text-base font-bold disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Continue to Payment — ₹99 →
            </button>
            <p className="text-center text-cream-200/35 text-xs">
              🔒 Birth details are private, encrypted and never shared
            </p>
          </div>
        )}

        {/* ── STEP 1: Payment ── */}
        {step === 1 && (
          <div className="space-y-5">
            {/* Order summary */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">💍</span>
                  <div>
                    <p className="text-cream-100 font-bold text-sm">AI Marriage Matching Report</p>
                    <p className="text-cream-200/55 text-xs">
                      {person1.name} & {person2.name}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-cream-200/40 text-xs line-through">₹499</p>
                  <p className="text-gold-400 font-bold text-2xl">₹99</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 md:p-8">
              <h2 className="text-cream-100 font-bold text-xl mb-5">Choose Payment Method</h2>
              <div className="space-y-3 mb-6">
                {[
                  { id: "upi" as const, label: "UPI (PhonePe / GPay / Paytm)", icon: Smartphone, desc: "Instant · Most Popular in India" },
                  { id: "card" as const, label: "Credit / Debit Card", icon: CreditCard, desc: "Visa · Mastercard · RuPay" },
                  { id: "wallet" as const, label: "AstroVedika Wallet", icon: Wallet, desc: "Balance: ₹850 available" },
                ].map(({ id, label, icon: Icon, desc }) => (
                  <label
                    key={id}
                    onClick={() => setPayMethod(id)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                      payMethod === id ? "border-gold-500 bg-gold-500/10" : "border-purple-700/30 hover:border-purple-500/40"
                    }`}
                  >
                    <input type="radio" name="pay" value={id} checked={payMethod === id} readOnly className="accent-gold-500" />
                    <Icon className={`w-5 h-5 flex-shrink-0 ${payMethod === id ? "text-gold-400" : "text-cream-200/50"}`} />
                    <div className="flex-1">
                      <p className={`text-sm font-semibold ${payMethod === id ? "text-gold-400" : "text-cream-200/80"}`}>{label}</p>
                      <p className="text-cream-200/45 text-xs">{desc}</p>
                    </div>
                    {id === "wallet" && <span className="text-xs text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full">Sufficient</span>}
                  </label>
                ))}
              </div>

              {payMethod === "upi" && (
                <div className="mb-5">
                  <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">UPI ID</label>
                  <input value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="yourname@upi or 9876543210@paytm" className="input-premium" />
                  <div className="flex gap-2 mt-2">
                    {["GPay", "PhonePe", "Paytm", "BHIM"].map((app) => (
                      <button key={app} className="text-xs border border-purple-700/30 text-cream-200/55 px-2.5 py-1 rounded-lg hover:border-gold-500/30 hover:text-gold-400 transition-all">{app}</button>
                    ))}
                  </div>
                </div>
              )}

              {payMethod === "card" && (
                <div className="space-y-3 mb-5">
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Card Number</label>
                    <input placeholder="1234  5678  9012  3456" className="input-premium tracking-widest" maxLength={19} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Expiry</label>
                      <input placeholder="MM / YY" className="input-premium" maxLength={7} />
                    </div>
                    <div>
                      <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">CVV</label>
                      <input placeholder="•••" type="password" className="input-premium" maxLength={4} />
                    </div>
                  </div>
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Name on Card</label>
                    <input placeholder="As printed on card" className="input-premium" />
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 mb-5 p-3 bg-navy-950/60 rounded-xl">
                <Shield className="w-4 h-4 text-green-400 flex-shrink-0" />
                <p className="text-cream-200/50 text-xs">
                  Secured by <span className="text-cream-200/70 font-medium">Razorpay</span> · 256-bit SSL encryption · PCI-DSS compliant
                </p>
              </div>

              <button onClick={handlePay} className="w-full btn-gold py-4 rounded-xl text-base font-bold">
                🔒 Pay ₹99 & Check Compatibility
              </button>
              <button onClick={() => setStep(0)} className="w-full mt-3 text-cream-200/50 text-sm hover:text-cream-200 transition-colors py-2">
                ← Edit Partner Details
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 2: AI Analysing ── */}
        {step === 2 && (
          <div className="glass-card rounded-3xl p-8 md:p-12 text-center">
            {/* Dual spinning rings — two hearts merging */}
            <div className="relative w-36 h-36 mx-auto mb-8">
              <div className="absolute inset-0 rounded-full border-4 border-purple-800/30" />
              <div className="absolute inset-0 rounded-full border-4 border-t-pink-500 border-r-pink-400/50 border-b-transparent border-l-transparent animate-spin" />
              <div className="absolute inset-3 rounded-full border-2 border-l-gold-500 border-t-transparent border-r-transparent border-b-gold-400/40 animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
              <div className="absolute inset-0 flex items-center justify-center text-4xl">💍</div>
            </div>
            <h2 className="text-cream-100 text-2xl font-bold mb-1">AI is Matching the Charts</h2>
            <p className="text-cream-200/60 text-sm mb-8">
              Analysing compatibility for{" "}
              <span className="text-pink-400 font-medium">{person1.name || "Partner 1"}</span>
              {" "}&{" "}
              <span className="text-blue-400 font-medium">{person2.name || "Partner 2"}</span>
            </p>
            <div className="max-w-sm mx-auto space-y-3 text-left">
              {generatingSteps.map((s, i) => (
                <div key={s.label} className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                  i < progress ? "border-green-500/30 bg-green-500/5"
                    : i === progress ? "border-gold-500/40 bg-gold-500/5"
                    : "border-purple-800/30 opacity-40"
                }`}>
                  {i < progress ? (
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                  ) : i === progress ? (
                    <Loader2 className="w-4 h-4 text-gold-400 animate-spin flex-shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-purple-600 flex-shrink-0" />
                  )}
                  <span className={`text-sm ${i <= progress ? "text-cream-200/80" : "text-cream-200/35"}`}>{s.label}</span>
                </div>
              ))}
            </div>
            <p className="text-cream-200/35 text-xs mt-8">Do not close this tab · Usually takes 10–30 seconds</p>
          </div>
        )}

        {/* ── STEP 3: Full Report ── */}
        {step === 3 && (
          <div className="space-y-6">
            {/* Success banner */}
            <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-green-400 font-semibold text-sm">Payment successful · Compatibility report ready!</p>
                <p className="text-cream-200/50 text-xs">Order ID: AV{Math.random().toString(36).slice(2, 10).toUpperCase()} · ₹99 debited</p>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-1.5 text-xs border border-purple-700/30 text-cream-200/60 hover:text-gold-400 hover:border-gold-500/30 px-3 py-1.5 rounded-lg transition-all">
                  <Download className="w-3.5 h-3.5" /> PDF
                </button>
                <button className="flex items-center gap-1.5 text-xs border border-purple-700/30 text-cream-200/60 hover:text-gold-400 hover:border-gold-500/30 px-3 py-1.5 rounded-lg transition-all">
                  <Share2 className="w-3.5 h-3.5" /> Share
                </button>
              </div>
            </div>

            {/* Couple card + overall score */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              {/* Names */}
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="text-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-700 to-pink-900 flex items-center justify-center text-white text-xl font-bold mx-auto mb-1">
                    {(person1.name || "P")[0].toUpperCase()}
                  </div>
                  <p className="text-cream-100 text-sm font-bold">{person1.name || "Partner 1"}</p>
                  <p className="text-cream-200/50 text-xs">{person1.dob || "—"}</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl animate-float">💞</div>
                </div>
                <div className="text-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-700 to-blue-900 flex items-center justify-center text-white text-xl font-bold mx-auto mb-1">
                    {(person2.name || "P")[0].toUpperCase()}
                  </div>
                  <p className="text-cream-100 text-sm font-bold">{person2.name || "Partner 2"}</p>
                  <p className="text-cream-200/50 text-xs">{person2.dob || "—"}</p>
                </div>
              </div>

              {/* Overall score */}
              <div className="text-center mb-6">
                <div className="inline-flex flex-col items-center bg-purple-900/50 rounded-3xl px-10 py-5">
                  <p className="text-cream-200/60 text-xs uppercase tracking-wider mb-1">Ashtakoot Score</p>
                  <div className="flex items-end gap-2">
                    <span className={`text-6xl font-bold ${verdictColor}`}>{totalScore}</span>
                    <span className="text-cream-200/50 text-2xl mb-1">/ {maxScore}</span>
                  </div>
                  <p className={`text-lg font-bold mt-1 ${verdictColor}`}>{verdictLabel}</p>
                  {/* Score bar */}
                  <div className="w-48 h-2 bg-purple-800/60 rounded-full mt-3 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-green-500 to-green-400"
                      style={{ width: `${scorePercent}%` }}
                    />
                  </div>
                  <p className="text-cream-200/40 text-xs mt-1.5">{scorePercent}% compatibility</p>
                </div>
              </div>

              {/* Mangal Dosha */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { name: person1.name || "Partner 1", hasMangal: true },
                  { name: person2.name || "Partner 2", hasMangal: false },
                ].map((p) => (
                  <div key={p.name} className={`rounded-2xl p-4 text-center border ${p.hasMangal ? "border-orange-500/30 bg-orange-500/10" : "border-green-500/20 bg-green-500/5"}`}>
                    <p className="text-cream-100 text-sm font-bold mb-1">{p.name.split(" ")[0]}</p>
                    <p className={`text-xs font-semibold ${p.hasMangal ? "text-orange-400" : "text-green-400"}`}>
                      {p.hasMangal ? "⚠️ Mangal Dosha Present" : "✅ No Mangal Dosha"}
                    </p>
                    <p className="text-cream-200/45 text-xs mt-1">
                      {p.hasMangal ? "Remedy recommended" : "All clear"}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ashtakoot breakdown */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <h3 className="text-cream-100 font-bold text-lg mb-5">🔯 Ashtakoot Guna Milan — Detailed Breakdown</h3>
              <div className="space-y-4">
                {gunas.map((g) => (
                  <div key={g.name} className="border border-purple-800/30 rounded-2xl overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 bg-purple-900/30">
                      <div>
                        <span className="text-cream-100 font-bold text-sm">{g.name}</span>
                        <span className="text-cream-200/50 text-xs ml-2">{g.description}</span>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="w-20 h-1.5 bg-purple-800/60 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${g.score === g.max ? "bg-green-400" : g.score >= g.max * 0.6 ? "bg-gold-400" : "bg-red-400"}`}
                            style={{ width: `${(g.score / g.max) * 100}%` }}
                          />
                        </div>
                        <span className={`text-sm font-bold w-12 text-right ${g.score === g.max ? "text-green-400" : g.score >= g.max * 0.6 ? "text-gold-400" : "text-red-400"}`}>
                          {g.score}/{g.max}
                        </span>
                      </div>
                    </div>
                    <div className="px-4 py-2.5 bg-navy-800/30">
                      <p className="text-cream-200/65 text-xs leading-relaxed">{g.detail}</p>
                    </div>
                  </div>
                ))}
                {/* Total row */}
                <div className="flex items-center justify-between px-4 py-3 bg-gold-500/10 border border-gold-500/25 rounded-2xl">
                  <span className="text-gold-400 font-bold">Total Score</span>
                  <div className="flex items-center gap-3">
                    <div className="w-28 h-2 bg-purple-800/60 rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-green-500 to-green-400" style={{ width: `${scorePercent}%` }} />
                    </div>
                    <span className="text-gold-400 font-bold text-lg">{totalScore} / {maxScore}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 6-area compatibility */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <h3 className="text-cream-100 font-bold text-lg mb-5">📊 Compatibility Analysis</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {compatibilityAreas.map((area) => (
                  <div key={area.title} className="bg-purple-900/30 rounded-2xl overflow-hidden">
                    <div className="px-4 py-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{area.icon}</span>
                        <span className="text-cream-100 text-sm font-bold">{area.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-purple-800/60 rounded-full overflow-hidden">
                          <div className="h-full rounded-full bg-green-400" style={{ width: `${area.score}%` }} />
                        </div>
                        <span className={`text-xs font-bold ${area.color}`}>{area.score}%</span>
                      </div>
                    </div>
                    <div className="px-4 pb-3">
                      <span className={`text-xs font-semibold ${area.color}`}>{area.verdict}</span>
                      <p className="text-cream-200/60 text-xs leading-relaxed mt-1">{area.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Auspicious wedding dates */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <h3 className="text-cream-100 font-bold text-lg mb-5">📅 Auspicious Wedding Dates (Muhurta)</h3>
              <p className="text-cream-200/55 text-sm mb-4">AI-selected auspicious dates based on both birth charts and Vedic Muhurta principles:</p>
              <div className="space-y-3">
                {auspiciousDates.map((d, i) => (
                  <div key={d.date} className={`flex items-center gap-4 p-4 rounded-2xl border ${i === 0 || i === 3 ? "border-gold-500/30 bg-gold-500/5" : "border-purple-700/25 bg-purple-900/20"}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${i === 0 || i === 3 ? "bg-gold-500/20" : "bg-purple-800/40"}`}>
                      {i === 0 || i === 3 ? "⭐" : "📅"}
                    </div>
                    <div className="flex-1">
                      <p className={`font-bold text-sm ${i === 0 || i === 3 ? "text-gold-400" : "text-cream-100"}`}>{d.date}</p>
                      <p className="text-cream-200/50 text-xs">{d.day} · {d.tithi} · {d.nakshatra}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                      d.quality === "Excellent" ? "text-green-400 bg-green-500/10 border-green-500/20"
                        : d.quality === "Very Good" ? "text-blue-400 bg-blue-500/10 border-blue-500/20"
                        : "text-cream-200/60 bg-purple-800/30 border-purple-700/30"
                    }`}>{d.quality}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Remedies */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <h3 className="text-cream-100 font-bold text-lg mb-4">🙏 AI-Recommended Vedic Remedies</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {remedies.map((r) => (
                  <div key={r.title} className="bg-purple-900/30 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{r.icon}</span>
                      <span className="text-gold-400 text-sm font-bold">{r.title}</span>
                    </div>
                    <p className="text-cream-200/70 text-sm leading-relaxed">{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex-1 btn-gold py-3.5 rounded-xl font-bold flex items-center justify-center gap-2">
                <Download className="w-4 h-4" /> Download Full PDF Report
              </button>
              <button
                onClick={() => { setStep(0); setPerson1(emptyForm()); setPerson2(emptyForm()); setProgress(0); }}
                className="flex-1 btn-purple py-3.5 rounded-xl font-semibold text-sm"
              >
                Check Another Couple
              </button>
            </div>
            <p className="text-center text-cream-200/35 text-xs">
              Report saved to your{" "}
              <Link href="/dashboard" className="text-gold-400 hover:text-gold-300">dashboard</Link>
              {" "}· Share via WhatsApp · Valid for 1 year
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
