"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import WallpaperForm, { FormValues } from "@/components/WallpaperForm";
import { Pencil } from "lucide-react";

export default function EditPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [initial, setInitial] = useState<FormValues | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/wallpapers/${id}`).then(async (r) => {
      const d = await r.json();
      if (!r.ok) { setError(d.error || "Not found"); return; }
      const w = d.wallpaper;
      setInitial({ title: w.title, category: w.category, imageUrl: w.imageUrl, description: w.description || "", gradient: w.gradient, emoji: w.emoji });
    });
  }, [id]);

  async function handleSubmit(values: FormValues) {
    setLoading(true);
    const res = await fetch(`/api/wallpapers/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setError(data.error || "Could not update"); return; }
    router.push(`/wallpaper/${id}`);
  }

  if (error && !initial) return <div className="max-w-md mx-auto px-4 py-20 text-center"><p className="text-5xl">🥺</p><p className="font-bold text-pink-600 mt-4">{error}</p></div>;
  if (!initial) return <div className="min-h-[50vh] grid place-items-center text-5xl animate-bounce-soft">✏️</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center">
        <span className="inline-grid place-items-center w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 text-white shadow-xl shadow-pink-300 animate-wiggle"><Pencil className="w-8 h-8" /></span>
        <h1 className="font-display font-extrabold text-4xl text-pink-600 mt-4">Edit Wallpaper ✏️</h1>
        <p className="text-pink-500 font-semibold mt-2">Make it even cuter! Changes save instantly 💖</p>
      </div>
      <div className="bg-white rounded-[32px] border-2 border-pink-100 shadow-xl shadow-pink-100 p-6 sm:p-8 mt-8 animate-pop">
        {error && <div className="bg-rose-50 border-2 border-rose-200 text-rose-600 font-bold text-sm rounded-2xl px-4 py-3 mb-4">{error}</div>}
        <WallpaperForm initial={initial} onSubmit={handleSubmit} submitLabel="Save Changes 💖" loading={loading} />
      </div>
    </div>
  );
}
