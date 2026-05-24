"use client";
import { useState } from "react";
import Link from "next/link";
import { dashboardData, astrologers } from "@/lib/data";
import AstrologerCard from "@/components/astrologers/AstrologerCard";
import StarRating from "@/components/ui/StarRating";
import {
  LayoutDashboard, FileText, Calendar, Wallet, User, Settings, Bell,
  Plus, ChevronRight, Download, Share2, Star, Clock, Video, Phone, MessageCircle
} from "lucide-react";

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "kundli", label: "My Kundli", icon: FileText },
  { id: "consultations", label: "Consultations", icon: Calendar },
  { id: "wallet", label: "Wallet", icon: Wallet },
  { id: "profile", label: "Profile", icon: User },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const { user, savedKundli, pastReports, upcomingConsultations } = dashboardData;

  return (
    <div className="min-h-screen bg-navy-900 pt-16 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-navy-950 border-r border-purple-800/30 pt-6 pb-4 fixed left-0 top-16 bottom-0">
        {/* User info */}
        <div className="px-5 pb-5 border-b border-purple-800/30">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-700 to-purple-900 flex items-center justify-center text-white font-bold text-base shadow-lg">
              {user.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <div className="text-cream-100 font-bold text-sm">{user.name}</div>
              <div className="text-gold-400 text-xs">{user.plan} Plan</div>
            </div>
          </div>
          <div className="mt-4 bg-purple-900/50 rounded-xl px-3 py-2 flex items-center justify-between">
            <div>
              <div className="text-xs text-cream-200/60">Wallet Balance</div>
              <div className="text-gold-400 font-bold">₹{user.walletBalance}</div>
            </div>
            <Link href="#" onClick={() => setActiveTab("wallet")} className="text-xs text-gold-400 hover:text-gold-300 flex items-center gap-1">
              <Plus className="w-3 h-3" /> Add
            </Link>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                activeTab === id
                  ? "bg-gold-500/15 text-gold-400 font-medium border border-gold-500/20"
                  : "text-cream-200/60 hover:bg-purple-800/30 hover:text-cream-200"
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </button>
          ))}
        </nav>

        <div className="px-3 space-y-1 border-t border-purple-800/30 pt-4">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-cream-200/60 hover:bg-purple-800/30">
            <Bell className="w-4 h-4" /> Notifications
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-cream-200/60 hover:bg-purple-800/30">
            <Settings className="w-4 h-4" /> Settings
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 lg:ml-64 px-4 sm:px-6 py-6">
        {/* Mobile tab selector */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 lg:hidden" style={{ scrollbarWidth: "none" }}>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all ${
                activeTab === id ? "bg-gold-500 text-navy-900 font-bold" : "glass-card text-cream-200/60"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-cream-100 text-2xl font-bold">Good Morning, {user.name.split(" ")[0]}! 🙏</h1>
                <p className="text-cream-200/60 text-sm mt-0.5">Here's your cosmic dashboard for today</p>
              </div>
              <Link href="/kundli" className="btn-gold px-4 py-2 rounded-xl text-sm hidden sm:block">
                + New Kundli
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Saved Kundli", value: savedKundli.length, icon: "🔯", color: "from-purple-700 to-purple-900" },
                { label: "Past Consultations", value: pastReports.filter(r => r.astrologer).length, icon: "🧑‍💼", color: "from-gold-600 to-amber-800" },
                { label: "Wallet Balance", value: `₹${user.walletBalance}`, icon: "💳", color: "from-green-700 to-teal-900" },
                { label: "Upcoming Sessions", value: upcomingConsultations.length, icon: "📅", color: "from-blue-700 to-indigo-900" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-2xl p-5 card-hover">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-xl mb-3`}>
                    {stat.icon}
                  </div>
                  <div className="text-cream-100 text-2xl font-bold">{stat.value}</div>
                  <div className="text-cream-200/60 text-xs mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Upcoming consultations */}
            {upcomingConsultations.length > 0 && (
              <div className="glass-card rounded-2xl p-5">
                <h2 className="text-cream-100 font-bold mb-4 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gold-400" /> Upcoming Consultation
                </h2>
                {upcomingConsultations.map((c) => (
                  <div key={c.id} className="bg-purple-900/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-700 to-purple-900 flex items-center justify-center text-white font-bold flex-shrink-0">
                      {c.astrologer.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                    </div>
                    <div className="flex-1">
                      <div className="text-cream-100 font-bold">{c.astrologer}</div>
                      <div className="flex items-center gap-3 text-cream-200/60 text-xs mt-1">
                        <span className="flex items-center gap-1">
                          <Video className="w-3 h-3" /> {c.type}
                        </span>
                        <span>📅 {c.date}, {c.time}</span>
                        <span>⏱ {c.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-1 rounded-full">{c.status}</span>
                      <button className="btn-gold px-4 py-2 rounded-lg text-xs">Join Now</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Recent reports */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-cream-100 font-bold flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gold-400" /> Recent Reports
                </h2>
                <button onClick={() => setActiveTab("kundli")} className="text-gold-400 text-xs hover:text-gold-300">View All →</button>
              </div>
              <div className="space-y-3">
                {pastReports.map((r) => (
                  <div key={r.id} className="flex items-center gap-4 py-3 border-b border-purple-800/30 last:border-0">
                    <div className="w-10 h-10 rounded-xl bg-purple-800/50 flex items-center justify-center text-lg flex-shrink-0">
                      {r.type === "AI Kundli Report" ? "🤖" : r.type === "Career Reading" ? "💼" : "💍"}
                    </div>
                    <div className="flex-1">
                      <div className="text-cream-100 text-sm font-semibold">{r.type}</div>
                      <div className="text-cream-200/50 text-xs mt-0.5">
                        {r.astrologer ? `with ${r.astrologer}` : "AI Generated"} · {r.date}
                        {r.duration ? ` · ${r.duration}` : ""}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      {r.cost > 0 ? (
                        <div className="text-cream-100 text-sm font-bold">₹{r.cost}</div>
                      ) : (
                        <div className="text-green-400 text-xs font-medium">Free</div>
                      )}
                      {r.rating && <StarRating rating={r.rating} size="sm" />}
                    </div>
                    <button className="text-cream-200/40 hover:text-cream-200 transition-colors">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended astrologers */}
            <div>
              <h2 className="text-cream-100 font-bold mb-4 flex items-center gap-2">
                <Star className="w-4 h-4 text-gold-400" /> Recommended for You
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {astrologers.filter(a => a.isOnline).slice(0, 3).map((a) => (
                  <AstrologerCard key={a.id} astrologer={a} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Kundli tab */}
        {activeTab === "kundli" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h1 className="text-cream-100 text-xl font-bold">My Kundli Charts</h1>
              <Link href="/kundli" className="btn-gold px-4 py-2 rounded-xl text-sm">+ Generate New</Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {savedKundli.map((k) => (
                <div key={k.id} className="glass-card rounded-2xl p-5 card-hover">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-cream-100 font-bold">{k.name}</h3>
                      <p className="text-cream-200/60 text-xs mt-1">{k.dob} • {k.time} • {k.place}</p>
                      <p className="text-cream-200/40 text-xs mt-0.5">Created {k.createdAt}</p>
                    </div>
                    <div className="text-3xl">🔯</div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-purple-700/30 text-cream-200/65 text-xs hover:border-gold-500/30 hover:text-gold-400 transition-all">
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-purple-700/30 text-cream-200/65 text-xs hover:border-gold-500/30 hover:text-gold-400 transition-all">
                      <Share2 className="w-3.5 h-3.5" /> Share
                    </button>
                    <Link href="/kundli" className="flex-1 btn-gold py-2 rounded-lg text-xs text-center">View</Link>
                  </div>
                </div>
              ))}
              <Link href="/kundli" className="glass-card rounded-2xl p-5 flex items-center justify-center border-2 border-dashed border-purple-700/40 hover:border-gold-500/40 transition-all group cursor-pointer">
                <div className="text-center">
                  <Plus className="w-8 h-8 text-purple-600 group-hover:text-gold-400 mx-auto mb-2 transition-colors" />
                  <p className="text-cream-200/50 group-hover:text-gold-400 text-sm transition-colors">Generate New Kundli</p>
                </div>
              </Link>
            </div>
          </div>
        )}

        {/* Wallet tab */}
        {activeTab === "wallet" && (
          <div className="space-y-5">
            <h1 className="text-cream-100 text-xl font-bold">Wallet & Payments</h1>
            <div className="glass-card rounded-3xl p-7 text-center">
              <div className="text-5xl mb-2">💳</div>
              <div className="text-cream-200/60 text-sm mb-1">Available Balance</div>
              <div className="text-gold-400 text-5xl font-bold mb-4">₹{user.walletBalance}</div>
              <div className="flex flex-wrap justify-center gap-3">
                {[100, 200, 500, 1000].map((amt) => (
                  <button key={amt} className="glass-card px-5 py-2.5 rounded-xl text-cream-100 text-sm font-medium hover:border-gold-500/40 border border-purple-700/30 transition-all">
                    + ₹{amt}
                  </button>
                ))}
              </div>
              <button className="btn-gold px-8 py-3 rounded-xl mt-5 font-bold">Add Money via Razorpay</button>
              <p className="text-cream-200/40 text-xs mt-3">Secure payments via UPI, Cards, Net Banking</p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-cream-100 font-bold mb-4">Transaction History</h3>
              <div className="space-y-3">
                {[
                  { type: "Consultation", desc: "Career Reading with Pandit Rajesh", amount: -1125, date: "May 10" },
                  { type: "Recharge", desc: "Wallet recharge via UPI", amount: +500, date: "May 8" },
                  { type: "Consultation", desc: "Marriage Matching with Dr. Vikram", amount: -900, date: "Apr 28" },
                  { type: "Recharge", desc: "Wallet recharge via Card", amount: +2000, date: "Apr 25" },
                ].map((tx, i) => (
                  <div key={i} className="flex items-center gap-4 py-2 border-b border-purple-800/30 last:border-0">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg ${tx.amount < 0 ? "bg-red-500/10" : "bg-green-500/10"}`}>
                      {tx.amount < 0 ? "📤" : "📥"}
                    </div>
                    <div className="flex-1">
                      <div className="text-cream-100 text-sm font-medium">{tx.type}</div>
                      <div className="text-cream-200/50 text-xs">{tx.desc}</div>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold text-sm ${tx.amount < 0 ? "text-red-400" : "text-green-400"}`}>
                        {tx.amount < 0 ? "-" : "+"}₹{Math.abs(tx.amount)}
                      </div>
                      <div className="text-cream-200/40 text-xs">{tx.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Profile tab */}
        {activeTab === "profile" && (
          <div className="space-y-5">
            <h1 className="text-cream-100 text-xl font-bold">My Profile</h1>
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-700 to-purple-900 flex items-center justify-center text-white text-3xl font-bold mx-auto mb-2 shadow-lg">
                    {user.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <button className="text-gold-400 text-xs">Change Photo</button>
                </div>
                <div className="flex-1 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { label: "Full Name", value: user.name },
                      { label: "Email", value: user.email },
                      { label: "Phone", value: user.phone },
                      { label: "Plan", value: user.plan },
                      { label: "Member Since", value: user.joinDate },
                    ].map((field) => (
                      <div key={field.label}>
                        <label className="text-cream-200/60 text-xs mb-1 block">{field.label}</label>
                        <input defaultValue={field.value} className="input-premium text-sm" />
                      </div>
                    ))}
                  </div>
                  <button className="btn-gold px-6 py-2.5 rounded-xl text-sm font-bold">Save Changes</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
