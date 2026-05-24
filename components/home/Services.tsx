import Link from "next/link";
import { services } from "@/lib/data";

const serviceRoutes: Record<string, string> = {
  "Kundli Reading": "/kundli",
  "Marriage Matching": "/marriage",
  "Career Guidance": "/chat",
  "Love & Relationships": "/chat",
  "Business Astrology": "/chat",
  "Tarot Reading": "/astrologers",
  "Numerology": "/astrologers",
  "Vastu Shastra": "/astrologers",
};

export default function Services() {
  return (
    <section className="py-16 md:py-24 section-purple">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-gold-400 text-sm">✦ Our Services</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-cream-100 mb-3">
            Everything You Need for{" "}
            <span className="gradient-text">Cosmic Guidance</span>
          </h2>
          <p className="text-cream-200/65 max-w-xl mx-auto">
            From AI-powered Kundli to live consultations, we cover all aspects of Vedic astrology and spiritual guidance.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, i) => (
            <Link
              key={service.name}
              href={serviceRoutes[service.name] || "/astrologers"}
              className="group glass-card rounded-2xl p-5 card-hover text-center cursor-pointer relative overflow-hidden"
            >
              {service.popular && (
                <div className="absolute top-2 right-2 text-xs bg-gold-500/20 text-gold-400 border border-gold-500/30 rounded-full px-2 py-0.5">
                  Popular
                </div>
              )}
              <div className="text-4xl mb-3 group-hover:animate-float inline-block">{service.icon}</div>
              <h3 className="text-cream-100 font-bold text-sm md:text-base mb-1">{service.name}</h3>
              <p className="text-cream-200/60 text-xs leading-relaxed">{service.description}</p>
              <div className="mt-3 text-gold-400 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Explore →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
