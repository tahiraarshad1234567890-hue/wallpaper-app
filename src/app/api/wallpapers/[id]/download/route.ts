import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { wallpapers, downloads } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const wid = Number(id);
  const user = await getCurrentUser();
  const rows = await db.select().from(wallpapers).where(eq(wallpapers.id, wid)).limit(1);
  if (!rows.length) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await db.update(wallpapers).set({ downloads: sql`${wallpapers.downloads} + 1` }).where(eq(wallpapers.id, wid));
  await db.insert(downloads).values({ userId: user?.id ?? null, wallpaperId: wid });
  return NextResponse.json({ ok: true, imageUrl: rows[0].imageUrl, title: rows[0].title });
}
