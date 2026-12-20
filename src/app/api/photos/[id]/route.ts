import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { photos } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
import { sanitizePhotoSettings } from "@/lib/photo-settings";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

function parseId(raw: string): number | null {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : null;
}

const meta = { id: photos.id, title: photos.title, width: photos.width, height: photos.height, settings: photos.settings, createdAt: photos.createdAt };
const notFound = () => NextResponse.json({ error: "Photo not found." }, { status: 404 });
const signIn = () => NextResponse.json({ error: "Please sign in to see your photos." }, { status: 401 });

// Every handler filters by the signed-in owner, so another account gets a plain 404.
export async function GET(_req: NextRequest, ctx: Ctx) {
  const user = await getCurrentUser();
  if (!user) return signIn();
  const id = parseId((await ctx.params).id);
  if (!id) return notFound();
  const rows = await db.select(meta).from(photos).where(and(eq(photos.id, id), eq(photos.userId, user.id))).limit(1);
  if (!rows.length) return notFound();
  return NextResponse.json({ photo: { ...rows[0], settings: sanitizePhotoSettings(rows[0].settings) } });
}

export async function PUT(req: NextRequest, ctx: Ctx) {
  const user = await getCurrentUser();
  if (!user) return signIn();
  const id = parseId((await ctx.params).id);
  if (!id) return notFound();
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Nothing to save." }, { status: 400 });

  const changes: { title?: string; settings?: ReturnType<typeof sanitizePhotoSettings>; updatedAt: Date } = { updatedAt: new Date() };
  if (typeof body.title === "string") changes.title = body.title.trim().slice(0, 80) || "My Photo";
  if (body.settings !== undefined) changes.settings = sanitizePhotoSettings(body.settings);

  const rows = await db.update(photos).set(changes).where(and(eq(photos.id, id), eq(photos.userId, user.id))).returning(meta);
  if (!rows.length) return notFound();
  return NextResponse.json({ photo: { ...rows[0], settings: sanitizePhotoSettings(rows[0].settings) } });
}

export async function DELETE(_req: NextRequest, ctx: Ctx) {
  const user = await getCurrentUser();
  if (!user) return signIn();
  const id = parseId((await ctx.params).id);
  if (!id) return notFound();
  const rows = await db.delete(photos).where(and(eq(photos.id, id), eq(photos.userId, user.id))).returning({ id: photos.id });
  if (!rows.length) return notFound();
  return NextResponse.json({ ok: true });
}
