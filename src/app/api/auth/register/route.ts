import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { hashPassword, createSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const avatarEmoji = String(body.avatarEmoji || "🎀").slice(0, 4);
  if (!name || !email || !password) return NextResponse.json({ error: "Please fill in all fields 💖" }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Please enter a valid email" }, { status: 400 });
  if (password.length < 6) return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
  const existing = await db.select().from(users).where(eq(users.email, email)).limit(1);
  if (existing.length) return NextResponse.json({ error: "That email is already registered 💕 Try signing in!" }, { status: 409 });
  const [user] = await db.insert(users).values({ name, email, passwordHash: hashPassword(password), avatarEmoji }).returning();
  await createSession(user.id);
  return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, avatarEmoji: user.avatarEmoji } });
}
