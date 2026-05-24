"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Star, Wallet, User, ChevronDown } from "lucide-react";

const navLinks = [
  {
    label: "AI Tools",
    dropdown: [
      { href: "/kundli", label: "🔯 AI Kundli — ₹99" },
      { href: "/marriage", label: "💍 Marriage Matching — ₹99" },
      { href: "/chat", label: "🤖 AI Astrology Chat" },
    ],
  },
  {
    label: "Astrologers",
    dropdown: [
      { href: "/astrologers", label: "Find Astrologers" },
      { href: "/booking", label: "Book Consultation" },
    ],
  },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (label: string) =>
    setOpenDropdown((prev) => (prev === label ? null : label));

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-navy-900/95 backdrop-blur-md shadow-lg shadow-purple-900/20 border-b border-purple-800/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-gold-500 to-gold-400 flex items-center justify-center text-navy-900 font-bold text-sm md:text-base shadow-lg group-hover:shadow-gold-500/40 transition-shadow">
              ✦
            </div>
            <div>
              <span className="text-lg md:text-xl font-bold gradient-text">AstroVedika</span>
              <div className="text-xs text-gold-500/70 hidden sm:block tracking-widest">VEDIC WISDOM × AI</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label} className="relative">
                  <button
                    onClick={() => toggleDropdown(link.label)}
                    className="flex items-center gap-1 px-4 py-2 text-cream-200/80 hover:text-gold-400 text-sm font-medium transition-colors"
                  >
                    {link.label}
                    <ChevronDown className={`w-3 h-3 transition-transform ${openDropdown === link.label ? "rotate-180" : ""}`} />
                  </button>
                  {openDropdown === link.label && (
                    <div className="absolute top-full mt-1 left-0 w-56 bg-navy-800 border border-purple-700/40 rounded-xl shadow-xl shadow-purple-900/40 overflow-hidden z-50">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-3 text-sm text-cream-200/80 hover:bg-purple-800/40 hover:text-gold-400 transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href!}
                  className="px-4 py-2 text-cream-200/80 hover:text-gold-400 text-sm font-medium transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/dashboard" className="flex items-center gap-2 px-3 py-2 text-cream-200/80 hover:text-gold-400 text-sm transition-colors">
              <Wallet className="w-4 h-4" />
              <span>₹850</span>
            </Link>
            <Link
              href="/auth"
              className="px-4 py-2 text-sm font-medium text-cream-200 border border-purple-600/50 rounded-lg hover:border-gold-500/50 hover:text-gold-400 transition-all"
            >
              Login
            </Link>
            <Link
              href="/auth"
              className="btn-gold px-5 py-2 rounded-lg text-sm"
            >
              Get Free Kundli
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-cream-200 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-800/98 backdrop-blur-md border-t border-purple-800/30">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label}>
                  <div className="px-3 py-2 text-xs font-semibold text-gold-500/70 uppercase tracking-wider">{link.label}</div>
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-6 py-2 text-cream-200/80 hover:text-gold-400 text-sm transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href!}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 text-cream-200/80 hover:text-gold-400 text-sm font-medium transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
            <div className="pt-3 flex flex-col gap-2 border-t border-purple-800/30">
              <Link href="/auth" className="w-full btn-purple px-4 py-3 rounded-lg text-sm text-center" onClick={() => setMobileOpen(false)}>
                Login / Sign Up
              </Link>
              <Link href="/kundli" className="w-full btn-gold px-4 py-3 rounded-lg text-sm text-center" onClick={() => setMobileOpen(false)}>
                ✦ Get Free Kundli
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
