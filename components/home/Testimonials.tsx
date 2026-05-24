"use client";
import { useState } from "react";
import { testimonials } from "@/lib/data";
import StarRating from "@/components/ui/StarRating";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-16 md:py-24 section-purple">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-gold-400 text-sm">⭐ Testimonials</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-cream-100 mb-3">
            What Our <span className="gradient-text">Believers Say</span>
          </h2>
          <p className="text-cream-200/65">2 million+ happy users across India</p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-12">
          {[
            { value: "4.8/5", label: "Average Rating" },
            { value: "98%", label: "Satisfaction Rate" },
            { value: "2M+", label: "Happy Users" },
          ].map((stat) => (
            <div key={stat.label} className="text-center glass-card rounded-2xl py-4 px-2">
              <div className="text-gold-400 text-xl md:text-2xl font-bold">{stat.value}</div>
              <div className="text-cream-200/60 text-xs mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Featured testimonial */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="glass-card rounded-3xl p-7 md:p-10 text-center relative">
            <div className="text-6xl text-gold-500/20 font-serif absolute top-4 left-6">"</div>
            <StarRating rating={testimonials[active].rating} size="lg" />
            <p className="text-cream-100 text-lg leading-relaxed mt-4 mb-6 relative z-10">
              "{testimonials[active].text}"
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center text-cream-100 font-bold text-base shadow-lg">
                {testimonials[active].name.slice(0, 2).toUpperCase()}
              </div>
              <div className="text-left">
                <div className="text-cream-100 font-bold">{testimonials[active].name}</div>
                <div className="text-cream-200/60 text-xs">{testimonials[active].location}</div>
                <div className="text-gold-400 text-xs">{testimonials[active].service}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`rounded-full transition-all ${i === active ? "w-8 h-2 bg-gold-500" : "w-2 h-2 bg-purple-700 hover:bg-purple-500"}`}
            />
          ))}
        </div>

        {/* Testimonial cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {testimonials.slice(0, 3).map((t) => (
            <div key={t.id} className="glass-card rounded-2xl p-5 card-hover">
              <StarRating rating={t.rating} />
              <p className="text-cream-200/75 text-sm mt-3 leading-relaxed line-clamp-3">"{t.text}"</p>
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-purple-800/30">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center text-cream-100 text-xs font-bold">
                  {t.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="text-cream-100 text-sm font-semibold">{t.name}</div>
                  <div className="text-cream-200/50 text-xs">{t.date} · {t.service}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
