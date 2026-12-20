"use client";
import { useEffect, useRef, useState } from "react";
import { computePhotoLayout, PHOTO_BG, photoFilter, PhotoSettings, photoTint } from "@/lib/photo-settings";

type Size = "sm" | "md" | "lg";

// Fixed positions (no randomness) so server and browser render the same thing.
const DRIFT = [
  { l: 6, d: 0, t: 7.5, s: 1, e: "💖" },
  { l: 24, d: 3.1, t: 9, s: 0.8, e: "💕" },
  { l: 40, d: 5.4, t: 8, s: 1.1, e: "💗" },
  { l: 57, d: 1.6, t: 10, s: 0.75, e: "💖" },
  { l: 72, d: 6.2, t: 8.5, s: 1, e: "💕" },
  { l: 86, d: 2.4, t: 9.5, s: 0.85, e: "💗" },
  { l: 15, d: 7.3, t: 11, s: 0.7, e: "💖" },
  { l: 48, d: 8.8, t: 9, s: 0.95, e: "💕" },
  { l: 79, d: 4.5, t: 10.5, s: 0.8, e: "💖" },
  { l: 31, d: 9.6, t: 8, s: 0.9, e: "💗" },
];
const TWINKLE = [
  { l: 9, t: 7, d: 0, s: 1 },
  { l: 80, t: 11, d: 0.7, s: 0.8 },
  { l: 18, t: 40, d: 1.3, s: 0.7 },
  { l: 85, t: 45, d: 0.3, s: 1.1 },
  { l: 7, t: 72, d: 1.7, s: 0.9 },
  { l: 74, t: 80, d: 1, s: 1 },
  { l: 45, t: 5, d: 0.5, s: 0.7 },
  { l: 52, t: 88, d: 1.5, s: 0.8 },
  { l: 88, t: 27, d: 1.1, s: 0.6 },
  { l: 4, t: 25, d: 0.9, s: 0.75 },
];
const SIZES: Record<Size, { font: number; count: number; radius: string; inner: string }> = {
  sm: { font: 11, count: 5, radius: "rounded-2xl", inner: "rounded-[13px]" },
  md: { font: 16, count: 8, radius: "rounded-3xl", inner: "rounded-[20px]" },
  lg: { font: 22, count: 10, radius: "rounded-[30px]", inner: "rounded-[25px]" },
};

type Props = {
  src: string;
  settings: PhotoSettings;
  /** Natural size of the picture, if already known (avoids a flash while it loads). */
  width?: number;
  height?: number;
  title?: string;
  size?: Size;
  /** Load straight away instead of when scrolled into view. */
  eager?: boolean;
  /** When set, the photo can be dragged. Deltas are in units of the wallpaper width. */
  onPan?: (dx: number, dy: number) => void;
  className?: string;
};

export default function AnimatedPhoto({ src, settings, width = 0, height = 0, title, size = "md", eager, onPan, className = "" }: Props) {
  const [nat, setNat] = useState({ w: width, h: height });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (width && height) setNat({ w: width, h: height });
  }, [width, height]);

  const cfg = SIZES[size];
  const layout = nat.w && nat.h ? computePhotoLayout(nat.w, nat.h, settings) : null;
  const tint = photoTint(settings);
  const motion = settings.motion;
  const framed = settings.frame !== "none";

  const pct = (v: number) => `${v * 100}%`;
  const boxStyle = layout
    ? { left: pct(layout.boxX), top: pct(layout.boxY / (4 / 3)), width: pct(layout.boxW), height: pct(layout.boxH / (4 / 3)) }
    : { left: 0, top: 0, width: "100%", height: "100%", opacity: 0 };
  const imgStyle = layout
    ? { left: pct(layout.imgLeft), width: pct(layout.imgWidth), filter: photoFilter(settings) }
    : { left: 0, width: "100%" };

  const stage = (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden ${framed ? cfg.inner : cfg.radius} ${onPan ? (dragging ? "cursor-grabbing" : "cursor-grab") : ""}`}
      style={{ background: PHOTO_BG, touchAction: onPan ? "none" : undefined }}
      onPointerDown={
        onPan
          ? (e) => {
              drag.current = { x: e.clientX, y: e.clientY };
              setDragging(true);
              e.currentTarget.setPointerCapture(e.pointerId);
            }
          : undefined
      }
      onPointerMove={
        onPan
          ? (e) => {
              if (!drag.current) return;
              const w = e.currentTarget.clientWidth || 1;
              onPan((e.clientX - drag.current.x) / w, (e.clientY - drag.current.y) / w);
              drag.current = { x: e.clientX, y: e.clientY };
            }
          : undefined
      }
      onPointerUp={onPan ? () => { drag.current = null; setDragging(false); } : undefined}
      onPointerCancel={onPan ? () => { drag.current = null; setDragging(false); } : undefined}
    >
      <div className={`absolute inset-0 ${motion === "zoom" || motion === "sway" || motion === "pulse" ? `photo-motion-${motion}` : ""}`}>
        <div className="absolute overflow-hidden" style={boxStyle}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={title || "My photo"}
            draggable={false}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            onLoad={(e) => {
              const el = e.currentTarget;
              if (el.naturalWidth && (el.naturalWidth !== nat.w || el.naturalHeight !== nat.h)) {
                setNat({ w: el.naturalWidth, h: el.naturalHeight });
              }
            }}
            className="absolute top-0 h-full max-w-none select-none"
            style={imgStyle}
          />
        </div>
      </div>
      {tint && <div className="absolute inset-0 pointer-events-none" style={{ background: tint }} />}

      {settings.effect !== "none" && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {settings.effect === "sparkles"
            ? TWINKLE.slice(0, cfg.count).map((p, i) => (
                <span key={i} className="photo-fx photo-fx-twinkle" style={{ left: `${p.l}%`, top: `${p.t}%`, fontSize: cfg.font * p.s * 1.15, animationDelay: `${p.d}s` }}>✨</span>
              ))
            : DRIFT.slice(0, cfg.count).map((p, i) => (
                <span
                  key={i}
                  className={`photo-fx ${settings.effect === "hearts" ? "photo-fx-rise" : "photo-fx-fall"}`}
                  style={{ left: `${p.l}%`, fontSize: cfg.font * p.s, animationDuration: `${p.t}s`, animationDelay: `-${p.d}s` }}
                >
                  {settings.effect === "hearts" ? p.e : "🌸"}
                </span>
              ))}
        </div>
      )}
    </div>
  );

  let body = stage;
  if (settings.frame === "glow") {
    body = <div className={`photo-frame-glow bg-white p-[3px] ${cfg.radius}`}>{stage}</div>;
  } else if (settings.frame === "bow") {
    body = (
      <div className={`relative p-[5px] bg-gradient-to-br from-pink-400 via-rose-300 to-fuchsia-400 shadow-lg shadow-pink-200 ${cfg.radius}`}>
        {stage}
        <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 animate-wiggle leading-none" style={{ fontSize: cfg.font * 2 }} aria-hidden="true">🎀</span>
      </div>
    );
  } else if (settings.frame === "polaroid") {
    body = (
      <div className="bg-white shadow-xl shadow-pink-200 -rotate-2 rounded-lg" style={{ padding: "5% 5% 0" }}>
        {stage}
        <p className="font-display font-bold text-pink-600 text-center truncate" style={{ fontSize: cfg.font * 0.95, lineHeight: 1.1, padding: "6% 2% 7%" }}>
          {title?.trim() || "💖"}
        </p>
      </div>
    );
  }

  return <div className={`${motion === "float" ? "photo-motion-float" : ""} ${className}`}>{body}</div>;
}
