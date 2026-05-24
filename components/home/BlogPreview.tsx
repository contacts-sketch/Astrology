import Link from "next/link";
import { blogPosts } from "@/lib/data";

export default function BlogPreview() {
  return (
    <section className="py-16 md:py-24 section-purple">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-3">
              <span className="text-gold-400 text-sm">📚 Astrology Insights</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-cream-100">
              Latest from the <span className="gradient-text">Stars</span>
            </h2>
          </div>
          <Link href="/blog" className="hidden sm:block text-gold-400 hover:text-gold-300 text-sm font-medium transition-colors">
            View All Articles →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.slice(0, 3).map((post) => (
            <Link key={post.id} href="/blog" className="group glass-card rounded-2xl overflow-hidden card-hover block">
              <div className="h-36 bg-gradient-to-br from-purple-900 to-navy-900 flex items-center justify-center text-6xl relative overflow-hidden">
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
                <div className="flex items-center justify-between text-xs text-cream-200/50">
                  <span>{post.author}</span>
                  <div className="flex items-center gap-3">
                    <span>{post.readTime}</span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link href="/blog" className="btn-purple px-6 py-3 rounded-xl inline-block text-sm">
            View All Articles →
          </Link>
        </div>
      </div>
    </section>
  );
}
