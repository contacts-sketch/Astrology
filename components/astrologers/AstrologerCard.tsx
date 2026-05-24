import Link from "next/link";
import StarRating from "@/components/ui/StarRating";

interface Astrologer {
  id: string;
  name: string;
  expertise: string[];
  languages: string[];
  experience: number;
  rating: number;
  reviewCount: number;
  pricePerMin: number;
  isOnline: boolean;
  specialization: string;
  badge?: string;
  consultations: number;
}

export default function AstrologerCard({ astrologer }: { astrologer: Astrologer }) {
  const initials = astrologer.name.split(" ").map((n) => n[0]).join("").slice(0, 2);
  const colors = ["from-purple-700 to-purple-900", "from-gold-600 to-amber-800", "from-blue-700 to-indigo-900", "from-teal-700 to-cyan-900"];
  const colorIdx = parseInt(astrologer.id) % colors.length;

  return (
    <div className="glass-card rounded-2xl overflow-hidden card-hover group">
      {/* Header */}
      <div className="p-5 pb-0">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colors[colorIdx]} flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
              {initials}
            </div>
            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-navy-900 ${astrologer.isOnline ? "badge-online" : "badge-offline"}`} />
          </div>
          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-cream-100 font-bold text-base leading-tight truncate">{astrologer.name}</h3>
                <p className="text-gold-400 text-xs mt-0.5 truncate">{astrologer.specialization}</p>
              </div>
              {astrologer.badge && (
                <span className="flex-shrink-0 text-xs bg-gold-500/15 border border-gold-500/30 text-gold-400 px-2 py-0.5 rounded-full whitespace-nowrap">
                  {astrologer.badge}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <StarRating rating={astrologer.rating} />
              <span className="text-gold-400 text-xs font-semibold">{astrologer.rating}</span>
              <span className="text-cream-200/50 text-xs">({astrologer.reviewCount.toLocaleString()})</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-purple-700/20">
          <div className="text-center">
            <p className="text-cream-200 text-xs font-semibold">{astrologer.experience} yrs</p>
            <p className="text-cream-200/50 text-xs">Exp.</p>
          </div>
          <div className="w-px h-6 bg-purple-700/30" />
          <div className="text-center">
            <p className="text-cream-200 text-xs font-semibold">{(astrologer.consultations / 1000).toFixed(1)}K</p>
            <p className="text-cream-200/50 text-xs">Sessions</p>
          </div>
          <div className="w-px h-6 bg-purple-700/30" />
          <div className="flex-1">
            <p className="text-cream-200 text-xs font-semibold truncate">{astrologer.languages.slice(0, 2).join(", ")}</p>
            <p className="text-cream-200/50 text-xs">Languages</p>
          </div>
        </div>

        {/* Expertise tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {astrologer.expertise.slice(0, 2).map((exp) => (
            <span key={exp} className="text-xs bg-purple-800/50 text-purple-300 px-2 py-0.5 rounded-full">
              {exp}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between p-5 pt-4 mt-2">
        <div>
          <span className="text-gold-400 font-bold text-lg">₹{astrologer.pricePerMin}</span>
          <span className="text-cream-200/50 text-xs">/min</span>
          <div className="flex items-center gap-1 mt-0.5">
            <span className={`w-2 h-2 rounded-full ${astrologer.isOnline ? "bg-green-400" : "bg-gray-500"}`} />
            <span className={`text-xs ${astrologer.isOnline ? "text-green-400" : "text-gray-500"}`}>
              {astrologer.isOnline ? "Available Now" : "Offline"}
            </span>
          </div>
        </div>
        <Link
          href={`/astrologers/${astrologer.id}`}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            astrologer.isOnline
              ? "btn-gold"
              : "bg-gray-700 text-gray-400 cursor-not-allowed"
          }`}
        >
          {astrologer.isOnline ? "Book Now" : "Schedule"}
        </Link>
      </div>
    </div>
  );
}
