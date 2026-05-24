const steps = [
  {
    step: "01",
    icon: "📝",
    title: "Enter Birth Details",
    description: "Provide your name, date of birth, exact time, and birth place for accurate Vedic calculations.",
    color: "from-purple-700 to-purple-900",
  },
  {
    step: "02",
    icon: "🤖",
    title: "AI Generates Your Kundli",
    description: "Our AI engine calculates your planetary positions, dashas, and birth chart in under 30 seconds.",
    color: "from-gold-600 to-amber-800",
  },
  {
    step: "03",
    icon: "📊",
    title: "Get Your AI Report",
    description: "Receive a detailed analysis covering personality, career, love, health, and future predictions.",
    color: "from-blue-700 to-indigo-900",
  },
  {
    step: "04",
    icon: "🧑‍💼",
    title: "Consult a Human Astrologer",
    description: "Book a chat, call, or video session with verified astrologers for personalized deeper guidance.",
    color: "from-teal-700 to-cyan-900",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 section-purple">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-gold-400 text-sm">✦ Simple Process</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-cream-100 mb-3">
            How <span className="gradient-text">AstroVedika</span> Works
          </h2>
          <p className="text-cream-200/65 max-w-lg mx-auto">
            From birth details to cosmic insights in 4 simple steps
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.step} className="relative group">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(100%-8px)] w-8 h-0.5 bg-gradient-to-r from-purple-600 to-transparent z-10" />
              )}
              <div className="glass-card rounded-2xl p-6 card-hover text-center h-full">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  {step.icon}
                </div>
                <div className="text-gold-500/40 text-xs font-bold tracking-widest mb-2">STEP {step.step}</div>
                <h3 className="text-cream-100 font-bold text-base mb-2">{step.title}</h3>
                <p className="text-cream-200/60 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
