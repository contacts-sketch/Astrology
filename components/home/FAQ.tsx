"use client";
import { useState } from "react";
import { faqItems } from "@/lib/data";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-24 section-dark">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-gold-400 text-sm">❓ FAQ</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-cream-100 mb-3">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-cream-200/65">Everything you need to know about AstroVedika</p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, i) => (
            <div key={i} className="glass-card rounded-2xl overflow-hidden">
              <button
                className="w-full flex items-center justify-between p-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={`text-sm font-semibold pr-4 ${open === i ? "text-gold-400" : "text-cream-100"}`}>
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 transition-transform text-gold-500 ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && (
                <div className="px-5 pb-5 border-t border-purple-800/30">
                  <p className="text-cream-200/70 text-sm leading-relaxed mt-4">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
