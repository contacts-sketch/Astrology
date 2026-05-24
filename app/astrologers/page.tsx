"use client";
import { useState } from "react";
import { astrologers } from "@/lib/data";
import AstrologerCard from "@/components/astrologers/AstrologerCard";
import { Search, SlidersHorizontal, X } from "lucide-react";

const specialties = ["All", "Vedic Astrology", "Tarot Reading", "Numerology", "Career", "Marriage", "KP Astrology", "Lal Kitab", "Vastu"];
const languages = ["All Languages", "Hindi", "English", "Tamil", "Telugu", "Bengali", "Gujarati"];
const sortOptions = ["Popular", "Rating", "Price: Low to High", "Price: High to Low", "Experience"];

export default function AstrologersPage() {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [language, setLanguage] = useState("All Languages");
  const [sort, setSort] = useState("Popular");
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = astrologers.filter((a) => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.specialization.toLowerCase().includes(search.toLowerCase());
    const matchSpecialty = specialty === "All" || a.expertise.some((e) => e.includes(specialty));
    const matchLang = language === "All Languages" || a.languages.includes(language);
    const matchOnline = !onlineOnly || a.isOnline;
    return matchSearch && matchSpecialty && matchLang && matchOnline;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "Rating") return b.rating - a.rating;
    if (sort === "Price: Low to High") return a.pricePerMin - b.pricePerMin;
    if (sort === "Price: High to Low") return b.pricePerMin - a.pricePerMin;
    if (sort === "Experience") return b.experience - a.experience;
    return b.consultations - a.consultations;
  });

  return (
    <div className="min-h-screen bg-navy-900 pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-b from-purple-950 to-navy-900 py-10 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1 mb-3">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-green-400 text-xs font-medium">
              {astrologers.filter((a) => a.isOnline).length} Astrologers Online Now
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-cream-100 mb-2">
            Find Your <span className="gradient-text">Perfect Astrologer</span>
          </h1>
          <p className="text-cream-200/65">2000+ verified Vedic astrologers across India</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search + Filter bar */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-200/40" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or specialization..."
              className="input-premium pl-10"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-cream-200/40 hover:text-cream-200">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all text-sm font-medium ${
              showFilters
                ? "bg-gold-500/20 border-gold-500/50 text-gold-400"
                : "glass-card border-purple-700/30 text-cream-200/70"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
          </button>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="glass-card rounded-2xl p-5 mb-6 grid sm:grid-cols-3 gap-4">
            <div>
              <label className="text-cream-200/70 text-xs font-semibold mb-2 block">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="input-premium text-sm"
              >
                {languages.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="text-cream-200/70 text-xs font-semibold mb-2 block">Sort By</label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="input-premium text-sm"
              >
                {sortOptions.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-3 cursor-pointer">
                <div
                  onClick={() => setOnlineOnly(!onlineOnly)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${onlineOnly ? "bg-green-500" : "bg-purple-800"}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${onlineOnly ? "translate-x-7" : "translate-x-1"}`} />
                </div>
                <span className="text-cream-200/70 text-sm">Online Only</span>
              </label>
            </div>
          </div>
        )}

        {/* Specialty tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {specialties.map((s) => (
            <button
              key={s}
              onClick={() => setSpecialty(s)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                specialty === s
                  ? "bg-gold-500 text-navy-900"
                  : "glass-card text-cream-200/65 hover:text-gold-400"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-cream-200/60 text-sm">
            Showing <span className="text-cream-100 font-semibold">{sorted.length}</span> astrologers
          </p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="text-cream-200/70 bg-transparent border border-purple-700/30 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-gold-500/50"
          >
            {sortOptions.map((s) => <option key={s} value={s} className="bg-navy-900">{s}</option>)}
          </select>
        </div>

        {/* Astrologer grid */}
        {sorted.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sorted.map((a) => <AstrologerCard key={a.id} astrologer={a} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔮</div>
            <h3 className="text-cream-100 text-xl font-bold mb-2">No astrologers found</h3>
            <p className="text-cream-200/60 text-sm">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
