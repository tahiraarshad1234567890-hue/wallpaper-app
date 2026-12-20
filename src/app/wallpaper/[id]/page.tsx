"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Heart, Download, Share2, Pencil, Trash2, ArrowLeft, Sparkles, Check } from "lucide-react";
import { WallpaperItem } from "@/components/WallpaperCard";

export default function WallpaperDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [w, setW] = useState<WallpaperItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  async function load() {
    const res = await fetch(`/api/wallpapers/${id}`);
    const data = await res.json();
    if (res.ok) setW(data.wallpaper);
    setLoading(false);
  }
  useEffect(() => { load(); }, [id]);

  async function toggleFav() {
    if (!w) return;
    const res = await fetch(`/api/wallpapers/${w.id}/favorite`, { method: "POST" });
    const data = await res.json();
    if (!res.ok) { alert(data.error || "Please sign in 💖"); router.push("/login"); return; }
    setW({ ...w, isFavorite: data.isFavorite, likes: data.isFavorite ? w.likes + 1 : Math.max(0, w.likes - 1) });
  }

  async function download() {
    if (!w) return;
    const res = await fetch(`/api/wallpapers/${w.id}/download`, { method: "POST" });
    const data = await res.json();
    if (res.ok) {
      setW({ ...w, downloads: w.downloads + 1 });
      window.open(data.imageUrl, "_blank");
    }
  }

  async function share() {
    const url = window.location.href;
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  }

  async function del() {
    if (!w) return;
    const res = await fetch(`/api/wallpapers/${w.id}`, { method: "DELETE" });
    if (res.ok) router.push("/");
    else { const d = await res.json().catch(() => ({})); alert(d.error || "Could not delete"); }
  }

  if (loading) return <div className="min-h-[60vh] grid place-items-center"><p className="text-6xl animate-bounce-soft">🎀</p></div>;
  if (!w) return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <p className="text-6xl">🥺</p>
      <h1 className="font-display font-extrabold text-3xl text-pink-600 mt-4">Wallpaper not found</h1>
      <Link href="/" className="inline-block mt-6 px-6 py-3 rounded-full bg-pink-500 text-white font-bold">Back to Gallery</Link>
    </div>
  );

  const related = [] as WallpaperItem[];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <Link href="/" className="inline-flex items-center gap-2 text-pink-600 font-bold hover:gap-3 transition-all"><ArrowLeft className="w-5 h-5" /> Back to Gallery</Link>
      <div className="grid lg:grid-cols-2 gap-8 mt-6">
        <div className={`relative rounded-[36px] overflow-hidden border-4 border-white shadow-2xl shadow-pink-300 bg-gradient-to-br ${w.gradient} animate-pop`}>
          <img src={w.imageUrl} alt={w.title} className="w-full aspect-[3/4] object-cover" />
          <span className="absolute top-4 left-4 bg-white/90 px-4 py-1.5 rounded-full text-sm font-extrabold text-pink-600 shadow">{w.emoji} {w.category}</span>
          {w.featured && <span className="absolute top-4 right-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-3 py-1.5 rounded-full text-xs font-extrabold shadow animate-bounce-soft">⭐ Featured</span>}
        </div>
        <div className="animate-pop" style={{ animationDelay: "0.1s" }}>
          <span className="inline-flex items-center gap-1.5 bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-xs font-extrabold"><Sparkles className="w-3.5 h-3.5" /> {w.category}</span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-pink-700 mt-3 leading-tight">{w.emoji} {w.title}</h1>
          <p className="text-pink-600/80 font-semibold mt-4 text-base leading-relaxed">{w.description || "A super cute pink wallpaper made for girls who love all things kawaii! 💖"}</p>

          <div className="grid grid-cols-3 gap-3 mt-7">
            <div className="bg-white border-2 border-pink-100 rounded-3xl p-4 text-center"><Heart className={`w-6 h-6 mx-auto ${w.isFavorite ? "fill-rose-500 text-rose-500" : "text-pink-400"}`} /><p className="font-display font-extrabold text-xl text-pink-600 mt-1">{w.likes}</p><p className="text-[11px] font-bold text-pink-400 uppercase">Likes</p></div>
            <div className="bg-white border-2 border-pink-100 rounded-3xl p-4 text-center"><Download className="w-6 h-6 mx-auto text-pink-400" /><p className="font-display font-extrabold text-xl text-pink-600 mt-1">{w.downloads}</p><p className="text-[11px] font-bold text-pink-400 uppercase">Downloads</p></div>
            <div className="bg-white border-2 border-pink-100 rounded-3xl p-4 text-center"><span className="text-2xl block">{w.emoji}</span><p className="font-display font-extrabold text-xl text-pink-600 mt-1">{w.category}</p><p className="text-[11px] font-bold text-pink-400 uppercase">Category</p></div>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-7">
            <button onClick={download} className="flex-1 min-w-[150px] py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold shadow-xl shadow-pink-300 hover:scale-[1.03] active:scale-95 transition flex items-center justify-center gap-2 min-h-[54px]"><Download className="w-5 h-5" /> Download 📱</button>
            <button onClick={toggleFav} className={`flex-1 min-w-[130px] py-4 rounded-full font-extrabold border-2 transition flex items-center justify-center gap-2 hover:scale-[1.03] active:scale-95 min-h-[54px] ${w.isFavorite ? "bg-rose-500 border-rose-500 text-white shadow-xl shadow-rose-300" : "bg-white border-pink-300 text-pink-600"}`}>
              <Heart className={`w-5 h-5 ${w.isFavorite ? "fill-white animate-heartbeat" : ""}`} /> {w.isFavorite ? "Saved 💖" : "Save"}
            </button>
            <button onClick={share} className="w-full sm:w-14 h-14 grid place-items-center rounded-full bg-pink-100 text-pink-600 hover:bg-pink-200 transition min-h-[54px]" title="Copy link">
              {copied ? <Check className="w-5 h-5 text-green-500" /> : <Share2 className="w-5 h-5" />}
            </button>
          </div>
          {copied && <p className="text-sm font-bold text-green-500 mt-2 text-center">Link copied! Share the cuteness 💕</p>}

          {(w.isMine || w.createdBy === null) && (
            <div className="flex gap-3 mt-4">
              <Link href={`/edit/${w.id}`} className="flex-1 py-3.5 rounded-full bg-white border-2 border-pink-200 text-pink-600 font-bold flex items-center justify-center gap-2 hover:bg-pink-50 transition"><Pencil className="w-4 h-4" /> Edit Wallpaper</Link>
              <button onClick={() => setShowDelete(true)} className="flex-1 py-3.5 rounded-full bg-rose-50 border-2 border-rose-200 text-rose-500 font-bold flex items-center justify-center gap-2 hover:bg-rose-500 hover:text-white transition"><Trash2 className="w-4 h-4" /> Delete</button>
            </div>
          )}

          <div className="mt-8 bg-pink-50 border-2 border-pink-100 rounded-3xl p-5">
            <p className="font-display font-bold text-pink-700">💡 How to set as wallpaper</p>
            <ol className="text-sm text-pink-600 font-semibold mt-2 space-y-1.5 list-decimal list-inside">
              <li>Tap Download to open the full image</li>
              <li>Long-press (mobile) or right-click → Save Image</li>
              <li>Set it as your lock screen / home screen wallpaper!</li>
            </ol>
          </div>
        </div>
      </div>

      {showDelete && (
        <div className="fixed inset-0 z-[60] bg-pink-900/50 backdrop-blur-sm grid place-items-center p-4" onClick={() => setShowDelete(false)}>
          <div className="bg-white rounded-[28px] p-7 max-w-sm w-full text-center shadow-2xl animate-pop" onClick={(e) => e.stopPropagation()}>
            <p className="text-5xl">🗑️</p>
            <h4 className="font-display font-extrabold text-xl text-pink-700 mt-3">Delete this wallpaper?</h4>
            <p className="text-sm text-pink-500 font-semibold mt-2">This cannot be undone.</p>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowDelete(false)} className="flex-1 py-3 rounded-full bg-pink-50 border-2 border-pink-200 font-bold text-pink-600">Keep it</button>
              <button onClick={del} className="flex-1 py-3 rounded-full bg-rose-500 text-white font-bold shadow-lg shadow-rose-300">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
