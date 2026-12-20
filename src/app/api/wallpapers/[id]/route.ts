import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { wallpapers, favorites } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

async function canEdit(wallpaper: any, user: any) {
  if (!user) return false;
  return wallpaper.createdBy === null || wallpaper.createdBy === user.id;
}

export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const rows = await db.select().from(wallpapers).where(eq(wallpapers.id, Number(id))).limit(1);
  if (!rows.length) return NextResponse.json({ error: "Wallpaper not found" }, { status: 404 });
  const user = await getCurrentUser();
  let isFavorite = false;
  if (user) {
    const favs = await db.select().from(favorites).where(eq(favorites.userId, user.id)).limit(1000);
    isFavorite = favs.some((f) => f.wallpaperId === rows[0].id);
  }
  return NextResponse.json({ wallpaper: { ...rows[0], isFavorite, isMine: user ? rows[0].createdBy === user.id : false }, user });
}

export async function PUT(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in first 💖" }, { status: 401 });
  const rows = await db.select().from(wallpapers).where(eq(wallpapers.id, Number(id))).limit(1);
  if (!rows.length) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!(await canEdit(rows[0], user))) return NextResponse.json({ error: "You can only edit your own wallpapers" }, { status: 403 });
  const body = await req.json().catch(() => ({}));
  const title = String(body.title || rows[0].title).trim();
  const category = String(body.category || rows[0].category).trim();
  const imageUrl = String(body.imageUrl || rows[0].imageUrl).trim();
  const description = String(body.description ?? rows[0].description ?? "").trim();
  const gradient = String(body.gradient || rows[0].gradient || "from-pink-300 via-rose-200 to-pink-100");
  const emoji = String(body.emoji || rows[0].emoji || "🎀").slice(0, 4);
  if (!title || !category || !imageUrl) return NextResponse.json({ error: "Title, category and image are required" }, { status: 400 });
  const [updated] = await db.update(wallpapers).set({ title, category, imageUrl, description, gradient, emoji, updatedAt: new Date() }).where(eq(wallpapers.id, Number(id))).returning();
  return NextResponse.json({ wallpaper: updated });
}

export async function DELETE(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in first 💖" }, { status: 401 });
  const rows = await db.select().from(wallpapers).where(eq(wallpapers.id, Number(id))).limit(1);
  if (!rows.length) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!(await canEdit(rows[0], user))) return NextResponse.json({ error: "You can only delete your own wallpapers" }, { status: 403 });
  await db.delete(wallpapers).where(eq(wallpapers.id, Number(id)));
  return NextResponse.json({ ok: true });
}
