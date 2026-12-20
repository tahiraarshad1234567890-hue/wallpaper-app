"use client";
import { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, Sparkles, Heart, Download, Image as ImageIcon, Shuffle, TrendingUp, Clock, ArrowDownAZ, LayoutGrid, PlusCircle, Crown } from "lucide-react";
import WallpaperCard, { WallpaperItem } from "@/components/WallpaperCard";
import { CATEGORIES } from "@/lib/seed-data";

function HomeInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get("category") || "All";
  const [wallpapers, setWallpapers] = useState<WallpaperItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("popular");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<WallpaperItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [surprise, setSurprise] = useState<WallpaperItem | null>(null);

  async function load() {
    setLoading(true);
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (category !== "All") params.set("category", category);
    params.set("sort", sort);
    if (featuredOnly) params.set("featured", "1");
    const res = await fetch(`/api/wallpapers?${params.toString()}`);
    const data = await res.json();
    setWallpapers(data.wallpapers || []);
    setLoading(false);
  }

  useEffect(() => { load(); }, [category, sort, featuredOnly]);
  useEffect(() => {
    const t = setTimeout(load, 400);
    return () => clearTimeout(t);
  }, [q]);

  useEffect(() => {
    const c = searchParams.get("category");
    if (c) setCategory(c);
  }, [searchParams]);

  const stats = useMemo(() => ({
    total: wallpapers.length,
    likes: wallpapers.reduce((a, b) => a + (b.likes || 0), 0),
    downloads: wallpapers.reduce((a, b) => a + (b.downloads || 0), 0),
  }), [wallpapers]);

  const heroPicks = useMemo(() => wallpapers.filter((w) => w.featured).slice(0, 4), [wallpapers]);
  const displayHero = heroPicks.length >= 2 ? heroPicks : wallpapers.slice(0, 4);

  function randomSurprise() {
    if (!wallpapers.length) return;
    const pick = wallpapers[Math.floor(Math.random() * wallpapers.length)];
    setSurprise(pick);
    router.push(`/wallpaper/${pick.id}`);
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await fetch(`/api/wallpapers/${deleteTarget.id}`, { method: "DELETE" });
    if (res.ok) {
      setWallpapers((prev) => prev.filter((w) => w.id !== deleteTarget.id));
      setDeleteTarget(null);
    } else {
      const d = await res.json().catch(() => ({}));
      alert(d.error || "Could not delete");
    }
    setDeleting(false);
  }

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-pink-300/40 animate-blob blur-2xl" />
        <div className="absolute top-10 -right-16 w-80 h-80 bg-rose-300/40 animate-blob blur-2xl" style={{ animationDelay: "-4s" }} />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-fuchsia-200/40 animate-blob blur-2xl" style={{ animationDelay: "-7s" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-8 sm:pt-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="animate-pop">
              <span className="inline-flex items-center gap-2 bg-white border-2 border-pink-200 rounded-full px-4 py-1.5 text-xs font-extrabold text-pink-600 shadow-sm">
                <Sparkles className="w-4 h-4 animate-sparkle" /> 120+ CUTE WALLPAPERS • NEW EVERY DAY
              </span>
              <span className="inline-flex sm:hidden items-center gap-1.5 bg-pink-500 text-white rounded-full px-3 py-1.5 text-[11px] font-extrabold shadow ml-2">📱 Phone Friendly!</span>
              <h1 className="font-display font-extrabold leading-[0.95] mt-5 text-[clamp(2.6rem,6vw,4.5rem)]">
                <span className="text-pink-600">Cute Pink</span><br />
                <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 bg-clip-text text-transparent animate-gradient">Wallpapers</span><br />
                <span className="text-pink-600">for Girls 💖</span>
              </h1>
              <p className="mt-4 text-pink-600/80 font-semibold text-base sm:text-lg max-w-lg">
                Hello Kitty 🎀, cartoon Barbie 💖, lip gloss 💄, cute cats 🐱, pandas 🐼, puppies 🐶, frogs 🐸, hamsters 🐹, bears 🧸, ducklings 🐥, strawberry 🍓 & more — all in one sparkly place. Save favorites, download & create your own!
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-7">
                <a href="#gallery" className="px-7 py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold shadow-xl shadow-pink-300 hover:scale-105 active:scale-95 transition flex items-center justify-center gap-2 min-h-[52px]">
                  <LayoutGrid className="w-5 h-5" /> Browse Wallpapers
                </a>
                <button onClick={randomSurprise} className="px-7 py-4 rounded-full bg-white border-2 border-pink-300 text-pink-600 font-extrabold shadow-lg shadow-pink-100 hover:scale-105 active:scale-95 transition flex items-center justify-center gap-2 min-h-[52px]">
                  <Shuffle className="w-5 h-5 animate-wiggle" /> Surprise Me ✨
                </button>
                <a href="/create" className="px-7 py-4 rounded-full bg-pink-100 text-pink-700 font-extrabold hover:bg-pink-200 hover:scale-105 active:scale-95 transition flex items-center justify-center gap-2 min-h-[52px]">
                  <PlusCircle className="w-5 h-5" /> Create Yours
                </a>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-8 max-w-md">
                {[
                  { icon: ImageIcon, label: "Wallpapers", value: stats.total || 120 },
                  { icon: Heart, label: "Total Likes", value: stats.likes.toLocaleString() },
                  { icon: Download, label: "Downloads", value: stats.downloads.toLocaleString() },
                ].map((s) => (
                  <div key={s.label} className="bg-white/80 backdrop-blur border-2 border-pink-100 rounded-3xl p-3.5 text-center shadow-sm hover:scale-105 transition">
                    <s.icon className="w-5 h-5 mx-auto text-pink-500" />
                    <p className="font-display font-extrabold text-xl text-pink-600 mt-1">{s.value}</p>
                    <p className="text-[11px] font-bold text-pink-400 uppercase tracking-wide">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {displayHero.slice(0, 4).map((w, i) => (
                  <a key={w.id} href={`/wallpaper/${w.id}`} className={`relative rounded-[24px] sm:rounded-[28px] overflow-hidden border-4 border-white shadow-2xl shadow-pink-300/50 hover:scale-[1.04] hover:rotate-1 transition duration-500 ${i % 2 === 1 ? "mt-6 sm:mt-8 animate-floaty" : "animate-floaty"}`} style={{ animationDelay: `${i * 0.6}s` }}>
                    <img src={w.imageUrl} alt={w.title} className="w-full aspect-[3/4] object-cover" loading="lazy" />
                    <span className="absolute bottom-2.5 left-2.5 bg-white/90 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-extrabold text-pink-600 shadow max-w-[90%] truncate">{w.emoji} {w.title}</span>
                  </a>
                ))}
              </div>
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-4xl animate-wiggle">🎀</span>
              <span className="absolute -bottom-4 right-8 text-4xl animate-bounce-soft">💖</span>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="relative bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 py-3 overflow-hidden -rotate-1 scale-[1.02] shadow-lg shadow-pink-300">
          <div className="flex whitespace-nowrap animate-marquee gap-0 w-max">
            {[0, 1].map((n) => (
              <span key={n} className="flex items-center gap-6 pr-6 text-white font-display font-bold text-sm tracking-wide">
                {["HELLO KITTY 🎀", "CARTOON BARBIE 💖", "LIP GLOSS 💄", "CUTE CATS 🐱", "PANDAS 🐼", "PUPPIES 🐶", "FROGS 🐸", "HAMSTERS 🐹", "BEARS 🧸", "DUCKLINGS 🐥", "STRAWBERRY 🍓", "BUNNY 🐰", "PASTEL DREAMS ☁️"].map((t) => <span key={t} className="flex items-center gap-6">{t} <span className="text-pink-200">✦</span></span>)}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h2 className="font-display font-extrabold text-3xl text-pink-600 flex items-center gap-2"><Sparkles className="w-7 h-7 animate-sparkle" /> Pick Your Vibe</h2>
            <p className="text-pink-500 font-semibold mt-1">Tap a category to filter the cutest wallpapers</p>
          </div>
          <button onClick={() => { setCategory("All"); setFeaturedOnly(false); setQ(""); }} className="px-5 py-2.5 rounded-full bg-white border-2 border-pink-200 text-pink-600 font-bold text-sm hover:bg-pink-500 hover:text-white transition">Reset Filters</button>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar py-5 -mx-4 px-4 sm:mx-0 sm:px-0">
          <button onClick={() => setCategory("All")} className={`shrink-0 flex items-center gap-2 px-5 py-3 rounded-3xl border-2 font-extrabold transition hover:scale-105 ${category === "All" ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white border-pink-500 shadow-lg shadow-pink-300" : "bg-white border-pink-200 text-pink-600"}`}>
            <span className="text-xl">✨</span> All Cute
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.name} onClick={() => setCategory(c.name)} className={`shrink-0 flex items-center gap-2 px-5 py-3 rounded-3xl border-2 font-extrabold transition hover:scale-105 ${category === c.name ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white border-pink-500 shadow-lg shadow-pink-300" : "bg-white border-pink-200 text-pink-600"}`}>
              <span className="text-xl">{c.emoji}</span> {c.name}
            </button>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 mt-4">
        <div className="bg-white/80 backdrop-blur border-2 border-pink-100 rounded-[28px] p-3 sm:p-5 shadow-lg shadow-pink-100 flex flex-col lg:flex-row gap-3 lg:items-center sticky top-[64px] sm:top-[76px] z-30">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search cute wallpapers... try 'kitty', 'barbie', 'gloss' 💖" className="w-full pl-12 pr-4 py-3.5 rounded-full bg-pink-50 border-2 border-pink-100 font-semibold text-pink-800 placeholder:text-pink-300 transition" />
          </div>
          <div className="flex gap-2 flex-wrap">
            <button onClick={() => setFeaturedOnly(!featuredOnly)} className={`flex items-center gap-1.5 px-4 py-3 rounded-full font-bold text-sm border-2 transition ${featuredOnly ? "bg-amber-400 border-amber-400 text-white shadow-lg shadow-amber-200" : "bg-white border-pink-200 text-pink-600 hover:bg-amber-50"}`}>
              <Crown className="w-4 h-4" /> Featured
            </button>
            <div className="relative">
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="appearance-none pl-4 pr-10 py-3 rounded-full bg-pink-50 border-2 border-pink-100 font-bold text-sm text-pink-700 cursor-pointer">
                <option value="popular">🔥 Most Loved</option>
                <option value="downloads">⬇️ Most Downloaded</option>
                <option value="newest">🆕 Newest</option>
                <option value="az">🔤 A to Z</option>
              </select>
              <ArrowDownAZ className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-8 mb-4">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-pink-600">
            {category === "All" ? "All Wallpapers" : `${category} Wallpapers`} <span className="text-base align-middle bg-pink-500 text-white px-3 py-1 rounded-full ml-2">{wallpapers.length} cute</span>
          </h2>
          <p className="hidden sm:flex items-center gap-1.5 text-sm font-bold text-pink-400"><TrendingUp className="w-4 h-4" /> Sorted by {sort === "popular" ? "love" : sort}</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-[28px] bg-pink-100 animate-pulse aspect-[3/4] grid place-items-center text-4xl">🎀</div>
            ))}
          </div>
        ) : wallpapers.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[32px] border-2 border-dashed border-pink-200">
            <p className="text-6xl animate-floaty">🥺</p>
            <p className="font-display font-extrabold text-2xl text-pink-600 mt-4">No cute wallpapers found!</p>
            <p className="text-pink-500 font-semibold mt-2">Try another search or category — or create your own! 💖</p>
            <a href="/create" className="inline-flex mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold shadow-lg shadow-pink-300 hover:scale-105 transition">Create a Wallpaper</a>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {wallpapers.map((w) => (
              <WallpaperCard key={w.id} w={w} onFavorite={(updated) => setWallpapers((prev) => prev.map((x) => (x.id === updated.id ? updated : x)))} onDelete={(w) => setDeleteTarget(w)} />
            ))}
          </div>
        )}
      </section>

      {/* PHOTO STUDIO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-14">
        <a href="/studio" className="group flex flex-col sm:flex-row items-center gap-5 bg-white border-2 border-pink-200 rounded-[32px] p-6 sm:p-8 shadow-lg shadow-pink-100 hover:border-pink-400 transition">
          <span className="grid place-items-center w-16 h-16 shrink-0 rounded-3xl bg-gradient-to-br from-pink-400 to-rose-500 text-3xl shadow-lg shadow-pink-300 animate-floaty" aria-hidden="true">📸</span>
          <span className="flex-1 text-center sm:text-left">
            <span className="block font-display font-extrabold text-2xl text-pink-600">New: Photo Studio</span>
            <span className="block text-pink-500 font-semibold mt-1">Add your own photo, fix the crop and colours, then bring it to life with hearts, sparkles and gentle motion. Your photos stay private.</span>
          </span>
          <span className="px-6 min-h-[48px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold shadow-lg shadow-pink-300 group-hover:scale-105 transition flex items-center">Open Photo Studio</span>
        </a>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 p-8 sm:p-12 text-center shadow-2xl shadow-pink-300 animate-gradient">
          <span className="absolute top-4 left-6 text-4xl animate-wiggle">🎀</span>
          <span className="absolute bottom-4 right-6 text-4xl animate-bounce-soft">💖</span>
          <span className="absolute top-6 right-10 text-3xl animate-sparkle">✨</span>
          <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white">Made your own cute wallpaper?</h3>
          <p className="text-pink-100 font-semibold mt-3 max-w-xl mx-auto">Share your Hello Kitty, cartoon Barbie, lip gloss or cute animal creation with everyone! Create, edit and delete anytime in your collection.</p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 mt-7">
            <a href="/create" className="px-7 py-4 rounded-full bg-white text-pink-600 font-extrabold shadow-xl hover:scale-105 active:scale-95 transition flex items-center justify-center gap-2 min-h-[52px]"><PlusCircle className="w-5 h-5" /> Create Wallpaper</a>
            <a href="/register" className="px-7 py-4 rounded-full bg-pink-900/30 border-2 border-white/50 text-white font-extrabold hover:bg-pink-900/50 hover:scale-105 transition min-h-[52px] flex items-center justify-center">Join MIMI POP Free</a>
          </div>
        </div>
      </section>

      {deleteTarget && (
        <div className="fixed inset-0 z-[60] bg-pink-900/50 backdrop-blur-sm grid place-items-center p-4" onClick={() => setDeleteTarget(null)}>
          <div className="bg-white rounded-[28px] p-7 max-w-sm w-full text-center shadow-2xl animate-pop" onClick={(e) => e.stopPropagation()}>
            <p className="text-5xl">🗑️</p>
            <h4 className="font-display font-extrabold text-xl text-pink-700 mt-3">Delete “{deleteTarget.title}”?</h4>
            <p className="text-sm text-pink-500 font-semibold mt-2">This cute wallpaper will be gone forever. Are you sure?</p>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setDeleteTarget(null)} className="flex-1 py-3 rounded-full bg-pink-50 border-2 border-pink-200 font-bold text-pink-600">Keep it 💖</button>
              <button onClick={confirmDelete} disabled={deleting} className="flex-1 py-3 rounded-full bg-rose-500 text-white font-bold shadow-lg shadow-rose-300 disabled:opacity-60">{deleting ? "Deleting..." : "Yes, Delete"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen grid place-items-center text-5xl animate-bounce-soft">🎀</div>}>
      <HomeInner />
    </Suspense>
  );
}
