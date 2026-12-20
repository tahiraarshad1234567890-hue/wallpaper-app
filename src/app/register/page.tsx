"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, User, Sparkles } from "lucide-react";

const AVATARS = ["🎀", "💖", "🌸", "🐱", "🐼", "🐶", "🐸", "🐹", "🧸", "🐥", "🍓", "🐰", "🦋", "💄", "🧁", "✨"];

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatarEmoji, setAvatarEmoji] = useState("🎀");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handle(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, password, avatarEmoji }) });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setError(data.error || "Could not create account"); return; }
    router.push("/");
    router.refresh();
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="text-center">
        <span className="inline-grid place-items-center w-20 h-20 rounded-[28px] bg-gradient-to-br from-pink-400 to-rose-500 text-4xl shadow-2xl shadow-pink-300 animate-wiggle">💖</span>
        <h1 className="font-display font-extrabold text-4xl text-pink-600 mt-5">Join MIMI POP ✨</h1>
        <p className="text-pink-500 font-semibold mt-2">Create your free cute account in seconds!</p>
      </div>
      <form onSubmit={handle} className="bg-white rounded-[32px] border-2 border-pink-100 shadow-xl shadow-pink-100 p-7 mt-8 space-y-4 animate-pop">
        {error && <div className="bg-rose-50 border-2 border-rose-200 text-rose-600 font-bold text-sm rounded-2xl px-4 py-3">{error}</div>}
        <div>
          <label className="font-display font-bold text-pink-700 text-sm flex items-center gap-1.5"><Sparkles className="w-4 h-4" /> Pick your cute avatar</label>
          <div className="flex flex-wrap gap-2 mt-2">
            {AVATARS.map((a) => (
              <button type="button" key={a} onClick={() => setAvatarEmoji(a)} className={`w-11 h-11 grid place-items-center rounded-2xl text-2xl border-2 transition hover:scale-110 ${avatarEmoji === a ? "bg-pink-500 border-pink-500 scale-110 shadow-lg shadow-pink-300" : "bg-pink-50 border-pink-100"}`}>{a}</button>
            ))}
          </div>
        </div>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your cute name" className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-pink-50 border-2 border-pink-100 font-semibold text-pink-800 placeholder:text-pink-300 transition" />
        </div>
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-pink-50 border-2 border-pink-100 font-semibold text-pink-800 placeholder:text-pink-300 transition" />
        </div>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
          <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (6+ characters)" className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-pink-50 border-2 border-pink-100 font-semibold text-pink-800 placeholder:text-pink-300 transition" />
        </div>
        <button type="submit" disabled={loading} className="w-full py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-display font-extrabold text-lg shadow-xl shadow-pink-300 hover:scale-[1.02] active:scale-95 transition disabled:opacity-60">
          {loading ? "Creating..." : "Create My Account 💖"}
        </button>
        <p className="text-center text-sm font-semibold text-pink-500">Already have an account? <Link href="/login" className="text-pink-600 font-extrabold underline underline-offset-4">Sign in</Link></p>
      </form>
      <p className="text-center text-xs font-semibold text-pink-400 mt-5">By joining you can save favorites, download & create your own wallpapers 🎀</p>
    </div>
  );
}
