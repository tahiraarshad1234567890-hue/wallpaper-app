"use client";
import Link from "next/link";
import { useState } from "react";
import { Heart, Download, Eye, Pencil, Trash2 } from "lucide-react";

export type WallpaperItem = {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  gradient: string;
  emoji: string;
  likes: number;
  downloads: number;
  featured: boolean;
  createdBy: number | null;
  createdAt: string;
  isFavorite?: boolean;
  isMine?: boolean;
};

export default function WallpaperCard({ w, onFavorite, onDelete, showActions }: { w: WallpaperItem; onFavorite?: (w: WallpaperItem) => void; onDelete?: (w: WallpaperItem) => void; showActions?: boolean }) {
  const [imgError, setImgError] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleFav(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/wallpapers/${w.id}/favorite`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Please sign in to save favorites 💖");
        window.location.href = "/login";
        return;
      }
      if (onFavorite) onFavorite({ ...w, isFavorite: data.isFavorite, likes: data.isFavorite ? w.likes + 1 : Math.max(0, w.likes - 1) });
    } finally { setBusy(false); }
  }

  async function handleDownload(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    try {
      const res = await fetch(`/api/wallpapers/${w.id}/download`, { method: "POST" });
      const data = await res.json();
      if (res.ok && data.imageUrl) window.open(data.imageUrl, "_blank");
    } catch {}
  }

  return (
    <div className="cute-card group relative bg-white rounded-[28px] overflow-hidden border-2 border-pink-100 shadow-[0_10px_35px_rgba(236,72,153,0.14)] hover:shadow-[0_20px_45px_rgba(236,72,153,0.28)] hover:border-pink-300 animate-pop">
      <Link href={`/wallpaper/${w.id}`} className="block">
        <div className={`relative aspect-[3/4] overflow-hidden bg-gradient-to-br ${w.gradient}`}>
          {!imgError ? (
            <img src={w.imageUrl} alt={w.title} loading="lazy" onError={() => setImgError(true)} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700" />
          ) : (
            <div className="absolute inset-0 grid place-items-center text-7xl">{w.emoji}</div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-pink-900/50 via-transparent to-transparent opacity-80" />
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[11px] font-extrabold text-pink-600 shadow">{w.emoji} {w.category}</span>
          {w.featured && <span className="absolute top-3 right-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-2.5 py-1 rounded-full text-[11px] font-extrabold shadow animate-bounce-soft">⭐ Featured</span>}
          <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <span className="text-white font-display font-bold text-lg leading-tight drop-shadow line-clamp-1">{w.title}</span>
            <span className="w-9 h-9 shrink-0 grid place-items-center rounded-full bg-white text-pink-500 shadow-lg group-hover:scale-110 transition"><Eye className="w-4 h-4" /></span>
          </span>
        </div>
      </Link>
      <div className="p-3.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs font-bold text-pink-500">
          <span className="flex items-center gap-1"><Heart className={`w-4 h-4 ${w.isFavorite ? "fill-rose-500 text-rose-500" : ""}`} /> {w.likes}</span>
          <span className="flex items-center gap-1"><Download className="w-4 h-4" /> {w.downloads}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {(showActions || w.isMine) && (
            <>
              <Link href={`/edit/${w.id}`} onClick={(e) => e.stopPropagation()} className="w-9 h-9 grid place-items-center rounded-full bg-pink-50 text-pink-600 hover:bg-pink-500 hover:text-white transition" title="Edit"><Pencil className="w-4 h-4" /></Link>
              <button onClick={(e) => { e.preventDefault(); onDelete?.(w); }} className="w-9 h-9 grid place-items-center rounded-full bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white transition" title="Delete"><Trash2 className="w-4 h-4" /></button>
            </>
          )}
          <button onClick={handleDownload} className="w-9 h-9 grid place-items-center rounded-full bg-pink-50 text-pink-600 hover:bg-pink-500 hover:text-white transition" title="Download"><Download className="w-4 h-4" /></button>
          <button onClick={handleFav} className={`w-9 h-9 grid place-items-center rounded-full transition ${w.isFavorite ? "bg-rose-500 text-white scale-110" : "bg-pink-50 text-pink-600 hover:bg-rose-500 hover:text-white"}`} title="Favorite">
            <Heart className={`w-4 h-4 ${w.isFavorite ? "fill-white animate-heartbeat" : ""}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
