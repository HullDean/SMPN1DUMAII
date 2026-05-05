import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const galeriTable = pgTable("galeri", {
  id: serial("id").primaryKey(),
  judul: text("judul").notNull(),
  gambar: text("gambar").notNull(),
  kategori: text("kategori").notNull().default("Umum"),
  deskripsi: text("deskripsi"),
  created_at: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertGaleriSchema = createInsertSchema(galeriTable).omit({ id: true, created_at: true });
export type InsertGaleri = z.infer<typeof insertGaleriSchema>;
export type Galeri = typeof galeriTable.$inferSelect;
