import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { photos } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

// Serves the picture to its owner only. "no-cache" means the browser may keep a copy but must
// re-check with the server (and so with the session) before showing it again.
export async function GET(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return new NextResponse(null, { status: 401 });
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id) || id <= 0) return new NextResponse(null, { status: 404 });

  const owned = and(eq(photos.id, id), eq(photos.userId, user.id));
  const etag = `"photo-${id}"`;
  const headers = { "Cache-Control": "private, no-cache", ETag: etag, "X-Content-Type-Options": "nosniff" };

  if (req.headers.get("if-none-match") === etag) {
    const exists = await db.select({ id: photos.id }).from(photos).where(owned).limit(1);
    if (!exists.length) return new NextResponse(null, { status: 404 });
    return new NextResponse(null, { status: 304, headers });
  }

  const rows = await db.select({ imageData: photos.imageData }).from(photos).where(owned).limit(1);
  if (!rows.length) return new NextResponse(null, { status: 404 });
  const bytes = new Uint8Array(Buffer.from(rows[0].imageData, "base64"));
  return new NextResponse(bytes, {
    headers: { ...headers, "Content-Type": "image/jpeg", "Content-Length": String(bytes.length) },
  });
}
