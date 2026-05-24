import Link from "next/link";
import { planets } from "@/lib/data";

export default function AIReportPreview() {
  return (
    <section className="py-16 md:py-24 section-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 mb-5">
              <span className="text-purple-400 text-sm">🤖 AI-Powered Analysis</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-cream-100 mb-4">
              The Most Detailed{" "}
              <span className="gradient-text">AI Kundli Report</span>{" "}
              You'll Ever Get
            </h2>
            <p className="text-cream-200/65 mb-6 leading-relaxed">
              Our AI analyzes 40+ astrological parameters including planetary positions, house lords, dashas, yogas, and divisional charts to generate a 50+ page personalized report.
            </p>
            <div className="space-y-3 mb-8">
              {[
                "🔯 Complete birth chart with all 9 planets",
                "📅 Vimshottari Dasha prediction (120 years)",
                "💼 Career, Finance & Business analysis",
                "❤️ Love, Marriage & Relationship insights",
                "🌟 Navamsha, Dashamsha divisional charts",
                "💊 Health predictions & vulnerable periods",
                "🙏 Customized Vedic remedies & mantras",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-cream-200/75 text-sm">
                  <span className="text-green-400 text-lg">✓</span>
                  {item}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/kundli" className="btn-gold px-6 py-3 rounded-xl inline-block">
                Get Free Preview →
              </Link>
              <Link href="/pricing" className="border border-purple-600/50 text-cream-200 px-6 py-3 rounded-xl hover:border-gold-500/50 transition-all inline-block text-sm">
                View Full Report (₹499)
              </Link>
            </div>
          </div>

          {/* Right: Report mockup */}
          <div className="relative">
            <div className="glass-card rounded-3xl overflow-hidden shadow-2xl">
              {/* Report header */}
              <div className="bg-gradient-to-r from-purple-900 to-navy-900 p-5 border-b border-purple-700/30">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-cream-100 font-bold text-lg">Arjun Kumar's Kundli</h3>
                    <p className="text-cream-200/60 text-xs mt-0.5">15 March 1992 • 10:30 AM • Mumbai</p>
                  </div>
                  <div className="text-right">
                    <div className="text-gold-400 text-2xl font-bold">85</div>
                    <div className="text-cream-200/60 text-xs">Life Score</div>
                  </div>
                </div>
              </div>

              {/* Kundli chart */}
              <div className="p-5">
                <div className="mb-4">
                  <h4 className="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3">Birth Chart (Lagna)</h4>
                  <div className="kundli-grid w-full max-w-xs mx-auto">
                    {["", "♄ Sa", "☊ Ra", "", "♂ Ma", "12th", "1st (Ar)", "2nd", "", "11th", "10th", "3rd", "", "9th Ju ☋", "8th Ke", "4th ☽"].map((cell, i) => (
                      <div
                        key={i}
                        className={`border border-gold-500/30 p-1 text-center text-xs ${
                          [0, 3, 12, 15].includes(i) ? "bg-purple-900/50" : "bg-navy-800/50"
                        } text-cream-200/70 flex items-center justify-center min-h-[3rem]`}
                      >
                        {cell}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Planet positions */}
                <div>
                  <h4 className="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">Planetary Positions</h4>
                  <div className="space-y-1.5 max-h-52 overflow-hidden">
                    {planets.slice(0, 6).map((planet) => (
                      <div key={planet.name} className="flex items-center justify-between text-xs py-1 border-b border-purple-800/30">
                        <div className="flex items-center gap-2">
                          <span className="text-gold-400 text-base">{planet.symbol}</span>
                          <span className="text-cream-200/80 font-medium">{planet.name}</span>
                        </div>
                        <span className="text-cream-200/60">{planet.position}</span>
                        <span className="text-purple-400 text-xs">{planet.house} House</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Blur overlay for upgrade */}
                <div className="relative mt-4">
                  <div className="blur-sm opacity-50 space-y-1">
                    {planets.slice(6).map((planet) => (
                      <div key={planet.name} className="flex items-center justify-between text-xs py-1 border-b border-purple-800/30">
                        <span className="text-cream-200/80">{planet.name}</span>
                        <span className="text-cream-200/60">{planet.position}</span>
                      </div>
                    ))}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-transparent via-navy-900/60 to-navy-900/90 rounded-lg">
                    <div className="text-center">
                      <p className="text-gold-400 text-sm font-bold mb-2">🔒 Unlock Full Report</p>
                      <Link href="/pricing" className="btn-gold text-xs px-4 py-1.5 rounded-lg inline-block">
                        Upgrade — ₹499
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
