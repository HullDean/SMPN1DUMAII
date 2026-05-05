import { pgTable, text, serial, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const beritaTable = pgTable("berita", {
  id: serial("id").primaryKey(),
  judul: text("judul").notNull(),
  konten: text("konten").notNull(),
  gambar: text("gambar"),
  kategori: text("kategori").notNull().default("Berita"),
  penulis: text("penulis").notNull().default("Admin"),
  slug: text("slug").notNull().unique(),
  is_published: boolean("is_published").notNull().default(true),
  dilihat: integer("dilihat").notNull().default(0),
  created_at: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertBeritaSchema = createInsertSchema(beritaTable).omit({ id: true, created_at: true, updated_at: true, slug: true, dilihat: true });
export type InsertBerita = z.infer<typeof insertBeritaSchema>;
export type Berita = typeof beritaTable.$inferSelect;
