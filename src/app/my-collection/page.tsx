"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Camera, FolderHeart, Lock, PlusCircle, Download, Heart, Image as ImageIcon } from "lucide-react";
import WallpaperCard, { WallpaperItem } from "@/components/WallpaperCard";
import AnimatedPhoto from "@/components/AnimatedPhoto";
import type { PhotoItem } from "@/lib/photo-settings";

export default function MyCollectionPage() {
  const [mine, setMine] = useState<WallpaperItem[]>([]);
  const [downloaded, setDownloaded] = useState<WallpaperItem[]>([]);
  const [stats, setStats] = useState({ created: 0, downloaded: 0, totalLikes: 0, totalDownloads: 0 });
  const [loading, setLoading] = useState(true);
  const [needAuth, setNeedAuth] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [deleteTarget, setDeleteTarget] = useState<WallpaperItem | null>(null);
  const [photos, setPhotos] = useState<PhotoItem[]>([]);

  async function load() {
    const r = await fetch("/api/my-wallpapers");
    const d = await r.json();
    if (!r.ok) { setNeedAuth(true); setLoading(false); return; }
    setMine(d.wallpapers || []);
    fetch("/api/photos").then((pr) => (pr.ok ? pr.json() : { photos: [] })).then((pd) => setPhotos(pd.photos || [])).catch(() => {});
    setDownloaded(d.downloaded || []);
    setStats(d.stats || stats);
    setUser(d.user);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function confirmDelete() {
    if (!deleteTarget) return;
    const res = await fetch(`/api/wallpapers/${deleteTarget.id}`, { method: "DELETE" });
    if (res.ok) { setMine((p) => p.filter((x) => x.id !== deleteTarget.id)); setDeleteTarget(null); load(); }
    else { const d = await res.json().catch(() => ({})); alert(d.error || "Could not delete"); }
  }

  if (loading) return <div className="min-h-[50vh] grid place-items-center text-5xl animate-bounce-soft">🎀</div>;
  if (needAuth) return (
    <div className="max-w-md mx-auto px-4 py-20 text-center">
      <p className="text-6xl animate-floaty">🎀</p>
      <h1 className="font-display font-extrabold text-3xl text-pink-600 mt-4">Sign in to see your collection</h1>
      <p className="text-pink-500 font-semibold mt-2">Create, edit & manage your own cute wallpapers!</p>
      <Link href="/login" className="inline-block mt-6 px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold shadow-lg shadow-pink-300">Sign In 💖</Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="w-16 h-16 grid place-items-center rounded-3xl bg-gradient-to-br from-pink-400 to-rose-500 text-3xl shadow-xl shadow-pink-300 animate-floaty">{user?.avatarEmoji || "🎀"}</span>
          <div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-pink-600">Hi, {user?.name} 💖</h1>
            <p className="text-pink-500 font-semibold">{user?.email}</p>
          </div>
        </div>
        <Link href="/create" className="px-6 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold shadow-xl shadow-pink-300 hover:scale-105 transition flex items-center gap-2"><PlusCircle className="w-5 h-5" /> Create Wallpaper</Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-8">
        {[
          { icon: ImageIcon, label: "Created", value: stats.created },
          { icon: Download, label: "Downloaded", value: stats.downloaded },
          { icon: Heart, label: "Likes Received", value: stats.totalLikes },
          { icon: Download, label: "Downloads Received", value: stats.totalDownloads },
        ].map((s) => (
          <div key={s.label} className="bg-white border-2 border-pink-100 rounded-3xl p-5 text-center shadow-sm hover:scale-[1.03] transition">
            <s.icon className="w-6 h-6 mx-auto text-pink-500" />
            <p className="font-display font-extrabold text-2xl text-pink-600 mt-1">{s.value}</p>
            <p className="text-[11px] font-bold text-pink-400 uppercase tracking-wide">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3 mt-12">
        <div>
          <h2 className="font-display font-extrabold text-2xl text-pink-600 flex items-center gap-2"><Camera className="w-6 h-6" /> My Photos <span className="text-sm bg-pink-500 text-white px-3 py-1 rounded-full">{photos.length}</span></h2>
          <p className="flex items-center gap-1.5 text-sm font-semibold text-pink-500 mt-1"><Lock className="w-4 h-4" /> Private. Only you can see these.</p>
        </div>
        <Link href="/studio" className="px-5 min-h-[44px] rounded-full bg-white border-2 border-pink-300 text-pink-600 font-bold text-sm flex items-center gap-2 hover:bg-pink-50 transition"><Camera className="w-4 h-4" /> Add a photo</Link>
      </div>
      {photos.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-[32px] border-2 border-dashed border-pink-200 mt-4">
          <p className="text-5xl animate-floaty" aria-hidden="true">📸</p>
          <p className="font-display font-bold text-xl text-pink-600 mt-3">No photos yet</p>
          <p className="text-pink-500 font-semibold text-sm mt-1 px-4">Add your own photo, adjust it and bring it to life with hearts and sparkles.</p>
          <Link href="/studio" className="inline-flex items-center mt-5 px-6 min-h-[48px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold shadow-lg shadow-pink-300">Open Photo Studio</Link>
        </div>
      ) : (
        <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-7 sm:gap-x-6 mt-7">
          {photos.map((p) => (
            <li key={p.id}>
              <Link href={`/photo/${p.id}`} className="block group">
                <AnimatedPhoto src={`/api/photos/${p.id}/image`} settings={p.settings} width={p.width} height={p.height} title={p.title} size="sm" />
                <span className="block text-center font-display font-bold text-pink-700 mt-3 truncate group-hover:text-pink-500">{p.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <h2 className="font-display font-extrabold text-2xl text-pink-600 mt-12 flex items-center gap-2"><FolderHeart className="w-6 h-6" /> My Created Wallpapers <span className="text-sm bg-pink-500 text-white px-3 py-1 rounded-full">{mine.length}</span></h2>
      {mine.length === 0 ? (
        <div className="text-center py-14 bg-white rounded-[32px] border-2 border-dashed border-pink-200 mt-4">
          <p className="text-5xl animate-floaty">🎨</p>
          <p className="font-display font-bold text-xl text-pink-600 mt-3">You haven&apos;t created any yet!</p>
          <p className="text-pink-500 font-semibold text-sm mt-1">Create your first cute wallpaper now 💖</p>
          <Link href="/create" className="inline-block mt-5 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold shadow-lg shadow-pink-300">Create Wallpaper</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 mt-5">
          {mine.map((w) => <WallpaperCard key={w.id} w={w} showActions onDelete={(x) => setDeleteTarget(x)} onFavorite={(u) => setMine((p) => p.map((x) => x.id === u.id ? u : x))} />)}
        </div>
      )}

      <h2 className="font-display font-extrabold text-2xl text-pink-600 mt-12 flex items-center gap-2"><Download className="w-6 h-6" /> My Downloads <span className="text-sm bg-pink-500 text-white px-3 py-1 rounded-full">{downloaded.length}</span></h2>
      {downloaded.length === 0 ? (
        <p className="text-pink-500 font-semibold mt-3 bg-white rounded-3xl border-2 border-dashed border-pink-200 p-6 text-center">No downloads yet — tap Download on any wallpaper! 💕</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 mt-5">
          {downloaded.map((w) => <WallpaperCard key={w.id} w={w} />)}
        </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-[60] bg-pink-900/50 backdrop-blur-sm grid place-items-center p-4" onClick={() => setDeleteTarget(null)}>
          <div className="bg-white rounded-[28px] p-7 max-w-sm w-full text-center shadow-2xl animate-pop" onClick={(e) => e.stopPropagation()}>
            <p className="text-5xl">🗑️</p>
            <h4 className="font-display font-extrabold text-xl text-pink-700 mt-3">Delete “{deleteTarget.title}”?</h4>
            <p className="text-sm text-pink-500 font-semibold mt-2">This cute wallpaper will be gone forever.</p>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setDeleteTarget(null)} className="flex-1 py-3 rounded-full bg-pink-50 border-2 border-pink-200 font-bold text-pink-600">Keep it</button>
              <button onClick={confirmDelete} className="flex-1 py-3 rounded-full bg-rose-500 text-white font-bold shadow-lg shadow-rose-300">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
