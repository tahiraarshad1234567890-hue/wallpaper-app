// Browser-only helpers: prepare an upload, bake the adjusted picture, save it to the device.
import { computePhotoLayout, PHOTO_ASPECT, PHOTO_BG_STOPS, PhotoSettings, TINT_RGB } from "./photo-settings";

const MAX_SIDE = 1600;

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not load image"));
    img.src = src;
  });
}

/**
 * Reads a picked file, scales it down to a phone-friendly size and re-encodes it as JPEG.
 * Re-encoding through a canvas also drops camera metadata such as GPS location.
 */
export async function prepareUpload(file: File): Promise<{ dataUrl: string; width: number; height: number }> {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    const w0 = img.naturalWidth;
    const h0 = img.naturalHeight;
    if (!w0 || !h0) throw new Error("Empty image");
    const scale = Math.min(1, MAX_SIDE / Math.max(w0, h0));
    const width = Math.max(1, Math.round(w0 * scale));
    const height = Math.max(1, Math.round(h0 * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    ctx.fillStyle = "#ffffff"; // transparent PNGs get a white background
    ctx.fillRect(0, 0, width, height);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, width, height);
    return { dataUrl: canvas.toDataURL("image/jpeg", 0.9), width, height };
  } finally {
    URL.revokeObjectURL(url);
  }
}

// Same maths as CSS `brightness() contrast() saturate()`, applied in that order on sRGB values.
// Done by hand because canvas `ctx.filter` is not available in every mobile browser.
function applyAdjustments(data: Uint8ClampedArray, s: PhotoSettings) {
  const b = s.brightness;
  const c = s.contrast;
  const sat = s.saturation;
  if (b === 1 && c === 1 && sat === 1) return;
  const ci = 127.5 * (1 - c);
  const rr = 0.213 + 0.787 * sat, rg = 0.715 - 0.715 * sat, rb = 0.072 - 0.072 * sat;
  const gr = 0.213 - 0.213 * sat, gg = 0.715 + 0.285 * sat, gb = 0.072 - 0.072 * sat;
  const br = 0.213 - 0.213 * sat, bg = 0.715 - 0.715 * sat, bb = 0.072 + 0.928 * sat;
  const clamp = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v);
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 0) continue;
    const r = clamp(clamp(data[i] * b) * c + ci);
    const g = clamp(clamp(data[i + 1] * b) * c + ci);
    const bl = clamp(clamp(data[i + 2] * b) * c + ci);
    data[i] = rr * r + rg * g + rb * bl;
    data[i + 1] = gr * r + gg * g + gb * bl;
    data[i + 2] = br * r + bg * g + bb * bl;
  }
}

/** Bakes crop, zoom, position, colours and pink wash into a 3:4 JPEG wallpaper. */
export async function renderWallpaper(src: string, s: PhotoSettings, outW = 1080): Promise<Blob> {
  const img = await loadImage(src);
  const W = outW;
  const H = Math.round(outW * PHOTO_ASPECT);
  const l = computePhotoLayout(img.naturalWidth, img.naturalHeight, s);

  const layer = document.createElement("canvas");
  layer.width = W;
  layer.height = H;
  const lctx = layer.getContext("2d", { willReadFrequently: true });
  if (!lctx) throw new Error("Canvas unavailable");
  lctx.imageSmoothingQuality = "high";
  lctx.drawImage(img, l.srcX, 0, l.srcW, img.naturalHeight, l.boxX * W, l.boxY * W, l.boxW * W, l.boxH * W);
  if (s.brightness !== 1 || s.contrast !== 1 || s.saturation !== 1) {
    const pixels = lctx.getImageData(0, 0, W, H);
    applyAdjustments(pixels.data, s);
    lctx.putImageData(pixels, 0, 0);
  }

  const out = document.createElement("canvas");
  out.width = W;
  out.height = H;
  const ctx = out.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  for (const [stop, color] of PHOTO_BG_STOPS) bg.addColorStop(stop, color);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.drawImage(layer, 0, 0);
  if (s.tint > 0) {
    ctx.fillStyle = `rgba(${TINT_RGB}, ${s.tint})`;
    ctx.fillRect(0, 0, W, H);
  }
  return new Promise((resolve, reject) => {
    out.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Export failed"))), "image/jpeg", 0.92);
  });
}

/** On phones this opens the share sheet (which has "Save Image"); elsewhere it downloads the file. */
export async function saveImageBlob(blob: Blob, filename: string): Promise<"shared" | "downloaded" | "cancelled"> {
  const file = new File([blob], filename, { type: "image/jpeg" });
  const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
  const touch = typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;
  if (touch && typeof nav.share === "function" && nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file] });
      return "shared";
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return "cancelled";
      // Any other failure: fall through to a normal download.
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  return "downloaded";
}

export function photoFilename(title: string): string {
  const base = title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
  return `mimi-pop-${base || "photo"}.jpg`;
}
