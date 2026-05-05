import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const ekskulTable = pgTable("ekskul", {
  id: serial("id").primaryKey(),
  nama: text("nama").notNull(),
  deskripsi: text("deskripsi"),
  gambar: text("gambar"),
  pembina: text("pembina"),
  jadwal: text("jadwal"),
  is_active: boolean("is_active").notNull().default(true),
  created_at: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertEkskulSchema = createInsertSchema(ekskulTable).omit({ id: true, created_at: true });
export type InsertEkskul = z.infer<typeof insertEkskulSchema>;
export type Ekskul = typeof ekskulTable.$inferSelect;
