import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { wallpapers, favorites } from "@/db/schema";
import { eq, desc, asc, ilike, or, and, sql } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  await ensureSeeded();
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();
  const category = (searchParams.get("category") || "").trim();
  const sort = searchParams.get("sort") || "popular";
  const featuredOnly = searchParams.get("featured") === "1";

  const conditions: any[] = [];
  if (category && category !== "All") conditions.push(eq(wallpapers.category, category));
  if (featuredOnly) conditions.push(eq(wallpapers.featured, true));
  if (q) conditions.push(or(ilike(wallpapers.title, `%${q}%`), ilike(wallpapers.description, `%${q}%`), ilike(wallpapers.category, `%${q}%`)));

  let order: any = desc(wallpapers.likes);
  if (sort === "newest") order = desc(wallpapers.createdAt);
  else if (sort === "downloads") order = desc(wallpapers.downloads);
  else if (sort === "az") order = asc(wallpapers.title);
  else if (sort === "likes") order = desc(wallpapers.likes);

  const whereClause = conditions.length ? and(...conditions) : undefined;
  const rows = await db.select().from(wallpapers).where(whereClause).orderBy(order);

  const user = await getCurrentUser();
  let favSet = new Set<number>();
  if (user) {
    const favs = await db.select({ wallpaperId: favorites.wallpaperId }).from(favorites).where(eq(favorites.userId, user.id));
    favSet = new Set(favs.map((f) => f.wallpaperId));
  }
  const data = rows.map((r) => ({ ...r, isFavorite: favSet.has(r.id), isMine: user ? r.createdBy === user.id : false }));
  return NextResponse.json({ wallpapers: data, total: data.length, user });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in to create a wallpaper 💖" }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const title = String(body.title || "").trim();
  const category = String(body.category || "").trim();
  const imageUrl = String(body.imageUrl || "").trim();
  const description = String(body.description || "").trim();
  const gradient = String(body.gradient || "from-pink-300 via-rose-200 to-pink-100");
  const emoji = String(body.emoji || "🎀").slice(0, 4);
  if (!title || !category || !imageUrl) return NextResponse.json({ error: "Title, category and image URL are required" }, { status: 400 });
  if (!imageUrl.startsWith("/")) { try { new URL(imageUrl); } catch { return NextResponse.json({ error: "Please enter a valid image URL" }, { status: 400 }); } }
  const [created] = await db.insert(wallpapers).values({
    title, category, imageUrl, description, gradient, emoji, likes: 0, downloads: 0, featured: false, createdBy: user.id,
  }).returning();
  return NextResponse.json({ wallpaper: created }, { status: 201 });
}
