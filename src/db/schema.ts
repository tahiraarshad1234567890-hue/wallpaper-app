import { pgTable, serial, varchar, text, integer, boolean, timestamp, uniqueIndex, index, jsonb } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 80 }).notNull(),
  email: varchar("email", { length: 160 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  avatarEmoji: varchar("avatar_emoji", { length: 10 }).default("🎀"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const sessions = pgTable("sessions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  token: varchar("token", { length: 128 }).notNull().unique(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const wallpapers = pgTable("wallpapers", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 120 }).notNull(),
  category: varchar("category", { length: 60 }).notNull(),
  imageUrl: text("image_url").notNull(),
  description: text("description").default(""),
  gradient: varchar("gradient", { length: 200 }).default("from-pink-300 via-rose-200 to-pink-100"),
  emoji: varchar("emoji", { length: 10 }).default("🎀"),
  likes: integer("likes").default(0).notNull(),
  downloads: integer("downloads").default(0).notNull(),
  featured: boolean("featured").default(false).notNull(),
  createdBy: integer("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const favorites = pgTable(
  "favorites",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    wallpaperId: integer("wallpaper_id").notNull().references(() => wallpapers.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [uniqueIndex("favorites_user_wallpaper_unique").on(t.userId, t.wallpaperId)]
);

export const downloads = pgTable("downloads", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "set null" }),
  wallpaperId: integer("wallpaper_id").notNull().references(() => wallpapers.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// Personal photos from the Photo Studio. Always private to the owner:
// they are never listed in the public gallery and the image is only served to the owner's session.
export const photos = pgTable(
  "photos",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 120 }).notNull(),
    imageData: text("image_data").notNull(), // base64 JPEG (re-encoded in the browser, so no camera metadata)
    width: integer("width").notNull(),
    height: integer("height").notNull(),
    settings: jsonb("settings").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("photos_user_idx").on(t.userId)]
);

export type User = typeof users.$inferSelect;
export type Wallpaper = typeof wallpapers.$inferSelect;
export type Favorite = typeof favorites.$inferSelect;
