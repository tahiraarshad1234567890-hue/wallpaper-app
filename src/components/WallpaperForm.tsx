"use client";
import { useState } from "react";
import { CATEGORIES, GRADIENTS, EMOJIS, PRESET_IMAGES } from "@/lib/seed-data";
import { Sparkles, Image as ImageIcon, Check } from "lucide-react";

export type FormValues = {
  title: string;
  category: string;
  imageUrl: string;
  description: string;
  gradient: string;
  emoji: string;
};

export default function WallpaperForm({ initial, onSubmit, submitLabel, loading }: { initial?: FormValues; onSubmit: (v: FormValues) => Promise<void>; submitLabel: string; loading: boolean }) {
  const [values, setValues] = useState<FormValues>(initial || { title: "", category: "Hello Kitty", imageUrl: PRESET_IMAGES[0], description: "", gradient: GRADIENTS[0], emoji: "🎀" });
  const [error, setError] = useState("");
  const [showPresets, setShowPresets] = useState(false);

  function set<K extends keyof FormValues>(k: K, v: FormValues[K]) { setValues((p) => ({ ...p, [k]: v })); }

  async function handle(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!values.title.trim() || !values.imageUrl.trim()) { setError("Please add a title and image 💖"); return; }
    const url = values.imageUrl.trim();
    const isLocal = url.startsWith("/");
    if (!isLocal) { try { new URL(url); } catch { setError("Please enter a valid image URL"); return; } }
    await onSubmit(values);
  }

  return (
    <form onSubmit={handle} className="space-y-5">
      {error && <div className="bg-rose-50 border-2 border-rose-200 text-rose-600 font-bold text-sm rounded-2xl px-4 py-3">{error}</div>}

      <div>
        <label className="font-display font-bold text-pink-700 flex items-center gap-2"><Sparkles className="w-4 h-4" /> Wallpaper Title *</label>
        <input value={values.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. My Hello Kitty Dream 🎀" className="mt-2 w-full px-5 py-3.5 rounded-2xl bg-pink-50 border-2 border-pink-100 font-semibold text-pink-800 placeholder:text-pink-300 transition" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="font-display font-bold text-pink-700">Category *</label>
          <select value={values.category} onChange={(e) => set("category", e.target.value)} className="mt-2 w-full px-4 py-3.5 rounded-2xl bg-pink-50 border-2 border-pink-100 font-bold text-pink-700 cursor-pointer">
            {CATEGORIES.map((c) => <option key={c.name} value={c.name}>{c.emoji} {c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="font-display font-bold text-pink-700">Cute Emoji</label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {EMOJIS.slice(0, 10).map((e) => (
              <button type="button" key={e} onClick={() => set("emoji", e)} className={`w-10 h-10 grid place-items-center rounded-xl text-xl border-2 transition ${values.emoji === e ? "bg-pink-500 border-pink-500 scale-110 shadow-lg shadow-pink-300" : "bg-white border-pink-100 hover:scale-110"}`}>{e}</button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <label className="font-display font-bold text-pink-700 flex items-center gap-2"><ImageIcon className="w-4 h-4" /> Image URL *</label>
        <input value={values.imageUrl} onChange={(e) => set("imageUrl", e.target.value)} placeholder="https://... your cute image link" className="mt-2 w-full px-5 py-3.5 rounded-2xl bg-pink-50 border-2 border-pink-100 font-semibold text-pink-800 placeholder:text-pink-300 transition" />
        <button type="button" onClick={() => setShowPresets(!showPresets)} className="mt-2 text-sm font-bold text-pink-500 hover:text-pink-700 underline underline-offset-4">{showPresets ? "Hide preset cute images" : "✨ Or pick a preset cute image"}</button>
        {showPresets && (
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-3 max-h-56 overflow-y-auto p-1">
            {PRESET_IMAGES.slice(0, 24).map((url, i) => (
              <button type="button" key={i} onClick={() => set("imageUrl", url)} className={`relative rounded-2xl overflow-hidden border-4 transition hover:scale-105 ${values.imageUrl === url ? "border-pink-500 shadow-lg shadow-pink-300" : "border-transparent"}`}>
                <img src={url} alt="" className="w-full aspect-square object-cover" loading="lazy" />
                {values.imageUrl === url && <span className="absolute inset-0 bg-pink-500/30 grid place-items-center"><Check className="w-6 h-6 text-white" /></span>}
              </button>
            ))}
          </div>
        )}
        {values.imageUrl && (
          <div className="mt-3 rounded-3xl overflow-hidden border-4 border-pink-100 shadow-lg max-w-xs">
            <img src={values.imageUrl} alt="Preview" className="w-full aspect-[3/4] object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
          </div>
        )}
      </div>

      <div>
        <label className="font-display font-bold text-pink-700">Description</label>
        <textarea value={values.description} onChange={(e) => set("description", e.target.value)} rows={3} placeholder="Tell everyone why this wallpaper is so cute... 💖" className="mt-2 w-full px-5 py-3.5 rounded-2xl bg-pink-50 border-2 border-pink-100 font-semibold text-pink-800 placeholder:text-pink-300 transition resize-none" />
      </div>

      <div>
        <label className="font-display font-bold text-pink-700">Pink Gradient Theme</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {GRADIENTS.map((g) => (
            <button type="button" key={g} onClick={() => set("gradient", g)} className={`h-12 flex-1 min-w-[80px] rounded-2xl bg-gradient-to-br ${g} border-4 transition hover:scale-105 ${values.gradient === g ? "border-pink-600 shadow-lg shadow-pink-300 scale-105" : "border-white shadow"}`} title={g} />
          ))}
        </div>
      </div>

      <button type="submit" disabled={loading} className="w-full py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-display font-extrabold text-lg shadow-xl shadow-pink-300 hover:scale-[1.02] active:scale-95 transition disabled:opacity-60 disabled:scale-100">
        {loading ? "Saving... 💖" : submitLabel}
      </button>
    </form>
  );
}
