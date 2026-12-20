import { db } from "@/db";
import { wallpapers } from "@/db/schema";
import { eq, isNull } from "drizzle-orm";
import { SEED_WALLPAPERS } from "./seed-data";

export async function ensureSeeded() {
  const existing = await db.select({ id: wallpapers.id }).from(wallpapers).limit(1);
  if (existing.length === 0) {
    await db.insert(wallpapers).values(
      SEED_WALLPAPERS.map((w) => ({
        title: w.title,
        category: w.category,
        imageUrl: w.imageUrl,
        description: w.description,
        gradient: w.gradient,
        emoji: w.emoji,
        likes: w.likes,
        downloads: w.downloads,
        featured: w.featured,
        createdBy: null,
      }))
    );
    return true;
  }
  // Sync: update seeded Barbie rows to cartoon images + insert any missing new wallpapers (animals etc.)
  await syncSeedUpdates();
  return false;
}

export async function syncSeedUpdates() {
  const all = await db.select().from(wallpapers).where(isNull(wallpapers.createdBy));
  const byTitle = new Map(all.map((r) => [r.title, r]));

  // 1) Update old Barbie rows (real photos) to cartoon versions by position
  const cartoonBarbie = SEED_WALLPAPERS.filter((w) => w.category === "Barbie");
  const oldBarbieRows = all.filter((r) => r.category === "Barbie" && !r.imageUrl.startsWith("/images/barbie/"));
  // Sort old rows by id to have stable mapping
  oldBarbieRows.sort((a, b) => a.id - b.id);
  for (let i = 0; i < Math.min(oldBarbieRows.length, cartoonBarbie.length); i++) {
    const row = oldBarbieRows[i];
    const target = cartoonBarbie[i];
    await db.update(wallpapers).set({
      title: target.title,
      imageUrl: target.imageUrl,
      description: target.description,
      emoji: target.emoji,
      gradient: target.gradient,
      featured: target.featured,
      updatedAt: new Date(),
    }).where(eq(wallpapers.id, row.id));
    byTitle.set(target.title, { ...row, title: target.title });
  }

  // 2) Insert missing seed wallpapers (new animal categories etc.) by title
  const missing = SEED_WALLPAPERS.filter((w) => !byTitle.has(w.title));
  if (missing.length > 0) {
    await db.insert(wallpapers).values(
      missing.map((w) => ({
        title: w.title,
        category: w.category,
        imageUrl: w.imageUrl,
        description: w.description,
        gradient: w.gradient,
        emoji: w.emoji,
        likes: w.likes,
        downloads: w.downloads,
        featured: w.featured,
        createdBy: null,
      }))
    );
  }
  return missing.length;
}
