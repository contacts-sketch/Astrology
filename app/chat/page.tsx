"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Send, Sparkles, RefreshCw, User } from "lucide-react";

const suggestedQuestions = [
  "What does my Saturn placement mean?",
  "When will I get married according to my kundli?",
  "Is 2025 a good year for career change?",
  "What are my lucky numbers and colours?",
  "How will the Mercury retrograde affect me?",
  "What is my Rahu dasha prediction?",
];

const initialMessages = [
  {
    id: 1,
    role: "ai",
    content: "Namaste! 🙏 I am AstroVedika AI, your intelligent Vedic astrology guide. I can answer your questions about Kundli, planetary influences, dashas, compatibility, remedies, and more.\n\nTo give you personalized predictions, please share your birth details (date, time, and place). Or simply ask me any general astrology question!",
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  },
];

const aiResponses: Record<string, string> = {
  default: "Based on Vedic astrology principles, this is an excellent question! The planetary alignment in your birth chart plays a crucial role. For a completely accurate and personalized answer, I'd recommend sharing your exact birth date, time, and place. That said, generally speaking, the current Jupiter transit suggests positive outcomes for those with strong Jupiter placements.",
  marriage: "Marriage timing depends primarily on Venus and Jupiter positions in your 7th house. The Navamsha chart (D-9) reveals marriage compatibility deeply. Generally, Rahu or Jupiter in the 7th house or aspecting the 7th house lord activates marriage possibilities. The Venus dasha or sub-period is often when marriages are confirmed. For your specific chart, I'd need your birth details.",
  career: "Career prediction in Vedic astrology uses the 10th house (Karma Bhava), its lord, and planets placed there. Saturn's influence often delays but stabilizes career success. The current Jupiter transit through Aries (until May 2025) is particularly favorable for people in education, consulting, and spiritual fields. What's your birth year? I can give more specific guidance.",
  saturn: "Saturn (Shani) is the planet of karma, discipline, and life lessons. Its placement in your chart shows where you'll face challenges that lead to mastery. Saturn in the 10th house creates a powerful career drive but demands hard work. Saturn in the 7th often delays marriage but brings a stable, committed partner. What house is Saturn in your birth chart?",
};

export default function ChatPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getAIResponse = (q: string): string => {
    const lower = q.toLowerCase();
    if (lower.includes("marriage") || lower.includes("married") || lower.includes("wedding")) return aiResponses.marriage;
    if (lower.includes("career") || lower.includes("job") || lower.includes("work")) return aiResponses.career;
    if (lower.includes("saturn") || lower.includes("shani")) return aiResponses.saturn;
    return aiResponses.default;
  };

  const sendMessage = (text?: string) => {
    const msgText = text || input.trim();
    if (!msgText) return;

    const userMsg = {
      id: messages.length + 1,
      role: "user",
      content: msgText,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg = {
        id: messages.length + 2,
        role: "ai",
        content: getAIResponse(msgText),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-navy-900 pt-16 flex flex-col">
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full px-4 py-6">
        {/* Header */}
        <div className="glass-card rounded-2xl p-4 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-purple-600 flex items-center justify-center text-white text-lg">
              🤖
            </div>
            <div>
              <h1 className="text-cream-100 font-bold">AstroVedika AI</h1>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-xs">Online • Powered by Vedic AI</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMessages(initialMessages)}
              className="text-cream-200/50 hover:text-cream-200 transition-colors p-2"
              title="Reset chat"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <Link href="/astrologers" className="btn-gold px-4 py-2 rounded-xl text-xs hidden sm:block">
              Talk to Human →
            </Link>
          </div>
        </div>

        {/* Suggested questions */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {suggestedQuestions.map((q) => (
            <button
              key={q}
              onClick={() => sendMessage(q)}
              className="flex-shrink-0 text-xs bg-purple-800/40 border border-purple-700/30 text-cream-200/70 hover:text-gold-400 hover:border-gold-500/30 px-3 py-2 rounded-full transition-all whitespace-nowrap"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div className="flex-1 glass-card rounded-2xl p-4 overflow-y-auto mb-4 space-y-4" style={{ minHeight: "400px", maxHeight: "calc(100vh - 380px)" }}>
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center text-sm ${
                msg.role === "ai"
                  ? "bg-gradient-to-br from-gold-500 to-purple-600 text-white"
                  : "bg-purple-700 text-cream-100"
              }`}>
                {msg.role === "ai" ? "🤖" : <User className="w-4 h-4" />}
              </div>
              <div className={`max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col`}>
                <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === "ai"
                    ? "bg-purple-900/60 text-cream-200/90 rounded-tl-sm"
                    : "bg-gold-500/20 border border-gold-500/30 text-cream-100 rounded-tr-sm"
                }`}>
                  {msg.content}
                </div>
                <span className="text-cream-200/30 text-xs mt-1">{msg.time}</span>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-gold-500 to-purple-600 flex items-center justify-center text-sm">🤖</div>
              <div className="bg-purple-900/60 rounded-2xl rounded-tl-sm px-4 py-3">
                <div className="flex gap-1">
                  {[0, 0.2, 0.4].map((delay) => (
                    <div key={delay} className="w-2 h-2 rounded-full bg-gold-400 animate-bounce" style={{ animationDelay: `${delay}s` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="glass-card rounded-2xl p-3 flex gap-2 items-end">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            placeholder="Ask about your Kundli, planetary transits, compatibility..."
            rows={2}
            className="flex-1 bg-transparent text-cream-100 text-sm resize-none focus:outline-none placeholder:text-cream-200/30 leading-relaxed"
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim()}
            className="btn-gold p-3 rounded-xl disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-center text-cream-200/30 text-xs mt-2">
          AI responses are for guidance only. For accurate predictions, consult a{" "}
          <Link href="/astrologers" className="text-gold-500 hover:text-gold-400">verified human astrologer</Link>.
        </p>
      </div>
    </div>
  );
}
