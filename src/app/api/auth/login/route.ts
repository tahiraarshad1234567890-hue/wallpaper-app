import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { verifyPassword, createSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  if (!email || !password) return NextResponse.json({ error: "Please enter email and password" }, { status: 400 });
  const rows = await db.select().from(users).where(eq(users.email, email)).limit(1);
  if (!rows.length || !verifyPassword(password, rows[0].passwordHash)) {
    return NextResponse.json({ error: "Oops! Wrong email or password 💔" }, { status: 401 });
  }
  const user = rows[0];
  await createSession(user.id);
  return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, avatarEmoji: user.avatarEmoji } });
}
