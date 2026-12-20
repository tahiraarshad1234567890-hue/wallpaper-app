import { NextResponse } from "next/server";
import { db } from "@/db";
import { wallpapers, downloads } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
export const dynamic = "force-dynamic";
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in 💖", wallpapers: [], downloaded: [] }, { status: 401 });
  const mine = await db.select().from(wallpapers).where(eq(wallpapers.createdBy, user.id)).orderBy(desc(wallpapers.createdAt));
  const dl = await db.select({ wallpaperId: downloads.wallpaperId }).from(downloads).where(eq(downloads.userId, user.id));
  const dlIds = [...new Set(dl.map((d) => d.wallpaperId))];
  const all = await db.select().from(wallpapers);
  const downloaded = all.filter((r) => dlIds.includes(r.id));
  return NextResponse.json({
    wallpapers: mine.map((r) => ({ ...r, isMine: true })),
    downloaded,
    user,
    stats: { created: mine.length, downloaded: downloaded.length, totalLikes: mine.reduce((a, b) => a + (b.likes || 0), 0), totalDownloads: mine.reduce((a, b) => a + (b.downloads || 0), 0) },
  });
}
