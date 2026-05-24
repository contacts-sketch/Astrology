"use client";
import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Phone, Mail, Lock, User, CheckCircle } from "lucide-react";

export default function AuthPage() {
  const [tab, setTab] = useState<"login" | "signup">("login");
  const [showPass, setShowPass] = useState(false);
  const [loginMethod, setLoginMethod] = useState<"phone" | "email">("phone");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", otp: "" });
  const [otpSent, setOtpSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center pt-20 px-4 py-10">
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, #6B21A8 0%, transparent 70%)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl"
          style={{ background: "radial-gradient(circle, #D4AF37 0%, transparent 70%)" }} />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-500 to-gold-400 flex items-center justify-center text-navy-900 font-bold text-xl shadow-xl">
              ✦
            </div>
            <div>
              <div className="text-xl font-bold gradient-text">AstroVedika</div>
              <div className="text-xs text-gold-500/60 tracking-widest">VEDIC WISDOM × AI</div>
            </div>
          </Link>
        </div>

        <div className="glass-card rounded-3xl p-7 md:p-9 shadow-2xl">
          {/* Tab switcher */}
          <div className="flex gap-1 p-1 bg-purple-900/50 rounded-xl mb-7">
            {(["login", "signup"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all capitalize ${
                  tab === t
                    ? "bg-gold-500 text-navy-900 shadow-sm"
                    : "text-cream-200/60 hover:text-cream-200"
                }`}
              >
                {t === "login" ? "Login" : "Sign Up"}
              </button>
            ))}
          </div>

          {/* Login */}
          {tab === "login" && (
            <div className="space-y-4">
              <div>
                <h2 className="text-cream-100 font-bold text-xl mb-1">Welcome Back! 🙏</h2>
                <p className="text-cream-200/60 text-sm">Login to access your cosmic dashboard</p>
              </div>

              {/* Login method tabs */}
              <div className="flex gap-2">
                {(["phone", "email"] as const).map((method) => (
                  <button
                    key={method}
                    onClick={() => setLoginMethod(method)}
                    className={`flex-1 py-2 rounded-lg text-xs font-medium border transition-all ${
                      loginMethod === method
                        ? "border-gold-500/50 text-gold-400 bg-gold-500/10"
                        : "border-purple-700/30 text-cream-200/50"
                    }`}
                  >
                    {method === "phone" ? "📱 Phone" : "📧 Email"}
                  </button>
                ))}
              </div>

              {loginMethod === "phone" ? (
                <div className="space-y-3">
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Mobile Number</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-cream-200/60 text-sm">+91</span>
                      <input name="phone" value={form.phone} onChange={handleChange} placeholder="98765 43210" className="input-premium pl-12" />
                    </div>
                  </div>
                  {!otpSent ? (
                    <button onClick={() => setOtpSent(true)} className="w-full btn-gold py-3.5 rounded-xl font-bold">
                      Send OTP
                    </button>
                  ) : (
                    <>
                      <div>
                        <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Enter OTP</label>
                        <input name="otp" value={form.otp} onChange={handleChange} placeholder="6-digit OTP" className="input-premium tracking-[0.3em] text-center text-lg font-bold" maxLength={6} />
                        <p className="text-cream-200/50 text-xs mt-1 text-right">
                          Resend in 30s · <button className="text-gold-400">Resend OTP</button>
                        </p>
                      </div>
                      <Link href="/dashboard" className="block w-full text-center btn-gold py-3.5 rounded-xl font-bold">
                        Verify & Login →
                      </Link>
                    </>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-200/40" />
                      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className="input-premium pl-10" />
                    </div>
                  </div>
                  <div>
                    <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-200/40" />
                      <input type={showPass ? "text" : "password"} name="password" value={form.password} onChange={handleChange} placeholder="Enter password" className="input-premium pl-10 pr-10" />
                      <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-cream-200/40">
                        {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <div className="text-right mt-1">
                      <button className="text-gold-400 text-xs hover:text-gold-300">Forgot Password?</button>
                    </div>
                  </div>
                  <Link href="/dashboard" className="block w-full text-center btn-gold py-3.5 rounded-xl font-bold">
                    Login →
                  </Link>
                </div>
              )}

              {/* Divider */}
              <div className="relative flex items-center gap-3 my-2">
                <div className="flex-1 h-px bg-purple-800/40" />
                <span className="text-cream-200/40 text-xs">or continue with</span>
                <div className="flex-1 h-px bg-purple-800/40" />
              </div>

              {/* Social login */}
              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-purple-700/30 text-cream-200/70 text-sm hover:border-purple-500/50 transition-colors">
                  <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                  Google
                </button>
                <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-purple-700/30 text-cream-200/70 text-sm hover:border-purple-500/50 transition-colors">
                  <Phone className="w-4 h-4 text-green-400" /> WhatsApp
                </button>
              </div>
            </div>
          )}

          {/* Signup */}
          {tab === "signup" && (
            <div className="space-y-4">
              <div>
                <h2 className="text-cream-100 font-bold text-xl mb-1">Create Account ✨</h2>
                <p className="text-cream-200/60 text-sm">Start your cosmic journey today — free forever</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">First Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-200/40" />
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Arjun" className="input-premium pl-9" />
                  </div>
                </div>
                <div>
                  <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Last Name</label>
                  <input placeholder="Kumar" className="input-premium" />
                </div>
              </div>
              <div>
                <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Mobile Number</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-cream-200/60 text-sm">+91</span>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="98765 43210" className="input-premium pl-12" />
                </div>
              </div>
              <div>
                <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Email (Optional)</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-200/40" />
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className="input-premium pl-10" />
                </div>
              </div>
              <div>
                <label className="text-cream-200/80 text-sm font-medium mb-1.5 block">Create Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream-200/40" />
                  <input type={showPass ? "text" : "password"} name="password" value={form.password} onChange={handleChange} placeholder="Min. 8 characters" className="input-premium pl-10 pr-10" />
                  <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-cream-200/40">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <input type="checkbox" className="mt-0.5 accent-gold-500" defaultChecked />
                <p className="text-cream-200/55 text-xs">
                  I agree to AstroVedika's{" "}
                  <Link href="#" className="text-gold-400 hover:text-gold-300">Terms of Service</Link> and{" "}
                  <Link href="#" className="text-gold-400 hover:text-gold-300">Privacy Policy</Link>
                </p>
              </div>
              <Link href="/dashboard" className="block w-full text-center btn-gold py-3.5 rounded-xl font-bold">
                Create Free Account →
              </Link>

              <div className="grid grid-cols-3 gap-2 mt-1">
                {["✅ Free Kundli", "🔒 Private", "🚫 No Spam"].map((f) => (
                  <div key={f} className="text-center text-xs text-cream-200/50">{f}</div>
                ))}
              </div>
            </div>
          )}
        </div>
        <p className="text-center text-cream-200/40 text-xs mt-5">
          Protected by reCAPTCHA · <Link href="#" className="hover:text-cream-200/70">Privacy</Link> · <Link href="#" className="hover:text-cream-200/70">Terms</Link>
        </p>
      </div>
    </div>
  );
}
