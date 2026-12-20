"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import WallpaperForm, { FormValues } from "@/components/WallpaperForm";
import { PlusCircle } from "lucide-react";

export default function CreatePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/auth/me").then((r) => r.json()).then((d) => {
      setChecking(false);
      if (!d.user) router.push("/login?next=/create");
    });
  }, [router]);

  async function handleSubmit(values: FormValues) {
    setLoading(true);
    setError("");
    const res = await fetch("/api/wallpapers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setError(data.error || "Could not create"); return; }
    router.push(`/wallpaper/${data.wallpaper.id}`);
  }

  if (checking) return <div className="min-h-[50vh] grid place-items-center text-5xl animate-bounce-soft">🎀</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center">
        <span className="inline-grid place-items-center w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 text-white shadow-xl shadow-pink-300 animate-floaty"><PlusCircle className="w-8 h-8" /></span>
        <h1 className="font-display font-extrabold text-4xl text-pink-600 mt-4">Create Cute Wallpaper 🎨</h1>
        <p className="text-pink-500 font-semibold mt-2">Design your own Hello Kitty, Barbie or lip gloss wallpaper and share it with everyone!</p>
      </div>
      <div className="bg-white rounded-[32px] border-2 border-pink-100 shadow-xl shadow-pink-100 p-6 sm:p-8 mt-8 animate-pop">
        {error && <div className="bg-rose-50 border-2 border-rose-200 text-rose-600 font-bold text-sm rounded-2xl px-4 py-3 mb-4">{error}</div>}
        <WallpaperForm onSubmit={handleSubmit} submitLabel="Publish My Wallpaper 💖" loading={loading} />
      </div>
      <p className="text-center text-sm font-semibold text-pink-400 mt-6">Your wallpaper will appear in the gallery & your collection ✨</p>
    </div>
  );
}
