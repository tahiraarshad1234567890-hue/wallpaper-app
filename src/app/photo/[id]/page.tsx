"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, Lock, Pencil, Trash2 } from "lucide-react";
import AnimatedPhoto from "@/components/AnimatedPhoto";
import type { PhotoItem } from "@/lib/photo-settings";
import { photoFilename, renderWallpaper, saveImageBlob } from "@/lib/photo-render";

export default function PhotoPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [photo, setPhoto] = useState<PhotoItem | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "auth" | "missing">("loading");
  const [exporting, setExporting] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/photos/${id}`)
      .then(async (r) => {
        if (cancelled) return;
        if (r.status === 401) { setState("auth"); return; }
        if (!r.ok) { setState("missing"); return; }
        const d = await r.json();
        setPhoto(d.photo);
        setState("ready");
      })
      .catch(() => { if (!cancelled) setState("missing"); });
    return () => { cancelled = true; };
  }, [id]);

  async function download() {
    if (!photo || exporting) return;
    setExporting(true);
    setMessage(null);
    try {
      const blob = await renderWallpaper(`/api/photos/${photo.id}/image`, photo.settings);
      const result = await saveImageBlob(blob, photoFilename(photo.title));
      if (result === "downloaded") setMessage({ kind: "ok", text: "Picture downloaded. Look in your Downloads or Photos." });
    } catch {
      setMessage({ kind: "error", text: "We couldn't make the picture. Please try again." });
    } finally {
      setExporting(false);
    }
  }

  async function remove() {
    if (!photo || deleting) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/photos/${photo.id}`, { method: "DELETE" });
      if (res.ok) { router.push("/my-collection"); return; }
      setMessage({ kind: "error", text: "We couldn't delete this photo. Please try again." });
    } catch {
      setMessage({ kind: "error", text: "We couldn't reach the server. Check your connection and try again." });
    }
    setDeleting(false);
    setConfirming(false);
  }

  if (state === "loading") return <div className="min-h-[60vh] grid place-items-center text-6xl animate-bounce-soft" role="status" aria-label="Loading">📸</div>;

  if (state !== "ready" || !photo) {
    const auth = state === "auth";
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <p className="text-6xl" aria-hidden="true">{auth ? "🔒" : "🥺"}</p>
        <h1 className="font-display font-extrabold text-3xl text-pink-600 mt-4">{auth ? "Sign in to see this photo" : "Photo not found"}</h1>
        <p className="text-pink-500 font-semibold mt-2">{auth ? "Photos are private, so we need to know it's you." : "It may have been deleted, or it belongs to another account."}</p>
        <Link href={auth ? `/login?next=${encodeURIComponent(`/photo/${id}`)}` : "/my-collection"} className="inline-flex items-center mt-6 px-7 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold shadow-lg shadow-pink-300">
          {auth ? "Sign in" : "Back to my collection"}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Link href="/my-collection" className="inline-flex items-center gap-2 min-h-[44px] text-pink-600 font-bold">
        <ArrowLeft className="w-5 h-5" /> My collection
      </Link>

      <div className="mx-auto mt-6 w-[min(78vw,340px,52svh)]">
        <AnimatedPhoto src={`/api/photos/${photo.id}/image`} settings={photo.settings} width={photo.width} height={photo.height} title={photo.title} size="lg" eager />
      </div>

      <h1 className="font-display font-extrabold text-3xl text-pink-700 text-center mt-8 break-words">{photo.title}</h1>
      <p className="flex items-center justify-center gap-1.5 text-sm font-semibold text-pink-500 mt-2">
        <Lock className="w-4 h-4" /> Only you can see this photo
      </p>

      {message && (
        <p role={message.kind === "error" ? "alert" : "status"} className={`mt-4 border-2 font-bold text-sm rounded-2xl px-4 py-3 ${message.kind === "error" ? "bg-rose-50 border-rose-200 text-rose-600" : "bg-emerald-50 border-emerald-200 text-emerald-700"}`}>
          {message.text}
        </p>
      )}

      <div className="grid gap-3 mt-6">
        <button type="button" onClick={download} disabled={exporting} className="min-h-[54px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold shadow-xl shadow-pink-300 flex items-center justify-center gap-2 active:scale-95 transition disabled:opacity-60">
          <Download className="w-5 h-5" /> {exporting ? "Making picture…" : "Download picture"}
        </button>
        <div className="grid grid-cols-2 gap-3">
          <Link href={`/studio/${photo.id}`} className="min-h-[50px] rounded-full bg-white border-2 border-pink-200 text-pink-600 font-bold flex items-center justify-center gap-2">
            <Pencil className="w-4 h-4" /> Edit
          </Link>
          <button type="button" onClick={() => setConfirming(true)} className="min-h-[50px] rounded-full bg-rose-50 border-2 border-rose-200 text-rose-600 font-bold flex items-center justify-center gap-2">
            <Trash2 className="w-4 h-4" /> Delete
          </button>
        </div>
      </div>
      <p className="text-xs font-semibold text-pink-400 text-center mt-4">The download is a still picture. The motion, floating effects and frame play inside MIMI POP.</p>

      {confirming && (
        <div className="fixed inset-0 z-[60] bg-pink-900/50 backdrop-blur-sm grid place-items-center p-4" onClick={() => !deleting && setConfirming(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="delete-photo-title" className="bg-white rounded-[28px] p-7 max-w-sm w-full text-center shadow-2xl animate-pop" onClick={(e) => e.stopPropagation()}>
            <h2 id="delete-photo-title" className="font-display font-extrabold text-xl text-pink-700">Delete “{photo.title}”?</h2>
            <p className="text-sm text-pink-500 font-semibold mt-2">The photo is removed from MIMI POP for good. This can&apos;t be undone.</p>
            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => setConfirming(false)} disabled={deleting} className="flex-1 min-h-[48px] rounded-full bg-pink-50 border-2 border-pink-200 font-bold text-pink-600">Keep photo</button>
              <button type="button" onClick={remove} disabled={deleting} className="flex-1 min-h-[48px] rounded-full bg-rose-500 text-white font-bold shadow-lg shadow-rose-300 disabled:opacity-60">{deleting ? "Deleting…" : "Delete photo"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
