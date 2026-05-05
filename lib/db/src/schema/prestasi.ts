import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const prestasiTable = pgTable("prestasi", {
  id: serial("id").primaryKey(),
  judul: text("judul").notNull(),
  deskripsi: text("deskripsi"),
  tanggal: text("tanggal").notNull(),
  tingkat: text("tingkat").notNull().default("Kota"),
  kategori: text("kategori").notNull().default("Akademik"),
  created_at: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertPrestasiSchema = createInsertSchema(prestasiTable).omit({ id: true, created_at: true });
export type InsertPrestasi = z.infer<typeof insertPrestasiSchema>;
export type Prestasi = typeof prestasiTable.$inferSelect;
