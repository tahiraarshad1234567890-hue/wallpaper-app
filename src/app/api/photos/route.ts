import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { photos } from "@/db/schema";
import { count, desc, eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
import { sanitizePhotoSettings } from "@/lib/photo-settings";

export const dynamic = "force-dynamic";

const MAX_PHOTOS = 20;
const MAX_BYTES = 4 * 1024 * 1024;
const JPEG_PREFIX = "data:image/jpeg;base64,";

function dimension(v: unknown): number {
  const n = typeof v === "number" ? Math.round(v) : 0;
  return Number.isFinite(n) && n >= 1 && n <= 8000 ? n : 0;
}

// Only the signed-in owner's photos, and never the image bytes themselves.
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in to see your photos.", photos: [] }, { status: 401 });
  const rows = await db
    .select({ id: photos.id, title: photos.title, width: photos.width, height: photos.height, settings: photos.settings, createdAt: photos.createdAt })
    .from(photos)
    .where(eq(photos.userId, user.id))
    .orderBy(desc(photos.createdAt));
  return NextResponse.json({ photos: rows.map((r) => ({ ...r, settings: sanitizePhotoSettings(r.settings) })) });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in to save photos." }, { status: 401 });

  const declared = Number(req.headers.get("content-length") || 0);
  if (declared > MAX_BYTES * 1.4 + 20000) {
    return NextResponse.json({ error: "That photo is too large. Try a smaller one." }, { status: 413 });
  }
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Please choose a photo first." }, { status: 400 });

  const image = typeof body.image === "string" ? body.image : "";
  if (!image.startsWith(JPEG_PREFIX)) return NextResponse.json({ error: "Please choose a photo first." }, { status: 400 });
  const encoded = image.slice(JPEG_PREFIX.length);
  if (encoded.length > MAX_BYTES * 1.4) return NextResponse.json({ error: "That photo is too large. Try a smaller one." }, { status: 413 });

  const bytes = Buffer.from(encoded, "base64");
  const looksLikeJpeg = bytes.length > 100 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (!looksLikeJpeg || bytes.length > MAX_BYTES) {
    return NextResponse.json({ error: "That file doesn't look like a photo. Try a JPG or PNG." }, { status: 400 });
  }

  const width = dimension(body.width);
  const height = dimension(body.height);
  if (!width || !height) return NextResponse.json({ error: "Couldn't read that photo. Please pick it again." }, { status: 400 });

  const [{ total }] = await db.select({ total: count() }).from(photos).where(eq(photos.userId, user.id));
  if (total >= MAX_PHOTOS) {
    return NextResponse.json({ error: `You can keep up to ${MAX_PHOTOS} photos. Delete one to add another.` }, { status: 400 });
  }

  const title = (typeof body.title === "string" ? body.title.trim() : "").slice(0, 80) || "My Photo";
  const settings = sanitizePhotoSettings(body.settings);
  const [created] = await db
    .insert(photos)
    .values({ userId: user.id, title, imageData: bytes.toString("base64"), width, height, settings })
    .returning({ id: photos.id, title: photos.title, width: photos.width, height: photos.height, createdAt: photos.createdAt });
  return NextResponse.json({ photo: { ...created, settings } }, { status: 201 });
}
