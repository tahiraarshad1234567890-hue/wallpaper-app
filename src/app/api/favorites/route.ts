import { NextResponse } from "next/server";
import { db } from "@/db";
import { wallpapers, favorites } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
export const dynamic = "force-dynamic";
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in 💖", wallpapers: [] }, { status: 401 });
  const favs = await db.select({ wallpaperId: favorites.wallpaperId }).from(favorites).where(eq(favorites.userId, user.id));
  const ids = favs.map((f) => f.wallpaperId);
  if (!ids.length) return NextResponse.json({ wallpapers: [], user });
  const rows = await db.select().from(wallpapers);
  const filtered = rows.filter((r) => ids.includes(r.id)).map((r) => ({ ...r, isFavorite: true, isMine: r.createdBy === user.id }));
  return NextResponse.json({ wallpapers: filtered, user });
}
