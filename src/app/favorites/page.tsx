"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import WallpaperCard, { WallpaperItem } from "@/components/WallpaperCard";

export default function FavoritesPage() {
  const [items, setItems] = useState<WallpaperItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [needAuth, setNeedAuth] = useState(false);

  useEffect(() => {
    fetch("/api/favorites").then(async (r) => {
      const d = await r.json();
      if (!r.ok) setNeedAuth(true);
      setItems(d.wallpapers || []);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="min-h-[50vh] grid place-items-center text-5xl animate-bounce-soft">💖</div>;
  if (needAuth) return (
    <div className="max-w-md mx-auto px-4 py-20 text-center">
      <p className="text-6xl animate-floaty">💕</p>
      <h1 className="font-display font-extrabold text-3xl text-pink-600 mt-4">Sign in to see favorites</h1>
      <p className="text-pink-500 font-semibold mt-2">Your saved cute wallpapers live here!</p>
      <Link href="/login" className="inline-block mt-6 px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold shadow-lg shadow-pink-300">Sign In 💖</Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center">
        <span className="inline-grid place-items-center w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 text-white shadow-xl shadow-pink-300 animate-heartbeat"><Heart className="w-8 h-8 fill-white" /></span>
        <h1 className="font-display font-extrabold text-4xl text-pink-600 mt-4">My Favorite Wallpapers 💖</h1>
        <p className="text-pink-500 font-semibold mt-2">{items.length} saved cuties • Tap ❤️ on any wallpaper to save it here</p>
      </div>
      {items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-[32px] border-2 border-dashed border-pink-200 mt-8">
          <p className="text-6xl animate-floaty">🥺</p>
          <p className="font-display font-extrabold text-2xl text-pink-600 mt-4">No favorites yet!</p>
          <p className="text-pink-500 font-semibold mt-2">Go find some cute wallpapers to love 💕</p>
          <Link href="/" className="inline-block mt-6 px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold shadow-lg shadow-pink-300">Browse Gallery</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 mt-8">
          {items.map((w) => <WallpaperCard key={w.id} w={w} onFavorite={(u) => setItems((p) => p.filter((x) => x.id !== u.id))} />)}
        </div>
      )}
    </div>
  );
}
