import { NextResponse } from "next/server";
import { ensureSeeded } from "@/lib/seed";
export const dynamic = "force-dynamic";
export async function POST() {
  const seeded = await ensureSeeded();
  return NextResponse.json({ ok: true, seeded });
}
