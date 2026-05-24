import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const footerLinks = {
  "Quick Links": [
    { href: "/kundli", label: "Free AI Kundli" },
    { href: "/chat", label: "AI Astrology Chat" },
    { href: "/astrologers", label: "Find Astrologer" },
    { href: "/booking", label: "Book Consultation" },
    { href: "/pricing", label: "Pricing Plans" },
    { href: "/blog", label: "Astrology Blog" },
  ],
  "Astrology Services": [
    { href: "#", label: "Kundli Reading" },
    { href: "#", label: "Marriage Matching" },
    { href: "#", label: "Career Prediction" },
    { href: "#", label: "Love Compatibility" },
    { href: "#", label: "Tarot Reading" },
    { href: "#", label: "Numerology" },
    { href: "#", label: "Vastu Shastra" },
  ],
  "Company": [
    { href: "#", label: "About Us" },
    { href: "#", label: "Our Astrologers" },
    { href: "#", label: "Careers" },
    { href: "#", label: "Press & Media" },
    { href: "#", label: "Partner With Us" },
    { href: "#", label: "Contact Us" },
  ],
  "Support": [
    { href: "#", label: "Help Center" },
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "Refund Policy" },
    { href: "#", label: "Cancellation Policy" },
    { href: "/auth", label: "My Account" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-purple-800/30">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-500 to-gold-400 flex items-center justify-center text-navy-900 font-bold">
                ✦
              </div>
              <div>
                <div className="text-xl font-bold gradient-text">AstroVedika</div>
                <div className="text-xs text-gold-500/60 tracking-widest">VEDIC WISDOM × AI</div>
              </div>
            </Link>
            <p className="text-cream-200/60 text-sm leading-relaxed mb-5">
              India's most trusted AI-powered Vedic astrology platform. Combining ancient wisdom with modern technology for accurate life guidance.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-cream-200/60 text-sm">
                <Phone className="w-4 h-4 text-gold-500/70" />
                <span>+91 98765 00000</span>
              </div>
              <div className="flex items-center gap-2 text-cream-200/60 text-sm">
                <Mail className="w-4 h-4 text-gold-500/70" />
                <span>support@astrovedika.com</span>
              </div>
              <div className="flex items-center gap-2 text-cream-200/60 text-sm">
                <MapPin className="w-4 h-4 text-gold-500/70" />
                <span>Mumbai, Maharashtra, India</span>
              </div>
            </div>
            {/* Social */}
            <div className="flex gap-3 mt-5">
              {[
                { label: "Instagram", icon: "📸" },
                { label: "YouTube", icon: "▶️" },
                { label: "X / Twitter", icon: "𝕏" },
                { label: "Facebook", icon: "f" },
              ].map(({ label, icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-purple-800/40 border border-purple-700/30 flex items-center justify-center text-cream-200/60 hover:text-gold-400 hover:border-gold-500/40 transition-all text-sm font-bold"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-cream-200 font-semibold text-sm mb-4 pb-2 border-b border-purple-800/40">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-cream-200/55 hover:text-gold-400 text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-10 pt-8 border-t border-purple-800/30">
          <div className="flex flex-wrap justify-center gap-6 mb-6">
            {["🔒 SSL Secured", "💳 Razorpay Trusted", "✅ 2000+ Verified Astrologers", "⭐ 4.8/5 Rating", "🇮🇳 Made in India"].map((badge) => (
              <span key={badge} className="text-cream-200/50 text-xs">{badge}</span>
            ))}
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-cream-200/40 text-xs text-center">
              © 2025 AstroVedika Technologies Pvt. Ltd. All rights reserved. | Disclaimer: Astrology for guidance only, not a substitute for professional advice.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-cream-200/40 hover:text-cream-200/70 text-xs">Privacy</Link>
              <Link href="#" className="text-cream-200/40 hover:text-cream-200/70 text-xs">Terms</Link>
              <Link href="#" className="text-cream-200/40 hover:text-cream-200/70 text-xs">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
