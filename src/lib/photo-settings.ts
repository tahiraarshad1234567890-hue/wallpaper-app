// Shared by the browser (preview + export) and the server (validation).

/** Wallpaper shape: height / width (3:4 portrait). */
export const PHOTO_ASPECT = 4 / 3;

/** Background shown behind a photo in "fit" mode. Kept as stops so canvas export matches the CSS. */
export const PHOTO_BG_STOPS: [number, string][] = [
  [0, "#fbcfe8"],
  [0.55, "#fff1f2"],
  [1, "#f5d0fe"],
];
export const PHOTO_BG = "linear-gradient(to bottom, #fbcfe8 0%, #fff1f2 55%, #f5d0fe 100%)";
export const TINT_RGB = "255, 105, 180";

export const REGIONS = ["full", "left", "right"] as const;
export const FITS = ["fill", "fit"] as const;
export const MOTIONS = ["none", "zoom", "float", "sway", "pulse"] as const;
export const EFFECTS = ["none", "hearts", "sparkles", "petals"] as const;
export const FRAMES = ["none", "glow", "polaroid", "bow"] as const;

export type PhotoRegion = (typeof REGIONS)[number];
export type PhotoFit = (typeof FITS)[number];
export type PhotoMotion = (typeof MOTIONS)[number];
export type PhotoEffect = (typeof EFFECTS)[number];
export type PhotoFrame = (typeof FRAMES)[number];

export type PhotoSettings = {
  /** Which part of the picture to use. "left"/"right" split a side-by-side collage in half. */
  region: PhotoRegion;
  /** "fill" covers the whole wallpaper (crops), "fit" shows the whole picture on a pink background. */
  fit: PhotoFit;
  zoom: number;
  /** 0..1 position inside the available overflow (0.5 = centred). */
  x: number;
  y: number;
  brightness: number;
  contrast: number;
  saturation: number;
  /** 0..0.4 strength of the pink wash. */
  tint: number;
  motion: PhotoMotion;
  effect: PhotoEffect;
  frame: PhotoFrame;
};

export type PhotoItem = {
  id: number;
  title: string;
  width: number;
  height: number;
  settings: PhotoSettings;
  createdAt: string;
};

export const RANGES = {
  zoom: [1, 3],
  x: [0, 1],
  y: [0, 1],
  brightness: [0.6, 1.5],
  contrast: [0.6, 1.6],
  saturation: [0, 2],
  tint: [0, 0.4],
} as const;

export const DEFAULT_PHOTO_SETTINGS: PhotoSettings = {
  region: "full",
  fit: "fill",
  zoom: 1,
  x: 0.5,
  y: 0.42, // slightly above centre: faces usually sit in the upper half
  brightness: 1,
  contrast: 1,
  saturation: 1,
  tint: 0,
  motion: "zoom",
  effect: "hearts",
  frame: "glow",
};

function num(v: unknown, range: readonly [number, number], fallback: number): number {
  const n = typeof v === "number" ? v : Number.NaN;
  if (!Number.isFinite(n)) return fallback;
  return Math.min(range[1], Math.max(range[0], n));
}

function pick<T extends string>(v: unknown, list: readonly T[], fallback: T): T {
  return typeof v === "string" && (list as readonly string[]).includes(v) ? (v as T) : fallback;
}

/** Turns anything (request body, old DB row) into valid settings. Unknown values fall back to defaults. */
export function sanitizePhotoSettings(input: unknown): PhotoSettings {
  const v = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const d = DEFAULT_PHOTO_SETTINGS;
  return {
    region: pick(v.region, REGIONS, d.region),
    fit: pick(v.fit, FITS, d.fit),
    zoom: num(v.zoom, RANGES.zoom, d.zoom),
    x: num(v.x, RANGES.x, d.x),
    y: num(v.y, RANGES.y, d.y),
    brightness: num(v.brightness, RANGES.brightness, d.brightness),
    contrast: num(v.contrast, RANGES.contrast, d.contrast),
    saturation: num(v.saturation, RANGES.saturation, d.saturation),
    tint: num(v.tint, RANGES.tint, d.tint),
    motion: pick(v.motion, MOTIONS, d.motion),
    effect: pick(v.effect, EFFECTS, d.effect),
    frame: pick(v.frame, FRAMES, d.frame),
  };
}

export type PhotoLayout = {
  /** Box that shows the chosen region, in units of the wallpaper WIDTH (y grows downward). */
  boxX: number;
  boxY: number;
  boxW: number;
  boxH: number;
  /** Source rectangle in image pixels (full image height is always used). */
  srcX: number;
  srcW: number;
  /** How far the region overflows the wallpaper, in wallpaper-width units (0 when it doesn't). */
  overflowX: number;
  overflowY: number;
  /** The <img> inside the box, as fractions of the box width. */
  imgLeft: number;
  imgWidth: number;
};

/** One source of truth for where the picture sits. Used by the CSS preview and the canvas export. */
export function computePhotoLayout(natW: number, natH: number, s: PhotoSettings): PhotoLayout {
  const frac = s.region === "full" ? 1 : 0.5;
  const start = s.region === "right" ? 0.5 : 0;
  const srcW = natW * frac;
  const cover = Math.max(1 / srcW, PHOTO_ASPECT / natH);
  const contain = Math.min(1 / srcW, PHOTO_ASPECT / natH);
  const k = (s.fit === "fit" ? contain : cover) * s.zoom; // wallpaper-widths per source pixel
  const boxW = srcW * k;
  const boxH = natH * k;
  const ex = boxW - 1;
  const ey = boxH - PHOTO_ASPECT;
  return {
    boxX: ex > 0 ? -ex * s.x : -ex / 2,
    boxY: ey > 0 ? -ey * s.y : -ey / 2,
    boxW,
    boxH,
    srcX: natW * start,
    srcW,
    overflowX: Math.max(0, ex),
    overflowY: Math.max(0, ey),
    imgLeft: -start / frac,
    imgWidth: 1 / frac,
  };
}

/** CSS filter for the live preview. The canvas export applies the same maths in the same order. */
export function photoFilter(s: PhotoSettings): string | undefined {
  if (s.brightness === 1 && s.contrast === 1 && s.saturation === 1) return undefined;
  return `brightness(${s.brightness}) contrast(${s.contrast}) saturate(${s.saturation})`;
}

export function photoTint(s: PhotoSettings): string | undefined {
  return s.tint > 0 ? `rgba(${TINT_RGB}, ${s.tint})` : undefined;
}
