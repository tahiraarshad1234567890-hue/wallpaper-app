"use client";
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Crop, Download, Lock, RotateCcw, Save, Sparkles, Square, Upload } from "lucide-react";
import AnimatedPhoto from "@/components/AnimatedPhoto";
import {
  computePhotoLayout,
  DEFAULT_PHOTO_SETTINGS,
  PhotoEffect,
  PhotoFit,
  PhotoFrame,
  PhotoMotion,
  PhotoRegion,
  PhotoSettings,
  RANGES,
  sanitizePhotoSettings,
} from "@/lib/photo-settings";
import { photoFilename, prepareUpload, renderWallpaper, saveImageBlob } from "@/lib/photo-render";

type Tab = "adjust" | "animate" | "frame";
type Option<T extends string> = { id: T; label: string; emoji: string };

const REGION_OPTIONS: Option<PhotoRegion>[] = [
  { id: "full", label: "Whole photo", emoji: "🖼️" },
  { id: "left", label: "Left side", emoji: "⬅️" },
  { id: "right", label: "Right side", emoji: "➡️" },
];
const FIT_OPTIONS: Option<PhotoFit>[] = [
  { id: "fill", label: "Fill the screen", emoji: "📱" },
  { id: "fit", label: "Show it all", emoji: "🔲" },
];
const MOTION_OPTIONS: Option<PhotoMotion>[] = [
  { id: "zoom", label: "Slow zoom", emoji: "🔍" },
  { id: "float", label: "Float", emoji: "🎈" },
  { id: "sway", label: "Sway", emoji: "🌊" },
  { id: "pulse", label: "Heartbeat", emoji: "💓" },
  { id: "none", label: "Still", emoji: "⏸️" },
];
const EFFECT_OPTIONS: Option<PhotoEffect>[] = [
  { id: "hearts", label: "Hearts", emoji: "💖" },
  { id: "sparkles", label: "Sparkles", emoji: "✨" },
  { id: "petals", label: "Petals", emoji: "🌸" },
  { id: "none", label: "None", emoji: "🚫" },
];
const FRAME_OPTIONS: Option<PhotoFrame>[] = [
  { id: "glow", label: "Pink glow", emoji: "✨" },
  { id: "bow", label: "Bow", emoji: "🎀" },
  { id: "polaroid", label: "Polaroid", emoji: "📷" },
  { id: "none", label: "No frame", emoji: "⬜" },
];
const LOOKS: { label: string; values: Pick<PhotoSettings, "brightness" | "contrast" | "saturation" | "tint"> }[] = [
  { label: "Original", values: { brightness: 1, contrast: 1, saturation: 1, tint: 0 } },
  { label: "Bright & clear", values: { brightness: 1.1, contrast: 1.12, saturation: 1.12, tint: 0 } },
  { label: "Soft pink", values: { brightness: 1.06, contrast: 0.96, saturation: 1.05, tint: 0.14 } },
  { label: "Vivid", values: { brightness: 1.03, contrast: 1.18, saturation: 1.4, tint: 0 } },
  { label: "Dreamy", values: { brightness: 1.1, contrast: 0.9, saturation: 0.85, tint: 0.08 } },
  { label: "Black & white", values: { brightness: 1.02, contrast: 1.1, saturation: 0, tint: 0 } },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const percent = (v: number) => `${Math.round(v * 100)}%`;

function Choice<T extends string>({ label, options, value, onChange, cols }: { label: string; options: Option<T>[]; value: T; onChange: (v: T) => void; cols: string }) {
  return (
    <fieldset>
      <legend className="font-display font-bold text-pink-700">{label}</legend>
      <div className={`grid gap-2 mt-2 ${cols}`}>
        {options.map((o) => {
          const on = value === o.id;
          return (
            <button
              type="button"
              key={o.id}
              aria-pressed={on}
              onClick={() => onChange(o.id)}
              className={`min-h-[48px] px-2 py-2 rounded-2xl border-2 font-bold text-sm flex items-center justify-center gap-1.5 transition active:scale-95 ${on ? "bg-pink-500 border-pink-500 text-white shadow-lg shadow-pink-200" : "bg-pink-50 border-pink-100 text-pink-700 hover:border-pink-300"}`}
            >
              <span aria-hidden="true">{o.emoji}</span>
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function Slider({ label, value, range, step, onChange, display, disabled }: { label: string; value: number; range: readonly [number, number]; step: number; onChange: (v: number) => void; display: string; disabled?: boolean }) {
  const id = useId();
  return (
    <div className={disabled ? "opacity-40" : ""}>
      <div className="flex items-center justify-between text-sm font-bold">
        <label htmlFor={id} className="text-pink-700">{label}</label>
        <span className="tabular-nums text-pink-500">{display}</span>
      </div>
      <input id={id} type="range" min={range[0]} max={range[1]} step={step} value={value} disabled={disabled} onChange={(e) => onChange(Number(e.target.value))} className="cute-range w-full" />
    </div>
  );
}

export default function PhotoStudio({ photoId }: { photoId?: number }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const editing = photoId !== undefined;

  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(editing);
  const [loadError, setLoadError] = useState<"" | "auth" | "missing">("");
  const [src, setSrc] = useState<string | null>(null);
  const [upload, setUpload] = useState<string | null>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const [settings, setSettings] = useState<PhotoSettings>(DEFAULT_PHOTO_SETTINGS);
  const [title, setTitle] = useState("");
  const [tab, setTab] = useState<Tab>("adjust");
  const [opening, setOpening] = useState(false);
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [savedId, setSavedId] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me").then((r) => r.json()).then((d) => setSignedIn(!!d.user)).catch(() => setSignedIn(false));
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!editing) return;
    let cancelled = false;
    fetch(`/api/photos/${photoId}`)
      .then(async (r) => {
        if (cancelled) return;
        if (r.status === 401) { setLoadError("auth"); return; }
        if (!r.ok) { setLoadError("missing"); return; }
        const d = await r.json();
        setTitle(d.photo.title);
        setSettings(sanitizePhotoSettings(d.photo.settings));
        setDims({ w: d.photo.width, h: d.photo.height });
        setSrc(`/api/photos/${photoId}/image`);
      })
      .catch(() => { if (!cancelled) setLoadError("missing"); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [editing, photoId]);

  function patch(p: Partial<PhotoSettings>) {
    setSettings((s) => ({ ...s, ...p }));
    setSavedId(null);
    setNotice("");
  }

  async function onFile(file: File | undefined) {
    if (!file) return;
    setError("");
    setNotice("");
    if (!file.type.startsWith("image/")) { setError("That file isn't a picture. Please choose a photo."); return; }
    setOpening(true);
    try {
      const prepared = await prepareUpload(file);
      setSrc(prepared.dataUrl);
      setUpload(prepared.dataUrl);
      setDims({ w: prepared.width, h: prepared.height });
      // Square and wide pictures start fully visible so nothing is cut off before you choose a crop.
      const wide = prepared.width / prepared.height >= 0.95;
      setSettings({ ...DEFAULT_PHOTO_SETTINGS, fit: wide ? "fit" : "fill" });
      setSavedId(null);
      setTab("adjust");
    } catch {
      setError("We couldn't open that picture. Try a JPG or PNG photo.");
    } finally {
      setOpening(false);
    }
  }

  function chooseRegion(region: PhotoRegion) {
    // Picking one side of a collage means "make a wallpaper of this half": fill the screen and re-centre.
    if (region === "full") patch({ region });
    else patch({ region, fit: "fill", zoom: 1, x: 0.5, y: DEFAULT_PHOTO_SETTINGS.y });
  }

  function onPan(dx: number, dy: number) {
    setSettings((s) => {
      const l = computePhotoLayout(dims.w, dims.h, s);
      return {
        ...s,
        x: l.overflowX > 0 ? clamp01(s.x - dx / l.overflowX) : s.x,
        y: l.overflowY > 0 ? clamp01(s.y - dy / l.overflowY) : s.y,
      };
    });
  }

  async function save() {
    if (!src || saving) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const cleanTitle = title.trim() || "My Photo";
      const res = editing
        ? await fetch(`/api/photos/${photoId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: cleanTitle, settings }) })
        : await fetch("/api/photos", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: cleanTitle, image: upload, width: dims.w, height: dims.h, settings }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setError(data.error || "We couldn't save your photo. Please try again."); return; }
      if (editing) router.push(`/photo/${photoId}`);
      else setSavedId(data.photo.id);
    } catch {
      setError("We couldn't reach the server. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  }

  async function download() {
    if (!src || exporting) return;
    setExporting(true);
    setError("");
    setNotice("");
    try {
      const blob = await renderWallpaper(src, settings);
      const result = await saveImageBlob(blob, photoFilename(title));
      if (result === "downloaded") setNotice("Picture downloaded. Look in your Downloads or Photos.");
    } catch {
      setError("We couldn't make the picture. Please try again.");
    } finally {
      setExporting(false);
    }
  }

  if (loading) return <div className="min-h-[50vh] grid place-items-center text-5xl animate-bounce-soft" role="status" aria-label="Loading">📸</div>;

  if (loadError) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <p className="text-6xl" aria-hidden="true">{loadError === "auth" ? "🔒" : "🥺"}</p>
        <h1 className="font-display font-extrabold text-3xl text-pink-600 mt-4">{loadError === "auth" ? "Sign in to edit this photo" : "Photo not found"}</h1>
        <p className="text-pink-500 font-semibold mt-2">{loadError === "auth" ? "Your photos are private, so we need to know it's you." : "It may have been deleted, or it belongs to another account."}</p>
        <Link href={loadError === "auth" ? `/login?next=${encodeURIComponent(`/studio/${photoId}`)}` : "/my-collection"} className="inline-flex items-center mt-6 px-7 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold shadow-lg shadow-pink-300">
          {loadError === "auth" ? "Sign in" : "Back to my collection"}
        </Link>
      </div>
    );
  }

  const layout = dims.w ? computePhotoLayout(dims.w, dims.h, settings) : null;
  const otherSide = settings.region === "left" ? "right" : settings.region === "right" ? "left" : null;
  const fileInput = (
    <input ref={fileRef} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = ""; }} />
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {editing && (
        <Link href={`/photo/${photoId}`} className="inline-flex items-center gap-2 min-h-[44px] text-pink-600 font-bold">
          <ArrowLeft className="w-5 h-5" /> Back to photo
        </Link>
      )}
      <div className="text-center">
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-pink-600">{editing ? "Edit your photo" : "Photo Studio"}</h1>
        <p className="text-pink-500 font-semibold mt-2 max-w-xl mx-auto">
          {editing ? "Change the crop, colours, motion or frame, then save." : "Add your own photo, tidy up the crop and colours, then bring it to life."}
        </p>
      </div>

      {signedIn === false && (
        <div className="mt-5 bg-white border-2 border-pink-200 rounded-3xl p-4 flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <p className="flex-1 text-sm font-semibold text-pink-600">You can edit and download without an account. Sign in before you start if you want to keep photos in your collection.</p>
          <Link href="/login?next=/studio" className="shrink-0 inline-flex items-center px-5 py-2.5 min-h-[44px] rounded-full bg-pink-500 text-white font-bold text-sm">Sign in</Link>
        </div>
      )}

      {!src ? (
        <div className="max-w-xl mx-auto mt-8">
          <button type="button" onClick={() => fileRef.current?.click()} disabled={opening} className="w-full rounded-[32px] border-[3px] border-dashed border-pink-300 bg-white/80 px-6 py-12 text-center hover:bg-pink-50 active:scale-[0.99] transition disabled:opacity-60">
            <span className="mx-auto grid place-items-center w-20 h-20 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 text-white shadow-xl shadow-pink-300 animate-bounce-soft"><Upload className="w-9 h-9" /></span>
            <span className="block font-display font-extrabold text-2xl text-pink-600 mt-5">{opening ? "Opening your photo…" : "Choose a photo"}</span>
            <span className="block text-pink-500 font-semibold mt-1">From your gallery or camera</span>
          </button>
          {fileInput}
          {error && <p role="alert" className="mt-4 bg-rose-50 border-2 border-rose-200 text-rose-600 font-bold text-sm rounded-2xl px-4 py-3">{error}</p>}
          <ol className="grid sm:grid-cols-3 gap-3 mt-6 text-sm font-semibold text-pink-600">
            <li className="bg-white border-2 border-pink-100 rounded-3xl p-4"><span className="block font-display font-bold text-pink-700">1. Adjust</span>Crop, zoom and fix the colours. Two pictures side by side? Use one half at a time.</li>
            <li className="bg-white border-2 border-pink-100 rounded-3xl p-4"><span className="block font-display font-bold text-pink-700">2. Animate</span>Add gentle motion with floating hearts, sparkles or petals.</li>
            <li className="bg-white border-2 border-pink-100 rounded-3xl p-4"><span className="block font-display font-bold text-pink-700">3. Keep it</span>Save it to your collection or download the picture.</li>
          </ol>
          <p className="flex items-start gap-2 mt-5 text-sm font-semibold text-pink-500">
            <Lock className="w-4 h-4 mt-0.5 shrink-0" />
            Photos you save here are private. Only your account can see them, and they never appear in the public gallery.
          </p>
        </div>
      ) : (
        <div className="mt-4 lg:mt-8 lg:grid lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-10">
          {/* Preview stays in view while you scroll the controls. */}
          <div className="sticky z-20 top-[calc(60px+env(safe-area-inset-top))] sm:top-[calc(68px+env(safe-area-inset-top))] lg:top-24 lg:self-start -mx-4 px-4 py-4 lg:m-0 lg:p-0 bg-[#fff5f8]/95 backdrop-blur lg:bg-transparent lg:backdrop-blur-none">
            <div className="mx-auto w-[min(44vw,210px,28svh)] lg:w-full">
              <AnimatedPhoto src={src} settings={settings} width={dims.w} height={dims.h} title={title} size="md" eager onPan={onPan} />
            </div>
            <p className="text-center text-xs font-bold text-pink-400 mt-3">Drag the photo to move it</p>
          </div>

          <div className="mt-2 lg:mt-0">
            <div role="tablist" aria-label="Photo tools" className="grid grid-cols-3 gap-1.5 bg-pink-100 rounded-full p-1.5">
              {([
                { id: "adjust", label: "Adjust", icon: Crop },
                { id: "animate", label: "Animate", icon: Sparkles },
                { id: "frame", label: "Frame", icon: Square },
              ] as const).map((t) => (
                <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-selected={tab === t.id} aria-controls="studio-panel" onClick={() => setTab(t.id)} className={`min-h-[44px] rounded-full font-bold text-sm flex items-center justify-center gap-1.5 transition ${tab === t.id ? "bg-white text-pink-600 shadow-md shadow-pink-200" : "text-pink-500"}`}>
                  <t.icon className="w-4 h-4" /> {t.label}
                </button>
              ))}
            </div>

            <div id="studio-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-4 bg-white rounded-[28px] border-2 border-pink-100 p-4 sm:p-6 space-y-6">
              {tab === "adjust" && layout && (
                <>
                  <div>
                    <Choice label="Which part of the picture?" options={REGION_OPTIONS} value={settings.region} onChange={chooseRegion} cols="grid-cols-3" />
                    <p className="text-xs font-semibold text-pink-400 mt-2">Two pictures side by side? Pick Left side or Right side to make a wallpaper from each one.</p>
                  </div>
                  <Choice label="How should it fit?" options={FIT_OPTIONS} value={settings.fit} onChange={(fit) => patch({ fit })} cols="grid-cols-2" />
                  <div className="space-y-3">
                    <p className="font-display font-bold text-pink-700">Zoom and position</p>
                    <Slider label="Zoom" value={settings.zoom} range={RANGES.zoom} step={0.01} onChange={(zoom) => patch({ zoom })} display={`${settings.zoom.toFixed(2)}×`} />
                    <Slider label="Left ↔ right" value={settings.x} range={RANGES.x} step={0.01} onChange={(x) => patch({ x })} display={percent(settings.x)} disabled={layout.overflowX <= 0} />
                    <Slider label="Up ↕ down" value={settings.y} range={RANGES.y} step={0.01} onChange={(y) => patch({ y })} display={percent(settings.y)} disabled={layout.overflowY <= 0} />
                  </div>
                  <div>
                    <p className="font-display font-bold text-pink-700">Quick looks</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {LOOKS.map((look) => {
                        const on = look.values.brightness === settings.brightness && look.values.contrast === settings.contrast && look.values.saturation === settings.saturation && look.values.tint === settings.tint;
                        return (
                          <button key={look.label} type="button" aria-pressed={on} onClick={() => patch(look.values)} className={`min-h-[44px] px-4 rounded-full border-2 font-bold text-sm transition active:scale-95 ${on ? "bg-pink-500 border-pink-500 text-white" : "bg-pink-50 border-pink-100 text-pink-700 hover:border-pink-300"}`}>
                            {look.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <p className="font-display font-bold text-pink-700">Colours</p>
                    <Slider label="Brightness" value={settings.brightness} range={RANGES.brightness} step={0.01} onChange={(brightness) => patch({ brightness })} display={percent(settings.brightness)} />
                    <Slider label="Contrast" value={settings.contrast} range={RANGES.contrast} step={0.01} onChange={(contrast) => patch({ contrast })} display={percent(settings.contrast)} />
                    <Slider label="Colour" value={settings.saturation} range={RANGES.saturation} step={0.01} onChange={(saturation) => patch({ saturation })} display={percent(settings.saturation)} />
                    <Slider label="Pink wash" value={settings.tint} range={RANGES.tint} step={0.01} onChange={(tint) => patch({ tint })} display={percent(settings.tint)} />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => patch({ ...DEFAULT_PHOTO_SETTINGS, motion: settings.motion, effect: settings.effect, frame: settings.frame })} className="min-h-[44px] px-4 rounded-full bg-white border-2 border-pink-200 text-pink-600 font-bold text-sm flex items-center gap-1.5">
                      <RotateCcw className="w-4 h-4" /> Reset adjustments
                    </button>
                    {!editing && (
                      <button type="button" onClick={() => fileRef.current?.click()} className="min-h-[44px] px-4 rounded-full bg-white border-2 border-pink-200 text-pink-600 font-bold text-sm flex items-center gap-1.5">
                        <Upload className="w-4 h-4" /> Change photo
                      </button>
                    )}
                  </div>
                </>
              )}

              {tab === "animate" && (
                <>
                  {reducedMotion && (
                    <p className="bg-amber-50 border-2 border-amber-200 text-amber-700 font-semibold text-sm rounded-2xl px-4 py-3">Your device has “Reduce motion” turned on, so animations are paused here. Your choices are still saved.</p>
                  )}
                  <Choice label="How should the photo move?" options={MOTION_OPTIONS} value={settings.motion} onChange={(motion) => patch({ motion })} cols="grid-cols-2 sm:grid-cols-3" />
                  <Choice label="Floating on top" options={EFFECT_OPTIONS} value={settings.effect} onChange={(effect) => patch({ effect })} cols="grid-cols-2 sm:grid-cols-4" />
                </>
              )}

              {tab === "frame" && (
                <>
                  <Choice label="Frame" options={FRAME_OPTIONS} value={settings.frame} onChange={(frame) => patch({ frame })} cols="grid-cols-2 sm:grid-cols-4" />
                  <p className="text-xs font-semibold text-pink-400">The Polaroid frame shows the photo&apos;s name underneath.</p>
                </>
              )}
            </div>

            {fileInput}

            {savedId ? (
              <div role="status" className="mt-5 bg-white rounded-[28px] border-2 border-pink-200 p-5 sm:p-6 text-center">
                <p className="inline-flex items-center gap-2 font-display font-extrabold text-xl text-pink-600"><Check className="w-6 h-6" /> Saved to My Photos</p>
                <p className="text-sm font-semibold text-pink-500 mt-1">Only you can see it.</p>
                <div className="grid sm:grid-cols-3 gap-2 mt-4">
                  <Link href={`/photo/${savedId}`} className="min-h-[48px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold flex items-center justify-center shadow-lg shadow-pink-300">View it</Link>
                  <button type="button" onClick={() => (otherSide ? chooseRegion(otherSide) : setSavedId(null))} className="min-h-[48px] rounded-full bg-pink-50 border-2 border-pink-200 text-pink-600 font-bold">
                    {otherSide ? `Now the ${otherSide} side` : "Make another"}
                  </button>
                  <Link href="/my-collection" className="min-h-[48px] rounded-full bg-pink-50 border-2 border-pink-200 text-pink-600 font-bold flex items-center justify-center">My photos</Link>
                </div>
              </div>
            ) : (
              <div className="mt-5 bg-white rounded-[28px] border-2 border-pink-100 p-4 sm:p-6">
                <label htmlFor="photo-title" className="font-display font-bold text-pink-700">Name</label>
                <input id="photo-title" value={title} maxLength={80} onChange={(e) => { setTitle(e.target.value); setSavedId(null); }} placeholder="My cute photo" className="mt-2 w-full px-5 py-3.5 rounded-2xl bg-pink-50 border-2 border-pink-100 font-semibold text-pink-800 placeholder:text-pink-300 transition" />
                {error && <p role="alert" className="mt-3 bg-rose-50 border-2 border-rose-200 text-rose-600 font-bold text-sm rounded-2xl px-4 py-3">{error}</p>}
                {notice && <p role="status" className="mt-3 bg-emerald-50 border-2 border-emerald-200 text-emerald-700 font-bold text-sm rounded-2xl px-4 py-3">{notice}</p>}
                <div className="grid sm:grid-cols-2 gap-3 mt-4">
                  {signedIn === false ? (
                    <Link href={`/login?next=${encodeURIComponent(editing ? `/studio/${photoId}` : "/studio")}`} className="min-h-[52px] rounded-full bg-pink-100 text-pink-700 font-extrabold flex items-center justify-center gap-2 text-center px-4">
                      <Lock className="w-5 h-5" /> Sign in to save
                    </Link>
                  ) : (
                    <button type="button" onClick={save} disabled={saving || signedIn === null} className="min-h-[52px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold shadow-xl shadow-pink-300 flex items-center justify-center gap-2 active:scale-95 transition disabled:opacity-60">
                      <Save className="w-5 h-5" /> {saving ? "Saving…" : editing ? "Save changes" : "Save to My Photos"}
                    </button>
                  )}
                  <button type="button" onClick={download} disabled={exporting} className="min-h-[52px] rounded-full bg-white border-2 border-pink-300 text-pink-600 font-extrabold flex items-center justify-center gap-2 active:scale-95 transition disabled:opacity-60">
                    <Download className="w-5 h-5" /> {exporting ? "Making picture…" : "Download picture"}
                  </button>
                </div>
                {signedIn === false && <p className="text-xs font-semibold text-pink-400 mt-3">Signing in opens another page, so download your picture first if you want to keep this edit.</p>}
                <p className="text-xs font-semibold text-pink-400 mt-3">The download is a still picture with your crop and colours. The motion, floating effects and frame play inside MIMI POP.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
