"use client";
import { useState } from "react";
import Link from "next/link";
import { blogPosts } from "@/lib/data";
import { Search } from "lucide-react";

const categories = ["All", "Planetary Transits", "Learn Astrology", "Marriage & Love", "Numerology", "Muhurta", "Remedies"];

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = blogPosts.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || p.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="min-h-screen bg-navy-900 pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-b from-purple-950 to-navy-900 py-12 px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-4">
          <span className="text-gold-400 text-sm">📚 Astrology Insights</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-cream-100 mb-3">
          The <span className="gradient-text">AstroVedika</span> Blog
        </h1>
        <p className="text-cream-200/65 max-w-lg mx-auto mb-6">
          Deep insights on Vedic astrology, planetary transits, Kundli reading guides, and ancient wisdom for modern life.
        </p>
        {/* Search */}
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-200/40" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="input-premium pl-11 text-center"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                category === cat
                  ? "bg-gold-500 text-navy-900"
                  : "glass-card text-cream-200/65 hover:text-gold-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured post */}
        {filtered.length > 0 && (
          <div className="glass-card rounded-3xl overflow-hidden mb-8 card-hover group">
            <div className="grid md:grid-cols-2">
              <div className="h-64 md:h-auto bg-gradient-to-br from-purple-900 to-navy-900 flex items-center justify-center text-8xl relative">
                {filtered[0].image}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy-900/50 hidden md:block" />
                <span className="absolute top-4 left-4 text-xs bg-gold-500/20 border border-gold-500/30 text-gold-400 px-2 py-0.5 rounded-full">
                  {filtered[0].category}
                </span>
                <span className="absolute top-4 right-4 text-xs bg-purple-700/60 text-cream-200/80 px-2 py-0.5 rounded-full">Featured</span>
              </div>
              <div className="p-7 md:p-10 flex flex-col justify-center">
                <span className="text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3">{filtered[0].category}</span>
                <h2 className="text-cream-100 font-bold text-2xl md:text-3xl leading-tight mb-3 group-hover:text-gold-400 transition-colors">
                  {filtered[0].title}
                </h2>
                <p className="text-cream-200/65 leading-relaxed mb-5 line-clamp-3">{filtered[0].excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-700 flex items-center justify-center text-cream-100 text-xs font-bold">
                      {filtered[0].author.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <div className="text-cream-100 text-xs font-semibold">{filtered[0].author}</div>
                      <div className="text-cream-200/50 text-xs">{filtered[0].date} · {filtered[0].readTime}</div>
                    </div>
                  </div>
                  <button className="btn-gold px-4 py-2 rounded-xl text-xs">Read More →</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Blog grid */}
        {filtered.length > 1 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.slice(1).map((post) => (
              <article key={post.id} className="glass-card rounded-2xl overflow-hidden card-hover group cursor-pointer">
                <div className="h-44 bg-gradient-to-br from-purple-900 to-navy-900 flex items-center justify-center text-6xl relative">
                  {post.image}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
                  <span className="absolute bottom-3 left-4 text-xs bg-gold-500/20 border border-gold-500/30 text-gold-400 px-2 py-0.5 rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-cream-100 font-bold text-base leading-snug mb-2 group-hover:text-gold-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-cream-200/60 text-sm leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-purple-700 flex items-center justify-center text-cream-100 text-xs font-bold">
                        {post.author.split(" ").map((n) => n[0]).join("").slice(0, 1)}
                      </div>
                      <span className="text-cream-200/60">{post.author.split(" ")[0]}</span>
                    </div>
                    <div className="flex items-center gap-3 text-cream-200/50">
                      <span>{post.readTime}</span>
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📭</div>
            <h3 className="text-cream-100 text-xl font-bold mb-2">No articles found</h3>
            <p className="text-cream-200/60">Try different search terms or categories</p>
          </div>
        ) : null}

        {/* Newsletter */}
        <div className="mt-12 glass-card rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-cream-100 font-bold text-2xl mb-2">
            Get Weekly <span className="gradient-text">Astro Insights</span>
          </h2>
          <p className="text-cream-200/65 mb-6">Join 50,000+ subscribers getting weekly Vedic astrology updates, transit predictions, and exclusive reports.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="your@email.com" className="input-premium flex-1" />
            <button className="btn-gold px-6 py-3 rounded-xl font-bold whitespace-nowrap">Subscribe Free</button>
          </div>
          <p className="text-cream-200/40 text-xs mt-3">No spam · Unsubscribe anytime · Free forever</p>
        </div>
      </div>
    </div>
  );
}
