"use client";
import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { astrologers } from "@/lib/data";
import AstrologerCard from "@/components/astrologers/AstrologerCard";

export default function AstrologersCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === "left" ? -320 : 320, behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 md:py-24 section-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1 mb-3">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-xs font-medium">Live Astrologers Online</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-cream-100">
              Talk to{" "}
              <span className="gradient-text">Top Astrologers</span>
            </h2>
            <p className="text-cream-200/65 mt-2">Verified experts ready to guide you right now</p>
          </div>
          <div className="hidden sm:flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-cream-200/70 hover:text-gold-400 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-cream-200/70 hover:text-gold-400 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {astrologers.map((astrologer) => (
            <div key={astrologer.id} className="flex-shrink-0 w-72 snap-start">
              <AstrologerCard astrologer={astrologer} />
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/astrologers" className="btn-purple px-8 py-3 rounded-xl inline-block">
            View All Astrologers →
          </Link>
        </div>
      </div>
    </section>
  );
}
