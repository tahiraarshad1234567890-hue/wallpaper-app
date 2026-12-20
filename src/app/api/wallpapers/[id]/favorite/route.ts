import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { wallpapers, favorites } from "@/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in to save favorites 💖" }, { status: 401 });
  const wid = Number(id);
  const existing = await db.select().from(favorites).where(and(eq(favorites.userId, user.id), eq(favorites.wallpaperId, wid))).limit(1);
  if (existing.length) {
    await db.delete(favorites).where(and(eq(favorites.userId, user.id), eq(favorites.wallpaperId, wid)));
    await db.update(wallpapers).set({ likes: sql`greatest(${wallpapers.likes} - 1, 0)` }).where(eq(wallpapers.id, wid));
    return NextResponse.json({ isFavorite: false });
  } else {
    await db.insert(favorites).values({ userId: user.id, wallpaperId: wid });
    await db.update(wallpapers).set({ likes: sql`${wallpapers.likes} + 1` }).where(eq(wallpapers.id, wid));
    return NextResponse.json({ isFavorite: true });
  }
}
