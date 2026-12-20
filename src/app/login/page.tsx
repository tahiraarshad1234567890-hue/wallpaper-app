"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, Heart } from "lucide-react";

function LoginInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requested = searchParams.get("next") || "/";
  const next = requested.startsWith("/") && !requested.startsWith("//") && !requested.startsWith("/\\") ? requested : "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handle(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setError(data.error || "Could not sign in"); return; }
    router.push(next);
    router.refresh();
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="text-center">
        <span className="inline-grid place-items-center w-20 h-20 rounded-[28px] bg-gradient-to-br from-pink-400 to-rose-500 text-4xl shadow-2xl shadow-pink-300 animate-floaty">🎀</span>
        <h1 className="font-display font-extrabold text-4xl text-pink-600 mt-5">Welcome Back 💖</h1>
        <p className="text-pink-500 font-semibold mt-2">Sign in to save favorites & create wallpapers!</p>
      </div>
      <form onSubmit={handle} className="bg-white rounded-[32px] border-2 border-pink-100 shadow-xl shadow-pink-100 p-7 mt-8 space-y-4 animate-pop">
        {error && <div className="bg-rose-50 border-2 border-rose-200 text-rose-600 font-bold text-sm rounded-2xl px-4 py-3">{error}</div>}
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-pink-50 border-2 border-pink-100 font-semibold text-pink-800 placeholder:text-pink-300 transition" />
        </div>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-pink-50 border-2 border-pink-100 font-semibold text-pink-800 placeholder:text-pink-300 transition" />
        </div>
        <button type="submit" disabled={loading} className="w-full py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-display font-extrabold text-lg shadow-xl shadow-pink-300 hover:scale-[1.02] active:scale-95 transition disabled:opacity-60 flex items-center justify-center gap-2">
          <Heart className="w-5 h-5 fill-white" /> {loading ? "Signing in..." : "Sign In 💖"}
        </button>
        <p className="text-center text-sm font-semibold text-pink-500">New to MIMI POP? <Link href="/register" className="text-pink-600 font-extrabold underline underline-offset-4">Create free account</Link></p>
      </form>
      <div className="bg-pink-50 border-2 border-dashed border-pink-200 rounded-3xl p-4 mt-5 text-center text-sm font-semibold text-pink-500">
        💡 Demo tip: create an account with any email — it takes 10 seconds!
      </div>
    </div>
  );
}

export default function LoginPage() {
  return <Suspense fallback={<div className="min-h-[50vh] grid place-items-center text-5xl animate-bounce-soft">🎀</div>}><LoginInner /></Suspense>;
}
